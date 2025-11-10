import "./globals.css";
import Topo from "../componentes/Topo";
import Rodape from "../componentes/Rodape";

export const metadata = {
  title: "ÉRICA NASCIMENTO | Portfolio",
  description: "Portfolio de Érica Nascimento, desenvolvedora FullStack.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Topo/>
        {children}
        <Rodape/>
      </body>
    </html>
  );
}
