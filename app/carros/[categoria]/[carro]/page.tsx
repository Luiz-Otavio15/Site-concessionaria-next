import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buscarCategoria, categorias } from "@/data/catalogo";
import { caminhoPublico } from "@/lib/caminhos";
import { formatarPreco } from "@/lib/formatar";

// Parâmetros da URL: /carros/<categoria>/<carro>
// Exemplo: /carros/antigos/antigos-18
type CarroParams = {
  categoria: string;
  carro: string;
};

type CarroPageProps = {
  params: Promise<CarroParams>;
};

// Gera uma página estática para cada carro de cada categoria.
// Isso é necessário porque o site usa exportação estática (output: "export").
export function generateStaticParams(): CarroParams[] {
  return categorias.flatMap((categoria) =>
    categoria.carros.map((carro) => ({
      categoria: categoria.slug,
      carro: carro.id,
    })),
  );
}

// Só aceita os carros gerados acima; qualquer outro endereço mostra 404.
export const dynamicParams = false;

// Define o título da aba do navegador com o nome do carro.
export async function generateMetadata({
  params,
}: CarroPageProps): Promise<Metadata> {
  const { categoria, carro } = await params;
  const dadosCategoria = buscarCategoria(categoria);
  const veiculo = dadosCategoria?.carros.find((item) => item.id === carro);

  return {
    title: veiculo ? veiculo.modelo : "Carro não encontrado",
  };
}

export default async function DetalhesCarro({ params }: CarroPageProps) {
  const { categoria, carro } = await params;

  // Primeiro encontra a categoria; depois encontra o carro pelo id dentro dela.
  const dadosCategoria = buscarCategoria(categoria);
  const veiculo = dadosCategoria?.carros.find((item) => item.id === carro);

  if (!dadosCategoria || !veiculo) {
    notFound();
  }

  return (
    <main className="site-main">
      <section className="carro-detalhe">
        {/* Link para voltar à lista de carros da mesma categoria. */}
        <Link
          href={`/carros/${dadosCategoria.slug}`}
          prefetch={false}
          className="voltar-link-detalhes"
        >
          ← Voltar para {dadosCategoria.nome}
        </Link>

        <h1 className="carro-detalhe-titulo">{veiculo.modelo}</h1>

        <div className="carro-detalhe-img">
          <img
            src={caminhoPublico(veiculo.imagem)}
            alt={veiculo.modelo}
            width={800}
            height={500}
          />
        </div>

        <div className="carro-detalhe-info">
          <p className="carro-detalhe-preco">
            R$ {formatarPreco(veiculo.valor)}
          </p>
          
        </div>
        <h2>Categoria</h2>
        <p>{dadosCategoria.nome || "Não existe categoria"}</p>

        <h2>Descrição</h2>
        <p>{veiculo.descricao || "Sem descrição cadastrada."}</p>

        <h2>Motor</h2>
        <p>{veiculo.motor || "Informação não cadastrada."}</p>

        <h2>Porta-malas</h2>
        <p>{veiculo.portaMalas || "Informação não cadastrada."}</p>

        <h2>Assentos</h2>
        <p>{veiculo.assento || "Informação não cadastrada."}</p>
      </section>
    </main>
  );
}
