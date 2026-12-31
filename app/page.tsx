// Página inicial do site (rota "/").
// As classes usadas aqui (secao, cards-grid, carro-card etc.) estão em app/globals.css.
import ListaCategorias from "@/components/ListaCategorias";
import Slider from "@/components/Slider";
import { categorias, destaques } from "@/data/catalogo";
import { caminhoPublico } from "@/lib/caminhos";
import { formatarPreco } from "@/lib/formatar";

export default function Home() {
  return (
    <main className="site-main">
      {/* Título escondido visualmente, mas lido por leitores de tela e pelo Google. */}
      <h1 className="visually-hidden">
        DriveCrew – concessionária de carros novos
      </h1>

      {/* Carrossel de banners (componente com a troca automática e botões). */}
      <Slider />

      {/* Texto de apresentação da empresa. */}
      <section className="descricao" id="descricao">
        <h2>Descrição</h2>
        <p>
          Mais um ano chega ao fim, e a Street Motors agradece a você que fez parte do nosso caminho em 2026. Cada visita, cada conversa e cada chave entregue ajudaram a construir a nossa história.
          Que 2027 venha com estradas abertas, novos destinos e muitas conquistas. E, se entre os seus planos estiver um carro novo, estaremos prontos para acelerar esse sonho com você.
          <br />
          Boas festas e um feliz Ano Novo!
          <br />
          Equipe Street Motors
        </p>
        <div className="frases">
          
        </div>
      </section>

      {/* Lista de categorias: reutiliza o mesmo componente da página /telacarros. */}
      <section className="secao" id="carros">
        <h2 className="secao-titulo">Conheça todos os modelos</h2>
        <ListaCategorias categorias={categorias} />
      </section>

      {/* Fotos de alguns carros: a lista "destaques" fica em data/catalogo.ts. */}
      <section className="secao secao-clara" id="destaques">
        <h2 className="secao-titulo">Alguns modelos</h2>
        <div className="cards-grid">
          {destaques.map((carro) => (
            <article key={carro.id} className="carro-card efeito-vidro">
              <div className="carro-card-img">
                <img
                  src={caminhoPublico(carro.imagem)}
                  alt={carro.modelo}
                  loading="lazy"
                />
              </div>
              <h3>{carro.modelo}</h3>
              <div className="carro-meta">
                <span className="carro-valor">
                  {/* formatarPreco transforma 100000 em "100.000". */}
                  R$ {formatarPreco(carro.valor)}
                </span>
                {carro.level !== undefined ? (
                  <span className="level-badge">Level {carro.level}</span>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Logo grande exibido no fim da página inicial. */}
      <section className="foto-final">
        <img
          src={caminhoPublico("/icon.png")}
          alt="Logo DriveCrew"
          width={500}
          height={333}
          loading="lazy"
        />
      </section>
    </main>
  );
}
