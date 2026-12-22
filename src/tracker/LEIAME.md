# Prévia do tracker (slide 30.1)

`tracker.html` é a aba **Vendas › Pedidos** do repositório `tracking-comercial`, empacotada num arquivo só
(React + CSS + fonte Inter embutidos), com os dados de exemplo do próprio repositório.
O slide 30.1 carrega esse arquivo num quadro interativo quando a etapa abre.

Para atualizar depois de mudanças no tracker:

1. Clonar `tracking-comercial` ao lado deste repositório e rodar `npm ci` nele.
2. Aqui: `npm i` e `npm run build` (gera `tracker.html`). Use `TRACKER_REPO=/caminho` se o clone estiver em outro lugar.
3. Rodar `node src/build.mjs`: o build embute o `tracker.html` no slide 30.1 sozinho.

`shim/` substitui `next/link` e `next/navigation`, que só existem dentro do Next.js.
