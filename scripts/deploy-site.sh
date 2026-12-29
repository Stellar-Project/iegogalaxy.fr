#!/usr/bin/env bash
#
# Build et mise en ligne de iegogalaxy.fr.
#
#   scripts/deploy-site.sh            build puis déploie
#   scripts/deploy-site.sh --dry-run  montre ce qui serait fait
#
# Nécessite une clé SSH autorisée sur le serveur (pas de mot de passe, pas
# de sudo). La cible se définit dans IEGO_SSH (ou dans un .env non versionné).
# Les fichiers sont remplacés un par un puis les fichiers obsolètes sont
# supprimés : le site n'est jamais mis à plat.

set -euo pipefail

SITE_REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

# .env local (ignoré par git) : évite d'exporter IEGO_SSH à chaque lancement.
if [[ -f "$SITE_REPO/.env" ]]; then
  set -a
  # shellcheck disable=SC1091
  . "$SITE_REPO/.env"
  set +a
fi

SSH_TARGET="${IEGO_SSH:-}"
REMOTE_ROOT="${IEGO_REMOTE_ROOT:-/var/www/iegogalaxy.fr}"
REMOTE_STAGE="/tmp/iegogalaxy.build"

if [[ -z "$SSH_TARGET" ]]; then
  echo
  echo "  ✗ Cible SSH inconnue."
  echo
  echo "    Crée un fichier .env à la racine (ignoré par git) :"
  echo "      IEGO_SSH=utilisateur@serveur"
  echo "    ou exporte la variable IEGO_SSH avant de lancer le script."
  echo
  exit 1
fi

# Comparaison de listes de fichiers : le tri DOIT être identique des deux
# côtés, sinon `comm` invente des différences. `LC_ALL=C` neutralise la locale.
export LC_ALL=C

DRY_RUN=false
[[ "${1:-}" == "--dry-run" ]] && DRY_RUN=true

run() {
  if $DRY_RUN; then
    echo "    [dry-run] $*"
  else
    "$@"
  fi
}

echo
echo "─── Déploiement de iegogalaxy.fr ───"

cd "$SITE_REPO"

echo "  1. build…"
if $DRY_RUN; then
  echo "    [dry-run] npm run build"
else
  npm run build >/dev/null
fi

LOCAL_LIST="$(mktemp)"
BEFORE_LIST="$(mktemp)"
trap 'rm -f "$LOCAL_LIST" "$BEFORE_LIST"' EXIT

(cd dist && find . -type f | sort) > "$LOCAL_LIST"
LOCAL_COUNT=$(wc -l < "$LOCAL_LIST" | tr -d ' ')
echo "     $LOCAL_COUNT fichiers, $(du -sh dist | cut -f1)"

echo "  2. inventaire de l'existant…"
# Lecture seule : exécutée même en simulation, pour des chiffres exacts.
ssh "$SSH_TARGET" "cd $REMOTE_ROOT && find . -type f | sort" > "$BEFORE_LIST"
BEFORE_COUNT=$(wc -l < "$BEFORE_LIST" | tr -d ' ')
echo "     $BEFORE_COUNT fichiers sur le serveur"

# Obsolètes = présents avant, absents du nouveau build.
STALE=$(comm -23 "$BEFORE_LIST" "$LOCAL_LIST" || true)
STALE_COUNT=$(printf '%s' "$STALE" | grep -c . || true)

# Garde-fou : une mise à jour normale ne retire jamais la moitié du site.
if (( STALE_COUNT > LOCAL_COUNT / 2 && STALE_COUNT > 5 )); then
  echo
  echo "  ✗ Abandon : $STALE_COUNT fichiers seraient supprimés pour $LOCAL_COUNT fichiers déployés."
  echo "    Cela ressemble à une erreur de comparaison. Rien n'a été modifié."
  exit 1
fi

echo "  3. téléversement vers $REMOTE_STAGE…"
if $DRY_RUN; then
  echo "    [dry-run] tar | ssh : envoi de dist/ vers $REMOTE_STAGE"
else
  ssh "$SSH_TARGET" "rm -rf $REMOTE_STAGE && mkdir -p $REMOTE_STAGE"
  tar czf - -C dist . | ssh "$SSH_TARGET" "tar xzf - -C $REMOTE_STAGE"
fi

echo "  4. mise à jour sur place…"
run ssh "$SSH_TARGET" "cp -a $REMOTE_STAGE/. $REMOTE_ROOT/"

echo "  5. suppression de $STALE_COUNT fichier(s) obsolète(s)…"
if [[ "$STALE_COUNT" == "0" ]]; then
  echo "       aucun"
else
  printf '%s\n' "$STALE" | sed 's/^/       /'
  if ! $DRY_RUN; then
    printf '%s\n' "$STALE" | ssh "$SSH_TARGET" "cd $REMOTE_ROOT && xargs -r -d '\n' rm -f"
  fi
fi

run ssh "$SSH_TARGET" "rm -rf $REMOTE_STAGE"

echo "  6. vérification…"
for p in / /telechargement/ /tutoriel/ /actualites/ /apropos/ /faq/ /wiki/ /jeux/ /rss.xml /sitemap-index.xml /manifest.json /sw.js /assets/screenshots/Screenshots-1.webp; do
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "https://iegogalaxy.fr$p" || echo "erreur")
  printf '     %-38s %s\n' "$p" "$code"
  if [[ "$code" != "200" ]]; then FAILED=1; fi
done

echo
if [[ "${FAILED:-0}" == "1" ]]; then
  echo "─── Terminé AVEC ERREURS (voir ci-dessus) ───"
  exit 1
fi
echo "─── Terminé ───"
echo
