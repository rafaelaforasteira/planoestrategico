# XINGYU — Planejamento 2027 · Janeiro, Fevereiro e Março

Apresentação interativa do plano estratégico dos primeiros 90 dias de 2027, na mesma linguagem da apresentação
"Planejamento & Reestruturação" (repositório `apresentacao`), em versão branca.

## Estrutura
- `index.html` — apresentação pronta (abre direto no navegador, offline). Clique/setas avançam; `F` tela cheia; `G` todos os slides.
- `src/slides/` — um arquivo HTML por slide (`s01.html`, `s02.html`, …), construídos um de cada vez.
- `src/rascunhos/` — rascunhos de slides ainda não aprovados (versão escura de 60 dias; não entram no deck).
- `src/deck.css` e `src/engine.js` — sistema visual e motor herdados da apresentação anterior · `src/plan.css` — componentes deste plano.
- `src/i18n.json` — traduções (mandarim simplificado e cantonês tradicional) · `src/STYLE.md` — guia de estilo.

## Gerar
```bash
node src/build.mjs
```
