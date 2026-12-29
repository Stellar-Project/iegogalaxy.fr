#!/usr/bin/env node
/**
 * Publication d'une nouvelle version du patch de traduction.
 *
 * Une seule commande pour : téléverser les archives, calculer les empreintes,
 * générer les manifestes, faire pointer `latest/` sur la nouvelle version,
 * mettre à jour `versions.json` (lu par les patchers) et préparer l'entrée
 * du site.
 *
 *   node scripts/release-patch.mjs 2.0 patch_supernova.zip patch_bigbang.zip \
 *        --notes "Chapitre 1 retraduit, 99% des images terminées."
 *
 * Options :
 *   --notes "<texte>"   Note de version (affichée sur le site et dans versions.json)
 *   --date "<date>"     Date lisible, ex. "28 Juin 2024" (défaut : aujourd'hui)
 *   --dry-run           Affiche ce qui serait fait, sans rien modifier
 *   --skip-site         Ne pas toucher au site (uniquement le serveur de patchs)
 *
 * La cible SSH se définit dans la variable IEGO_SSH (ou dans un fichier .env
 * non versionné, à la racine du projet).
 */

import { execFileSync } from 'node:child_process';
import { createHash, createPrivateKey, sign } from 'node:crypto';
import { existsSync, readFileSync, statSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join, resolve } from 'node:path';

/* ------------------------------------------------------------------ */
/* Configuration                                                       */
/* ------------------------------------------------------------------ */

// .env local (ignoré par git) : pratique pour ne pas exporter IEGO_SSH à chaque fois.
const envFile = resolve(new URL('..', import.meta.url).pathname, '.env');
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*)\s*$/i);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const SSH_TARGET = process.env.IEGO_SSH;
const REMOTE_ROOT = process.env.IEGO_REMOTE_ROOT ?? '/var/www/download';
const REMOTE_STAGE = '/tmp/iegogalaxy.build';
const DOWNLOAD_ORIGIN = process.env.IEGO_DOWNLOAD_ORIGIN ?? 'https://download.iegogalaxy.fr';
const SITE_REPO = resolve(new URL('..', import.meta.url).pathname);

const ssh = (cmd) =>
  execFileSync('ssh', ['-o', 'BatchMode=yes', SSH_TARGET, cmd], { encoding: 'utf8' }).trim();

const scp = (local, remote) =>
  execFileSync('scp', ['-o', 'BatchMode=yes', local, `${SSH_TARGET}:${remote}`], {
    encoding: 'utf8',
    stdio: ['ignore', 'inherit', 'inherit'],
  });

/* ------------------------------------------------------------------ */
/* Arguments                                                           */
/* ------------------------------------------------------------------ */

const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith('--')));
const values = args.filter((a) => !a.startsWith('--'));

const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? undefined : args[i + 1];
};

const DRY_RUN = flags.has('--dry-run');
const SKIP_SITE = flags.has('--skip-site');

const [version, supernovaPath, bigbangPath] = values;
const notes = opt('notes') ?? '';
const dateLabel =
  opt('date') ??
  new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date()
  );

function fail(message) {
  console.error(`\n  ✗ ${message}\n`);
  process.exit(1);
}

if (!SSH_TARGET) {
  fail(
    "Cible SSH inconnue.\n\n  Crée un fichier .env à la racine (ignoré par git) :\n    IEGO_SSH=utilisateur@serveur\n  ou exporte la variable IEGO_SSH avant de lancer le script."
  );
}

if (!version) fail(`Version manquante.\n  Usage : node scripts/release-patch.mjs <version> <patch_supernova.zip> <patch_bigbang.zip>`);
if (!/^\d+(\.\d+)*$/.test(version)) fail(`Version invalide : « ${version} » (attendu : 2.0, 1.2.3…)`);
if (!supernovaPath || !bigbangPath) fail('Il manque le chemin des deux archives (.zip).');

const files = [
  { game: 'supernova', path: resolve(supernovaPath), remoteName: 'patch_supernova_fr.zip' },
  { game: 'bigbang', path: resolve(bigbangPath), remoteName: 'patch_bigbang_fr.zip' },
];

for (const f of files) {
  if (!existsSync(f.path)) fail(`Fichier introuvable : ${f.path}`);
  if (!f.path.endsWith('.zip')) fail(`Ce n'est pas un .zip : ${f.path}`);
}

/* ------------------------------------------------------------------ */
/* Empreintes                                                          */
/* ------------------------------------------------------------------ */

function fingerprint(path) {
  const hash = createHash('sha256');
  const buf = readFileSync(path);
  hash.update(buf);
  return { sha256: hash.digest('hex'), size: statSync(path).size };
}

console.log(`\n─── Release patch v${version} ${DRY_RUN ? '(simulation)' : ''} ───`);
console.log(`    date : ${dateLabel}`);

for (const f of files) {
  process.stdout.write(`    empreinte de ${basename(f.path)}… `);
  const fp = fingerprint(f.path);
  f.sha256 = fp.sha256;
  f.size = fp.size;
  console.log(`${(fp.size / 1024 / 1024 / 1024).toFixed(2)} Go, sha256 ${fp.sha256.slice(0, 12)}…`);
}

const byGame = Object.fromEntries(files.map((f) => [f.game, f]));

/* ------------------------------------------------------------------ */
/* versions.json — source de vérité lue par les patchers               */
/* ------------------------------------------------------------------ */

const versionsUrl = `${DOWNLOAD_ORIGIN}/latest/versions.json`;

function fetchRemoteVersions() {
  try {
    const raw = execFileSync('curl', ['-fsSL', versionsUrl], { encoding: 'utf8' });
    return JSON.parse(raw);
  } catch {
    return {
      patcher_latest: '',
      patcher_download: '',
      patcher_sha256: '',
      versions: [],
    };
  }
}

const remote = fetchRemoteVersions();

const entry = {
  version,
  date: dateLabel,
  notes,
  coming_soon: false,
  bigbang_url: `${DOWNLOAD_ORIGIN}/${version}/patch/${byGame.bigbang.remoteName}`,
  bigbang_size: byGame.bigbang.size,
  bigbang_sha256: byGame.bigbang.sha256,
  supernova_url: `${DOWNLOAD_ORIGIN}/${version}/patch/${byGame.supernova.remoteName}`,
  supernova_size: byGame.supernova.size,
  supernova_sha256: byGame.supernova.sha256,
};

// Les URLs versionnées existent pour chaque dossier : on les propage à
// l'historique pour que deux versions puissent coexister.
const history = (remote.versions ?? []).map((v) => ({
  ...v,
  bigbang_url: v.bigbang_url?.replace('/latest/patch/', `/${v.version}/patch/`) ?? v.bigbang_url,
  supernova_url: v.supernova_url?.replace('/latest/patch/', `/${v.version}/patch/`) ?? v.supernova_url,
}));

const versions = [entry, ...history.filter((v) => v.version !== version)];

const newVersionsJson = {
  patcher_latest: remote.patcher_latest ?? '',
  patcher_download: remote.patcher_download ?? '',
  patcher_sha256: remote.patcher_sha256 ?? '',
  versions,
};

const manifestJson = {
  schema_version: 1,
  published_at: new Date().toISOString(),
  patches: files.map((f) => ({
    game: f.game,
    version,
    url: `${DOWNLOAD_ORIGIN}/${version}/patch/${f.remoteName}`,
    size: f.size,
    sha256: f.sha256,
  })),
};

const sha256sums = files.map((f) => `${f.sha256}  ${f.remoteName}`).join('\n') + '\n';

const workDir = mkdtempSync(join(tmpdir(), 'iego-release-'));
const versionsFile = join(workDir, 'versions.json');
const manifestFile = join(workDir, 'manifest.json');
const sigFile = join(workDir, 'manifest.sig');
const sumsFile = join(workDir, 'sha256sums.txt');
writeFileSync(versionsFile, JSON.stringify(newVersionsJson, null, 2) + '\n');
writeFileSync(manifestFile, JSON.stringify(manifestJson, null, 2) + '\n');
writeFileSync(sumsFile, sha256sums);

/**
 * Signature Ed25519 de manifest.json.
 *
 * Les patchers vérifient `manifest.sig` avec une clé publique embarquée dans
 * le binaire et **refusent un manifeste non signé ou mal signé**. Sans clé, le
 * manifeste publié serait rejeté : on refuse donc de continuer dans ce cas.
 */
function signManifest() {
  const keyPath = process.env.IEGO_SIGNING_KEY;
  if (!keyPath) {
    fail(
      "Clé de signature manquante.\n\n" +
        "  Les patchers vérifient manifest.json via manifest.sig (Ed25519) et\n" +
        "  refusent tout manifeste non signé. Définis IEGO_SIGNING_KEY avec le\n" +
        "  chemin de la clé privée (à conserver hors du dépôt).\n\n" +
        "  Pour continuer sans signer :  --skip-sign  (le patcher refusera ce manifeste)"
    );
  }

  let key;
  try {
    key = createPrivateKey(readFileSync(keyPath));
  } catch (error) {
    fail(`Clé de signature illisible (${keyPath}) : ${error.message}`);
  }

  if (key.asymmetricKeyType !== 'ed25519') {
    fail(`La clé fournie est de type « ${key.asymmetricKeyType} », il faut une clé Ed25519.`);
  }

  const signature = sign(null, readFileSync(manifestFile), key);
  writeFileSync(sigFile, signature);
  return signature.length;
}

const SKIP_SIGN = flags.has('--skip-sign');
let signatureLength = 0;
if (SKIP_SIGN) {
  console.log('\n  ⚠ --skip-sign : manifest.json sera publié SANS signature valide.');
  console.log('    Les patchers le refuseront. À réserver aux tests.');
} else if (DRY_RUN && !process.env.IEGO_SIGNING_KEY) {
  console.log('\n  ⚠ simulation sans IEGO_SIGNING_KEY : signature non vérifiée ici.');
} else {
  signatureLength = signManifest();
}

console.log(`\n  versions.json : ${versions.length} version(s) listée(s)`);
console.log(`  manifest.json : ${manifestJson.patches.length} patch(s)${signatureLength ? `, signé (${signatureLength} octets)` : ', NON SIGNÉ'}`);

/* ------------------------------------------------------------------ */
/* Téléversement                                                       */
/* ------------------------------------------------------------------ */

const remoteDir = `${REMOTE_ROOT}/${version}/patch`;

if (DRY_RUN) {
  console.log(`\n  [dry-run] téléversement vers ${remoteDir}/`);
  for (const f of files) console.log(`    scp ${basename(f.path)} → ${f.remoteName}`);
  console.log(`  [dry-run] génération manifest.json, sha256sums.txt`);
  console.log(`  [dry-run] latest/ → liens durs vers ${version}`);
  console.log(`  [dry-run] versions.json mis à jour`);
  console.log(`\n  ─── versions.json qui serait publié ───`);
  console.log(
    JSON.stringify(newVersionsJson, null, 2)
      .split('\n')
      .map((l) => '    ' + l)
      .join('\n')
  );
  console.log(`\n  ─── manifest.json qui serait publié ───`);
  console.log(
    JSON.stringify(manifestJson, null, 2)
      .split('\n')
      .map((l) => '    ' + l)
      .join('\n')
  );
} else {
  console.log(`\n  téléversement vers ${remoteDir}/`);
  ssh(`mkdir -p ${remoteDir}`);

  for (const f of files) {
    process.stdout.write(`    ${basename(f.path)}… `);
    scp(f.path, `${remoteDir}/${f.remoteName}`);
    console.log('ok');
  }

  for (const f of [versionsFile, manifestFile, sigFile, sumsFile]) {
    if (!existsSync(f)) continue;
    scp(f, `${remoteDir}/${basename(f)}`);
  }

  // `latest/` pointe vers la version courante par liens durs :
  // aucune duplication de 2 Go, et les deux chemins restent valables.
  console.log(`  latest/ → liens durs vers v${version}`);
  ssh(`set -e
    cd ${REMOTE_ROOT}
    mkdir -p latest/patch latest/rom
    rm -f latest/patch/*
    for f in ${remoteDir}/*; do ln -f "$f" latest/patch/; done
    cp ${remoteDir}/versions.json latest/versions.json 2>/dev/null || true
    chmod -R u+rwX,g+rwX,o+rX ${REMOTE_ROOT}/${version} latest`);

  // versions.json vit à la racine de latest/ (chemin lu par les patchers).
  scp(versionsFile, `${REMOTE_ROOT}/latest/versions.json`);
  console.log('  versions.json publié');
}

/* ------------------------------------------------------------------ */
/* Mise à jour du site                                                 */
/* ------------------------------------------------------------------ */

if (!SKIP_SITE && !DRY_RUN) {
  const patchesFile = join(SITE_REPO, 'src', 'data', 'patches.ts');
  const source = readFileSync(patchesFile, 'utf8');

  if (source.includes(`version: "${version}"`)) {
    console.log(`\n  src/data/patches.ts contient déjà la version ${version} — inchangé.`);
  } else {
    const list = files
      .map((f) => `      ${f.game === 'supernova' ? 'supernovaLink' : 'bigbangLink'}: "${entry[f.game === 'supernova' ? 'supernova_url' : 'bigbang_url']}",`)
      .join('\n');

    const changelog = notes
      ? notes
          .split(/\n+/)
          .map((l) => l.trim())
          .filter(Boolean)
          .map((l) => `      ${JSON.stringify(l)},`)
          .join('\n')
      : '      "Nouvelle version du patch.",';

    const block = `  {
    id: "${version}",
    version: "${version}",
    date: "${dateLabel}",
    size: "${(byGame.supernova.size / 1024 / 1024 / 1024).toFixed(2).replace('.', ',')} Go",
${list}
    changelog: [
${changelog}
    ],
    isLatest: true,
  },
`;

    // L'ancien « latest » devient une version antérieure.
    const updated = source
      .replace(/(\n    isLatest: )true(,\n  \},\n\];)/, '$1false$2')
      .replace('export const patches: PatchVersion[] = [\n', `export const patches: PatchVersion[] = [\n${block}`);

    writeFileSync(patchesFile, updated);
    console.log(`  src/data/patches.ts : version ${version} ajoutée, ancienne version conservée`);
  }

  console.log(`\n  Pour publier le site :  npm run build && scripts/deploy-site.sh`);
}

console.log(`\n─── Terminé ${DRY_RUN ? '(simulation, rien modifié)' : ''} ───\n`);
