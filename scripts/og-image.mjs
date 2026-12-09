// Fabrique public/og.png (1200 × 630), l'image affichée quand le site est partagé.
// À relancer seulement si le nom ou la phrase d'accroche change :
//   npm i -D playwright && npx playwright install chromium && npm run og
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { site } from '../src/config.ts';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = fileURLToPath(new URL('..', import.meta.url));
const font = (p) => readFileSync(`${root}node_modules/${p}`).toString('base64');
const taches = ['Comptes rendus', 'Relances clients', 'Réponses reçues', 'Nouveaux contacts'];
const coche = '<svg viewBox="0 0 24 24" fill="none" stroke="#8dffbd" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>';
const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><style>
@font-face{font-family:U;src:url(data:font/woff2;base64,${font('@fontsource-variable/unbounded/files/unbounded-latin-wght-normal.woff2')}) format('woff2');font-weight:200 900}
@font-face{font-family:D;src:url(data:font/woff2;base64,${font('@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2')}) format('woff2');font-weight:100 1000}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;display:grid;grid-template-columns:1fr 1fr;font-family:D,sans-serif;position:relative}
.a{background:#e3e3e8;color:#17171c;padding:56px 56px 0 56px}
.b{background:#10231b;color:#f1f5ef;padding:56px 56px 0 72px}
.t{display:inline-block;font-weight:700;font-size:17px;letter-spacing:.1em;text-transform:uppercase;border:3px solid currentColor;padding:6px 12px;margin-bottom:22px}
.b .t{background:#8dffbd;border-color:#8dffbd;color:#10231b}
h1,.h{font:700 46px/1.2 U;letter-spacing:-.02em}
.h{color:#8dffbd}
.p{margin-top:26px;display:flex;flex-direction:column;align-items:flex-start;gap:13px}
.p div{background:#fff;box-shadow:0 7px 0 #c4c4cc;padding:12px 18px;font-weight:700;font-size:24px;display:flex;gap:14px;align-items:center}
.p i{width:22px;height:22px;border:3px solid #17171c}
.p div:nth-child(1){transform:rotate(-4deg)}.p div:nth-child(2){margin-left:150px;transform:rotate(5deg)}.p div:nth-child(3){margin-left:20px;transform:rotate(-3deg)}
.l{margin-top:96px}
.l div{display:flex;gap:16px;align-items:center;font-weight:700;font-size:27px;padding:15px 0;border-top:2px solid #3c5a4b}
.l svg{width:30px;height:30px}
.n{position:absolute;left:56px;bottom:36px;font-weight:700;font-size:22px;color:#17171c}
.s{position:absolute;left:556px;top:271px;width:88px;height:88px;border-radius:50%;background:#8dffbd;border:7px solid #10231b;display:grid;place-items:center}
.s svg{width:38px;height:38px}
</style></head><body>
<div class="a"><span class="t">Aujourd’hui</span><h1>Les tâches répétitives de votre équipe,</h1>
<div class="p"><div><i></i>Relancer les clients</div><div><i></i>Trier les réponses</div><div><i></i>Saisir les comptes rendus</div></div></div>
<div class="b"><span class="t">Avec le robot</span><p class="h">faites par un robot.</p>
<div class="l">${taches.map((t) => `<div>${coche}${t}</div>`).join('')}</div></div>
<div class="s"><svg viewBox="0 0 24 24" fill="none" stroke="#10231b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M14 6l6 6-6 6"/></svg></div>
<p class="n">${site.name} · automatisation pour PME</p>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: `${root}public/og.png` });
await browser.close();
console.log('public/og.png écrit');
