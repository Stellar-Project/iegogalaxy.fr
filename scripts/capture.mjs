#!/usr/bin/env node
// Captures du site pour la revue visuelle (clair / sombre, desktop / mobile).
//
//   node scripts/capture.mjs --out _design-review/04-victory-road
//   node scripts/capture.mjs --out /tmp/opencode/x --pages /,/faq --themes light --viewports mobile
//
// Dépend de `playwright-core` et d'un Chromium local : outil de revue, pas
// une dépendance du site. Les captures sont prises par paliers de défilement
// (et non en pleine page) pour que les images différées soient réellement
// chargées au moment du cliché.
import { mkdirSync } from 'node:fs';
import path from 'node:path';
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

const baseUrl = flag('base', 'http://localhost:4321');


const outDir = path.resolve(flag('out', '_design-review/04-victory-road'));
const themes = flag('themes', 'light,dark').split(',');
const viewports = flag('viewports', 'desktop,mobile').split(',');
const pages = flag(
  'pages',
  '/,/telechargement,/tutoriel,/actualites,/actualites/actualites-3,/apropos,/faq,/wiki,/jeux,/plan-du-site,/mentions-legales,/page-inexistante',
).split(',');
const settle = Number(flag('settle', 700));

const VIEWPORTS = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  tablet: { viewport: { width: 834, height: 1112 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};

const slugOf = (p) => (p === '/' ? 'accueil' : p.replace(/^\//, '').replace(/\//g, '-'));

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Descend la page par paliers, en laissant aux images le temps de charger. */
async function scrollThrough(page, step, pause) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += step) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await sleep(pause);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(250);
}

// La revue se fait uniquement en local : le DNS de Chromium est fermé en
// dehors de la boucle locale. La mesure d'audience de production et les
// avatars Discord ne sont jamais contactés par ces scripts.
const LOCAL_ONLY_DNS = ['--no-sandbox', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE 127.0.0.1'];

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
  args: [...LOCAL_ONLY_DNS, '--disable-dev-shm-usage', '--force-color-profile=srgb', '--hide-scrollbars'],
});

let count = 0;
let broken = 0;
for (const viewportName of viewports) {
  const viewport = VIEWPORTS[viewportName];
  const context = await browser.newContext({ ...viewport, locale: 'fr-FR' });
  for (const theme of themes) {
    for (const route of pages) {
      const page = await context.newPage();
          await page.addInitScript((t) => {
        try {
          localStorage.setItem('stellar-theme', t);
        } catch {
          /* stockage indisponible */
        }
      }, theme);
      const url = baseUrl + route;
      try {
        await page.goto(url, { waitUntil: 'load', timeout: 45000 });
      } catch (error) {
        console.error(`  ! échec de chargement ${url}: ${String(error.message).split('\n')[0]}`);
      }
      await page.evaluate((t) => {
        document.documentElement.setAttribute('data-theme', t);
        document.querySelectorAll('astro-dev-toolbar, [data-astro-dev-toolbar], #astro-dev-toolbar').forEach((el) => el.remove());
      }, theme);
      await page.evaluate(() => document.fonts && document.fonts.ready);
      // Garde-fou : si le navigateur ne rapporte pas la largeur demandée (viewport
      // mal appliqué, page qui s'élargit), la capture ne vaut rien.
      const reported = await page.evaluate(() => ({
        client: document.documentElement.clientWidth,
        visual: window.visualViewport ? window.visualViewport.width : window.innerWidth,
        inner: window.innerWidth,
      }));
      if (reported.client !== viewport.viewport.width || Math.round(reported.visual) !== viewport.viewport.width) {
        broken++;
        console.warn(`  ⚠ ${theme}/${viewportName}/${route} : largeur rapportée ${JSON.stringify(reported)} au lieu de ${viewport.viewport.width}`);
      }
      await scrollThrough(page, Math.round(viewport.viewport.height * 0.75), settle);
      await sleep(400);

      // Contrôles : images cassées et débordement horizontal.
      const problems = await page.evaluate((origin) => {
        // Les images du site doivent toutes être chargées ; celles d'un domaine
        // tiers (avatars Discord, volontairement hors de portée de cet outil)
        // sont comptées à part et ne déclenchent pas d'alerte.
        const broken = (img) => img.getClientRects().length > 0 && !(img.complete && img.naturalWidth > 0);
        const images = Array.from(document.images)
          .filter((img) => broken(img) && (img.currentSrc || img.src).startsWith(origin))
          .map((img) => img.currentSrc || img.src);
        const external = Array.from(document.images).filter((img) => broken(img) && !(img.currentSrc || img.src).startsWith(origin)).length;
        const root = document.documentElement;
        const overflow = root.scrollWidth - root.clientWidth;
        let widest = null;
        if (overflow > 1) {
          for (const el of document.body.querySelectorAll('*')) {
            const rect = el.getBoundingClientRect();
            if (rect.right > root.clientWidth + 1 || rect.left < -1) {
              widest = widest || `${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} (${Math.round(rect.left)}→${Math.round(rect.right)})`;
            }
          }
        }
        return { images, external, overflow, widest };
      }, new URL(baseUrl).origin);
      if (problems.external) console.log(`    · ${problems.external} image(s) externe(s) non chargée(s) (volontairement hors de portée : pas de trafic sortant)`);
      if (problems.images.length || problems.overflow > 1) {
        broken++;
        console.warn(`  ⚠ ${theme}/${viewportName}/${route} : ${problems.images.length} image(s) non chargée(s) ${problems.images.join(', ')} · débordement ${problems.overflow}px ${problems.widest ?? ''}`);
      }

      const dir = path.join(outDir, theme, viewportName);
      mkdirSync(dir, { recursive: true });
      await page.screenshot({ path: path.join(dir, `${slugOf(route)}.png`), fullPage: true });
      count++;
      console.log(`  ✓ ${theme}/${viewportName}/${slugOf(route)}.png`);
      await page.close();
    }
  }
  await context.close();
}
await browser.close();
console.log(`\n${count} captures → ${outDir}${broken ? `\n⚠ ${broken} vue(s) avec un signal d'alerte` : ''}`);
