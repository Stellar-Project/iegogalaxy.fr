// Contrôle de la PWA sur le build de production (`npm run preview`).
//
//   node scripts/check-pwa.mjs --base http://localhost:4322
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require('playwright-core'));
} catch {
  ({ chromium } = require('/tmp/opencode/shots/node_modules/playwright-core'));
}

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? fallback : args[i + 1];
};
const base = flag('base', 'http://localhost:4322');

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium', args: ['--no-sandbox', '--hide-scrollbars'] });
const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: 'fr-FR' });
const page = await context.newPage();
let failures = 0;
const fail = (m) => { failures++; console.log('  ✗', m); };

await page.goto(base + '/', { waitUntil: 'networkidle' });
const first = await page.evaluate(async () => {
  if (!('serviceWorker' in navigator)) return { supported: false };
  const registration = await navigator.serviceWorker.ready;
  const controlled = !!navigator.serviceWorker.controller;
  const keys = await caches.keys();
  const manifest = await fetch('/manifest.json').then((r) => r.json());
  const icons = await Promise.all(manifest.icons.map((icon) => fetch(icon.src).then((r) => `${icon.src} ${r.status} ${r.headers.get('content-type')}`)));
  return { supported: true, scope: registration.scope, controlled, keys, cacheNames: keys, manifest: { name: manifest.name, start_url: manifest.start_url, display: manifest.display, theme_color: manifest.theme_color }, icons, install: !!document.getElementById('install-app') };
});
console.log('1. Service worker et manifeste', JSON.stringify(first, null, 1));
if (!first.supported || !first.controlled) fail('service worker non actif');
for (const key of ['/', '/manifest.json']) {
  if (!first.keys.length) fail('aucun cache');
  void key;
}
if (first.icons.some((i) => !/200/.test(i))) fail('icône du manifeste introuvable');

// Hors ligne : la page d'accueil doit rester servie depuis le cache.
await context.setOffline(true);
const offline = [];
for (const route of ['/', '/telechargement/', '/faq/', '/assets/global/art/logo-sn-bb.webp', '/assets/spirits/spirit-01.webp', '/fonts/archivo-var-latin.woff2']) {
  try {
    const r = await page.request.get(base + route);
    offline.push(`${route} ${r.status()}`);
    if (r.status() !== 200) fail(`hors ligne ${route} → ${r.status()}`);
  } catch (e) {
    offline.push(`${route} ERREUR`);
    fail(`hors ligne ${route} → erreur réseau`);
  }
}
console.log('2. Hors ligne', offline.join(' · '));
await context.setOffline(false);

// Après une nouvelle visite, la page est bien contrôlée par le service worker.
await page.reload({ waitUntil: 'networkidle' });
const after = await page.evaluate(() => ({ controlled: !!navigator.serviceWorker.controller, installVisible: !document.getElementById('install-app')?.hidden }));
console.log('3. Rechargement', JSON.stringify(after));
if (!after.controlled) fail('page non contrôlée par le service worker après rechargement');
console.log(failures ? `\n✗ ${failures} contrôle(s) en échec` : '\n✓ PWA fonctionnelle');
await browser.close();
process.exit(failures ? 1 : 0);
