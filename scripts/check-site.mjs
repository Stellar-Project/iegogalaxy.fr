// Contrôles automatiques d'une page : console, débordement, images, polices,
// thème, carrousel, visionneuse d'Esprits, menu mobile, analytics.
//
//   node scripts/check-site.mjs --base http://localhost:4321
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
const base = flag('base', 'http://localhost:4321');


// Le sitemap n'existe que dans le build de production (`npm run preview`) :
// l'intégration @astrojs/sitemap ne le sert pas depuis le serveur de dev.
const isPreview = flag('preview', 'false') === 'true';

const ROUTES = [
  '/', '/telechargement', '/tutoriel', '/actualites', '/actualites/actualites-1', '/actualites/actualites-2', '/actualites/actualites-3',
  '/apropos', '/faq', '/wiki', '/jeux', '/mentions-legales', '/plan-du-site', '/rss.xml', '/sitemap-index.xml', '/robots.txt', '/manifest.json', '/sw.js', '/page-inexistante',
];
const WIDTHS = [390, 834, 1024, 1280, 1440];

// La revue se fait uniquement en local : le DNS de Chromium est fermé en
// dehors de la boucle locale. La mesure d'audience de production et les
// avatars Discord ne sont jamais contactés par ces scripts.
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
  args: ['--no-sandbox', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE 127.0.0.1', '--hide-scrollbars'],
});
let failures = 0;
const fail = (message) => {
  failures++;
  console.log('  ✗', message);
};

console.log('\n─── Routes ───');
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: 'fr-FR' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && !/Failed to load resource/.test(m.text()) && errors.push(m.text()));
  page.on('response', (r) => r.status() >= 400 && !r.url().endsWith('page-inexistante') && errors.push(`${r.status()} ${r.url()}`));
  // Les requêtes tierces (mesure d'audience, avatars Discord) peuvent être hors
  // de portée depuis la machine de revue : on ne juge que le site lui-même.
  // Une requête annulée par le navigateur (ERR_ABORTED : chargement partiel des
  // vidéos, navigation avant la fin d'un module Vite) n'est pas une erreur.
  page.on('requestfailed', (r) => {
    const reason = r.failure()?.errorText ?? '';
    if (reason === 'net::ERR_ABORTED') return;
    if (r.url().startsWith(base) && !r.url().endsWith('page-inexistante')) errors.push(`échec réseau ${reason} ${r.url()}`);
  });
  for (const route of ROUTES) {
    if (route === '/sitemap-index.xml' && !isPreview) {
      console.log('  – /sitemap-index.xml → ignoré en dev (vérifié sur le build avec --preview true)');
      continue;
    }
    const response = await page.goto(base + route, { waitUntil: 'load' });
    const status = response?.status();
    const ok = route === '/page-inexistante' ? status === 404 : status === 200;
    if (!ok) fail(`${route} → HTTP ${status}`);
    else console.log(`  ✓ ${route} → ${status}`);
  }
  if (errors.length) fail(`Erreurs console : ${errors.join(' | ')}`);
  await context.close();
}

console.log('\n─── Débordement horizontal (390 → 1440 px) ───');
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'fr-FR' });
  const page = await context.newPage();
  for (const route of ROUTES.filter((r) => !/\.(xml|txt|json|js)$/.test(r) && r !== '/page-inexistante')) {
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(base + route, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts && document.fonts.ready);
      const r = await page.evaluate(() => ({
        cw: document.documentElement.clientWidth,
        sw: document.documentElement.scrollWidth,
        iw: window.innerWidth,
        bodySw: document.body.scrollWidth,
      }));
      if (r.cw !== width || r.sw > width + 1 || r.iw > width + 1) fail(`${route} @${width}px → client ${r.cw}, scroll ${r.sw}, inner ${r.iw}`);
    }
  }
  console.log(failures ? '' : '  ✓ aucun débordement');
  await context.close();
}

console.log('\n─── En-tête, SEO, polices, analytics ───');
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: 'fr-FR' });
  const page = await context.newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  const head = await page.evaluate(() => ({
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.content,
    canonical: document.querySelector('link[rel="canonical"]')?.href,
    og: document.querySelectorAll('meta[property^="og:"]').length,
    twitter: document.querySelectorAll('meta[name^="twitter:"]').length,
    analytics: document.querySelectorAll('script[src*="stats.iegogalaxy.fr"]').length,
    manifest: document.querySelector('link[rel="manifest"]')?.getAttribute('href'),
    themeColor: document.querySelector('meta[name="theme-color"]')?.content,
    lang: document.documentElement.lang,
    fonts: Array.from(document.fonts).filter((f) => f.status === 'loaded').map((f) => `${f.family} ${f.weight}`),
    // Les vrais emojis : pictogrammes hors symboles typographiques (©, ®, ™…),
    // sélecteurs de variante et liants de séquence.
    emoji: (document.body.innerText.match(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]|\uFE0F|\u200D/gu) || []).join(''),
    emojiTitle: (document.title.match(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]|\uFE0F|\u200D/gu) || []).join(''),
  }));
  console.log(JSON.stringify(head, null, 1));
  if (head.analytics !== 1) fail(`script analytics présent ${head.analytics} fois`);
  if (!head.canonical || !head.description || head.og < 4 || head.twitter < 3) fail('balises SEO incomplètes');
  if (!head.fonts.some((f) => f.startsWith('Barlow Condensed')) || !head.fonts.some((f) => f.startsWith('Archivo'))) fail('polices non chargées');
  if (head.emoji || head.emojiTitle) fail('emoji détecté');
  if (head.lang !== 'fr') fail('langue du document');
  await context.close();
}

console.log('\n─── Interactions (accueil) ───');
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'fr-FR' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(base + '/', { waitUntil: 'load' });
  // Thème
  const theme0 = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  await page.click('.topbar [data-theme-set="dark"]');
  const theme1 = await page.evaluate(() => ({ theme: document.documentElement.getAttribute('data-theme'), stored: localStorage.getItem('stellar-theme'), bg: getComputedStyle(document.body).backgroundColor, pressed: document.querySelector('.topbar [data-theme-set="dark"]').getAttribute('aria-pressed'), meta: document.querySelector('meta[name="theme-color"]').content }));
  await page.reload({ waitUntil: 'load' });
  const theme2 = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  console.log(`  thème : ${theme0} → clic sombre → ${theme1.theme} (stocké ${theme1.stored}, fond ${theme1.bg}, theme-color ${theme1.meta}) → après rechargement ${theme2}`);
  if (theme0 !== 'light' || theme1.theme !== 'dark' || theme1.stored !== 'dark' || theme2 !== 'dark' || theme1.pressed !== 'true') fail('bascule de thème');
  await page.click('.topbar [data-theme-set="light"]');
  const theme3 = await page.evaluate(() => ({ theme: document.documentElement.getAttribute('data-theme'), bg: getComputedStyle(document.body).backgroundColor, meta: document.querySelector('meta[name="theme-color"]').content }));
  console.log(`  retour clair : ${theme3.theme} (fond ${theme3.bg}, theme-color ${theme3.meta})`);
  // Visionneuse
  await page.click('.spirits__btn');
  const v0 = await page.evaluate(() => ({ hidden: document.getElementById('spirit-viewer').hidden, count: document.querySelector('[data-viewer-count]').textContent, src: document.querySelector('[data-viewer-image]').getAttribute('src') }));
  await page.click('[data-viewer-next]');
  await page.keyboard.press('ArrowRight');
  const v1 = await page.evaluate(() => ({ count: document.querySelector('[data-viewer-count]').textContent, src: document.querySelector('[data-viewer-image]').getAttribute('src') }));
  await page.keyboard.press('Escape');
  const v2 = await page.evaluate(() => ({ hidden: document.getElementById('spirit-viewer').hidden, overflow: document.body.style.overflow }));
  console.log(`  visionneuse : ${JSON.stringify(v0)} → ${JSON.stringify(v1)} → fermée ${v2.hidden}`);
  if (v0.hidden || v1.count === v0.count || !v2.hidden) fail('visionneuse des Esprits');
  // Carrousel
  const c0 = await page.evaluate(() => { const t = document.querySelector('[data-carousel-track]'); const n = document.querySelector('[data-carousel-next]'); const p = document.querySelector('[data-carousel-prev]'); return { left: t.scrollLeft, nextDisabled: n.disabled, prevDisabled: p.disabled, controls: getComputedStyle(document.querySelector('.news-carousel__controls')).display }; });
  if (c0.nextDisabled) fail('carrousel d’actualités : rien à faire défiler en 1440 px (les commandes sont masquées)');
  else {
    await page.click('[data-carousel-next]');
    await page.waitForTimeout(700);
    const c1 = await page.evaluate(() => ({ left: document.querySelector('[data-carousel-track]').scrollLeft, prevDisabled: document.querySelector('[data-carousel-prev]').disabled }));
    await page.click('[data-carousel-prev]');
    await page.waitForTimeout(700);
    const c2 = await page.evaluate(() => document.querySelector('[data-carousel-track]').scrollLeft);
    console.log(`  carrousel : ${JSON.stringify(c0)} → suivant ${JSON.stringify(c1)} → précédent ${Math.round(c2)}`);
    if (c1.left <= c0.left || c1.prevDisabled) fail('carrousel d’actualités : la flèche suivante ne fait pas défiler');
    if (c2 > 2) fail('carrousel d’actualités : la flèche précédente ne revient pas au début');
  }
  // Ancres
  const anchors = await page.evaluate(() => Array.from(document.querySelectorAll('a[href^="#"]')).map((a) => ({ href: a.getAttribute('href'), exists: !!document.querySelector(a.getAttribute('href')) })));
  console.log('  ancres :', JSON.stringify(anchors));
  if (anchors.some((a) => !a.exists)) fail('ancre sans cible');
  if (errors.length) fail(`Erreurs JS : ${errors.join(' | ')}`);
  await context.close();
}

console.log('\n─── Menu mobile (390 px) ───');
{
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'fr-FR' });
  const page = await context.newPage();
  await page.goto(base + '/', { waitUntil: 'load' });
  await page.click('#nav-toggle');
  const m = await page.evaluate(() => ({
    open: document.getElementById('nav-toggle').getAttribute('aria-expanded'),
    panelVisible: document.getElementById('mobile-nav').getBoundingClientRect().height > 200,
    links: Array.from(document.querySelectorAll('.mobile-nav__link')).map((a) => a.textContent.trim()),
    docW: document.documentElement.scrollWidth,
    viewportW: document.documentElement.clientWidth,
  }));
  console.log(' ', JSON.stringify(m));
  if (m.open !== 'true' || !m.panelVisible || m.docW > m.viewportW) fail('menu mobile');
  await page.screenshot({ path: flag('--shot', '/tmp/opencode/vrwork/menu-mobile.png') });
  await context.close();
}

console.log(failures ? `\n✗ ${failures} contrôle(s) en échec` : '\n✓ tous les contrôles passent');
await browser.close();
process.exit(failures ? 1 : 0);
