import { createRoot } from "react-dom/client";
import { MenuLateral } from "@/components/MenuLateral";
import { Rolagem } from "@/components/Rolagem";
import { TelaPedidos } from "@/components/pedidos/TelaPedidos";
import { AGORA, PEDIDOS_EXEMPLO } from "@/lib/dados-exemplo";
import "@/app/globals.css";
function App() {
  return (<><Rolagem /><div className="estrutura"><MenuLateral /><main className="conteudo">
    <TelaPedidos pedidos={PEDIDOS_EXEMPLO} agoraIso={AGORA.toISOString()} /></main></div></>);
}
createRoot(document.getElementById("raiz")!).render(<App />);
