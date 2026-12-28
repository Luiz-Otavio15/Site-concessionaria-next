import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BuscaCarros from "@/components/BuscaCarros";
import { buscarCategoria, categorias } from "@/data/catalogo";
import { caminhoPublico } from "@/lib/caminhos";

// Tipo dos parâmetros da URL. O nome "categoria" é o mesmo da pasta [categoria].
// Exemplo: em /carros/antigos, params.categoria vale "antigos".
type CategoriaParams = {
  categoria: string;
};

type CategoriaPageProps = {
  params: Promise<CategoriaParams>;
};

// Esta função roda durante o "npm run build" e gera uma página para cada categoria.
// Exemplo: { categoria: "antigos" } cria a página /carros/antigos/.
export function generateStaticParams(): CategoriaParams[] {
  return categorias.map((categoria) => ({ categoria: categoria.slug }));
}

// Só aceita as categorias geradas acima; qualquer outro endereço mostra 404.
export const dynamicParams = false;

// Define o título da aba do navegador para cada categoria.
export async function generateMetadata({
  params,
}: CategoriaPageProps): Promise<Metadata> {
  const { categoria } = await params;
  const dados = buscarCategoria(categoria);

  return {
    title: dados ? dados.nome : "Categoria não encontrada",
  };
}

// Componente principal da página /carros/[categoria].
export default async function CategoriaPage({ params }: CategoriaPageProps) {
  const { categoria } = await params;

  // Procura a categoria na lista de data/catalogo.ts usando o slug da URL.
  const dados = buscarCategoria(categoria);

  // Se não existir essa categoria, mostra a página 404.
  if (!dados) {
    notFound();
  }

  return (
    <main className="site-main">
      {/* Topo da página: nome e foto da categoria */}
      
      
      <div className="categoria-destaque efeito-vidro">
        <h1 className="categoria-titulo">{dados.nome}</h1>
        <img
          src={caminhoPublico(dados.imagem)}
          alt={dados.nome}
          width={600}
          height={400}
        />
        <br/>
        <Link href="/telacarros" className="voltar-link">
        ← Voltar para categorias
        </Link>
      </div>

      {/* Envia a lista de carros da categoria e o slug para o componente de busca. */}
      <BuscaCarros categoria={dados.slug} carros={dados.carros} />
    </main>
  );
}
