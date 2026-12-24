import type { Metadata } from "next";
import TabelaCarros from "@/components/TabelaCarros";
import { todosOsCarros } from "@/data/catalogo";

// Título da aba do navegador; o layout transforma em "Tabela | DriveCrew".
export const metadata: Metadata = {
  title: "Tabela",
};

// Página /telatabela: tabela com todos os carros, busca e filtro de level.
export default function TabelaPage() {
  return (
    <main className="site-main">
      {/* "todosOsCarros" é a lista que junta os carros de todas as categorias. */}
      <TabelaCarros carros={todosOsCarros} />
    </main>
  );
}
