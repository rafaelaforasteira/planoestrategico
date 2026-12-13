# XINGYU 2027 — Plano Estratégico · Janeiro & Fevereiro

Apresentação interativa do plano estratégico dos primeiros 60 dias de 2027, no mesmo estilo da apresentação
"Planejamento & Reestruturação" (repositório `apresentacao`).

## Estrutura
- `index.html` — apresentação pronta (abre direto no navegador, offline). Clique/setas avançam; `F` tela cheia; `G` todos os slides.
- `src/slides/` — um arquivo HTML por slide (`s01.html`, `s02.html`, …), construídos um de cada vez.
- `src/rascunhos/` — rascunhos de slides ainda não aprovados (não entram no deck).
- `src/deck.css` e `src/engine.js` — sistema visual e motor herdados da apresentação anterior · `src/plan.css` — componentes deste plano.
- `src/i18n.json` — traduções (mandarim simplificado e cantonês tradicional) · `src/STYLE.md` — guia de estilo.

## Gerar
```bash
node src/build.mjs
```
