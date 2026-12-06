import { Hero } from "../components/Hero";
import { HomeOverview } from "../components/HomeOverview";
import { Highlights } from "../components/Automations";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "Suporte de TI e Automação",
  "Gabriel Ferreira: mais de 10 mil chamados em Service Desk corporativo, infraestrutura Windows, Active Directory e automação em PowerShell. Conheça a trajetória e baixe o currículo.",
  "/",
);

export default function Home() {
  return (
    <main id="conteudo-principal" tabIndex={-1}>
      <Hero />
      <Highlights />
      <HomeOverview />
    </main>
  );
}
