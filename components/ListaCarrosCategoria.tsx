import Link from "next/link";
import type { Carro } from "@/data/catalogo";
import { caminhoPublico } from "@/lib/caminhos";
import { formatarPreco } from "@/lib/formatar";

// Mostra apenas os cards dos carros de uma categoria.
// Quem filtra é o componente BuscaCarros; ele passa a lista já filtrada em "carros".
export default function ListaCarrosCategoria({
  categoria,
  carros,
}: {
  categoria: string;
  carros: Carro[];
}) {
  return (
    <div className="cards-grid">
      {/* Para cada carro, cria um card que leva para a página de detalhes. */}
      {carros.map((carro) => (
        <Link
          key={carro.id}
          href={`/carros/${categoria}/${carro.id}`}
          prefetch={false}
          className="carro-card"
        >
          {/* Foto do carro. O caminho vem do campo "imagem" em data/catalogo.ts. */}
          <div className="carro-card-img">
            <img
              src={caminhoPublico(carro.imagem)}
              alt={carro.modelo}
              loading="lazy"
            />
          </div>

          {/* Nome do carro */}
          <h3>{carro.modelo}</h3>

          {/* Preço e level ficam lado a lado por causa da classe carro-meta. */}
          <div className="carro-meta">
            <span className="carro-valor">R$ {formatarPreco(carro.valor)}</span>
            {carro.level !== undefined ? (
              <span className="level-badge">Level {carro.level}</span>
            ) : null}
          </div>

          {/* Só mostra a descrição se ela não estiver vazia. */}
          {carro.descricao ? (
            <p className="carro-descricao">{carro.descricao}</p>
          ) : null}
        </Link>
      ))}
    </div>
  );
}
