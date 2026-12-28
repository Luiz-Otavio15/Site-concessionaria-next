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
          A Street motors concessionária especializada em carros novos,
          criada para atender todos os perfis de motoristas. Desde modelos
          ideais para iniciantes, passando pelos intermediários, até máquinas
          esportivas e superesportivas, nossa missão é oferecer desempenho,
          conforto e estilo em cada escolha. Aqui, cada carro representa mais do
          que um meio de transporte é o início de novas conquistas e
          experiências sobre quatro rodas.
        </p>
        <div className="frases">
          <p>“O carro certo não muda apenas seu trajeto, muda sua história.”</p>
          <p>
            “Grandes sonhos começam com a coragem de pisar no acelerador.”
          </p>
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
