// uso: node src/shot.mjs <slide> [passos] [espera ms]  → src/build/sNN-P.png
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import path from 'node:path'; import fs from 'node:fs'; import { fileURLToPath } from 'node:url';
const D = path.dirname(fileURLToPath(import.meta.url));
const n = process.argv[2] || '1', st = +(process.argv[3] || 0), wait = +(process.argv[4] || 4500), lang = process.argv[5] || 'pt';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.addInitScript(l => { try { localStorage.setItem('xy27-lang', l); localStorage.setItem('xy27-snd', 'off'); } catch (e) {} }, lang);
await p.goto('file://' + path.join(D, '..', 'index.html') + '#' + n);
await p.waitForTimeout(wait);
for (let i = 0; i < st; i++) { await p.keyboard.press('ArrowRight'); await p.waitForTimeout(3200); }
fs.mkdirSync(path.join(D, 'build'), { recursive: true });
const out = path.join(D, 'build', `s${String(n).padStart(2, '0')}-${st}${lang === 'pt' ? '' : '-' + lang}.png`);
await p.screenshot({ path: out }); console.log(out, 'erros:', errs.length ? errs : 'nenhum'); await b.close();
