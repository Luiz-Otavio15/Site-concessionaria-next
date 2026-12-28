import Link from "next/link";
import type { Categoria } from "@/data/catalogo";
import { caminhoPublico } from "@/lib/caminhos";

// Mostra apenas os cards das categorias recebidas.
// Quem filtra é o componente BuscaCategorias; aqui cuidamos só da parte visual.
export default function ListaCategorias({
  categorias,
}: {
  categorias: Categoria[];
}) {
  return (
    <div className="cards-grid">
      {/* Cada categoria vira um link para a página /carros/<slug>. */}
      {categorias.map((categoria) => (
        <Link
          key={categoria.slug}
          href={`/carros/${categoria.slug}`}
          prefetch={false}
          className="categoria-card efeito-vidro"
        >
          <span className="categoria-card-img">
            <img
              src={caminhoPublico(categoria.imagem)}
              alt={categoria.nome}
              loading="lazy"
            />
          </span>
          <h3>{categoria.nome}</h3>
          <span className="categoria-card-count">
            {/* Mostra a quantidade de carros e usa singular ou plural. */}
            {categoria.carros.length}{" "}
            {categoria.carros.length === 1 ? "modelo" : "modelos"}
          </span>
        </Link>
      ))}
    </div>
  );
}
