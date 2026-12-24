import type { Metadata } from "next";
import BuscaCategorias from "@/components/BuscaCategorias";
import { categorias } from "@/data/catalogo";

// Título da aba do navegador; o layout transforma em "Carros | DriveCrew".
export const metadata: Metadata = {
  title: "Carros",
};

// Página /telacarros: mostra todas as categorias e a busca.
export default function CarrosPage() {
  return (
    <main className="site-main">
      {/* Componente de busca: recebe a lista de categorias de data/catalogo.ts. */}
      <BuscaCategorias categorias={categorias} />

      {/* Frases exibidas no fim da página. */}
      <section className="secao secao-clara frases-secao">
        <p>“O carro certo não muda apenas seu trajeto, muda sua história.”</p>
        <p>“Grandes sonhos começam com a coragem de pisar no acelerador.”</p>
      </section>
    </main>
  );
}
