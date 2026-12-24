/**
 * CATÁLOGO DE CARROS
 * ------------------
 * Este é o arquivo que guarda os dados do site.
 *
 * CADA CATEGORIA TEM:
 *   slug    -> endereço da página: /carros/<slug>
 *   nome    -> título mostrado na tela
 *   imagem  -> foto da categoria
 *   carros  -> lista de carros da categoria
 *
 * CADA CARRO TEM:
 *   id        -> identificador único
 *   modelo    -> nome do carro
 *   valor     -> preço em número (sem pontos e sem "R$")
 *   level     -> número de 0 a 12
 *   descricao -> texto curto (pode ficar vazio: "")
 *   imagem    -> foto do carro
 *   motor     -> opcional: texto sobre o motor (ex.: "2.0 turbo")
 *   portaMalas -> opcional: texto sobre o porta-malas (ex.: "450 litros")
 *
 * FOTOS:
 * - Locais: coloque o arquivo em public/carros/... e use "/carros/.../foto.webp"
 *   Exemplo: "/carros/importados/03-civic-type-r-ek9.webp"
 * - Externas: também funciona com um link completo
 *   Exemplo: "https://exemplo.com/foto-do-carro.jpg"
 *
 * PARA ADICIONAR UM CARRO:
 * 1. Escolha a categoria dentro de "categorias".
 * 2. Copie um bloco { ... } que já existe dentro de "carros".
 * 3. Troque o "id" por um novo (não pode repetir).
 * 4. Altere modelo, valor, level, descricao e imagem.
 *
 * PARA ADICIONAR UMA CATEGORIA:
 * 1. Copie um bloco de categoria { ... } inteiro.
 * 2. Troque o "slug" (sem acentos e sem espaços) e o "nome".
 * 3. Crie a foto em public/categorias/ e use "/categorias/arquivo.webp".
 */

export type Carro = {
  id: string;
  modelo: string;
  valor: number;
  // Opcional porque os carros novos podem usar os campos abaixo no lugar do level.
  level?: number;
  descricao: string;
  imagem: string;
  motor?: string;
  portaMalas?: string;
  assento?: number;
};

export type Categoria = {
  slug: string;
  nome: string;
  imagem: string;
  carros: Carro[];
};

// Lista principal do site.
// Cada objeto aqui é uma categoria, e dentro dela fica a lista "carros".
export const categorias: Categoria[] = [
  {
    "slug": "sedans",
    "nome": "Sedans",
    "imagem": "/categorias/sedans.png",
    "carros": [
      {
        "id":"sedans-a3",
        "modelo":"A3 TFSI",
        "valor":117900,
        "descricao":"Carro Sedan",
        "imagem":"/carros/sedans/Audi_A3_TFSI_1.png",
        "portaMalas":"140KG",
        "motor":"I4",
        "assento":5,
      },
    ]
  },
  {
    "slug": "anti-eletricos",
    "nome": "Anti Elétricos",
    "imagem": "/categorias/anti-eletricos.webp",
    "carros": [
      {
        "id": "anti-eletricos-01",
        "modelo": "Dolphin Diesel",
        "valor": 100000,
        "level": 2,
        "descricao": "",
        "imagem": "/carros/anti-eletricos/01-dolphin-diesel.webp"
      },
      {
        "id": "anti-eletricos-02",
        "modelo": "Seal B58",
        "valor": 250000,
        "level": 3,
        "descricao": "",
        "imagem": "/carros/anti-eletricos/02-seal-b58.webp"
      }
    ]
  },
  /* antigos */
  {
    "slug": "antigos",
    "nome": "Antigos",
    "imagem": "/categorias/Civic_SI.png",
    "carros": [
      {
        "id": "antigos-01",
        "modelo": "Twingo",
        "valor": 5000,
        "level": 0,
        "descricao": "Compacto e carismático, conhecido pelo design diferente e economia, ideal para quem gosta de carros simples e marcantes.",
        "imagem": "/carros/antigos/01-twingo.webp"
      },
      {
        "id": "antigos-02",
        "modelo": "Brasilia",
        "valor": 6000,
        "level": 0,
        "descricao": "Clássico brasileiro com visual retrô e mecânica robusta, símbolo das décadas passadas.",
        "imagem": "/carros/antigos/02-brasilia.webp"
      },
      {
        "id": "antigos-03",
        "modelo": "Corsa Wind",
        "valor": 6500,
        "level": 0,
        "descricao": "Popular confiável, marcou época pela economia e praticidade no dia a dia.",
        "imagem": "/carros/antigos/03-corsa-wind.webp"
      },
      {
        "id": "antigos-04",
        "modelo": "Uno Mille",
        "valor": 8000,
        "level": 0,
        "descricao": "Ícone da simplicidade e resistência, muito querido pela manutenção fácil e durabilidade.",
        "imagem": "/carros/antigos/04-uno-mille.webp"
      },
      {
        "id": "antigos-05",
        "modelo": "Fusca 1600",
        "valor": 8000,
        "level": 0,
        "descricao": "Um dos maiores clássicos do mundo, famoso pelo design atemporal e mecânica confiável.",
        "imagem": "/carros/antigos/05-fusca-1600.webp"
      },
      {
        "id": "antigos-06",
        "modelo": "Escort 1.6",
        "valor": 10000,
        "level": 0,
        "descricao": "Clássico dos anos 90, une conforto, bom desempenho e visual marcante.",
        "imagem": "/carros/antigos/06-escort-1-6.webp"
      },
      {
        "id": "antigos-07",
        "modelo": "Chevette DL",
        "valor": 12000,
        "level": 0,
        "descricao": "Tradicional e robusto, muito valorizado por entusiastas de carros antigos.",
        "imagem": "/carros/antigos/07-chevette-dl.webp"
      },
      {
        "id": "antigos-08",
        "modelo": "Tigra",
        "valor": 15000,
        "level": 0,
        "descricao": "Esportivo compacto com design ousado, destaque entre os cupês nacionais.",
        "imagem": "/carros/antigos/08-tigra.webp"
      },
      {
        "id": "antigos-09",
        "modelo": "Gol CL",
        "valor": 15000,
        "level": 0,
        "descricao": "Modelo que marcou gerações, conhecido pela robustez e dirigibilidade simples",
        "imagem": "/carros/antigos/09-gol-cl.webp"
      },
      {
        "id": "antigos-10",
        "modelo": "Voyage 1.8",
        "valor": 18000,
        "level": 0,
        "descricao": "Sedã clássico, confortável e elegante, muito popular nas décadas passadas.",
        "imagem": "/carros/antigos/10-voyage-1-8.webp"
      },
      {
        "id": "antigos-11",
        "modelo": "Chevette Tubarão",
        "valor": 20000,
        "level": 0,
        "descricao": "Versão icônica, reconhecida pelo visual diferenciado e forte presença. visual marcante.",
        "imagem": "/carros/antigos/11-chevette-tubarao.webp"
      },
      {
        "id": "antigos-12",
        "modelo": "Golf MK3 GLX",
        "valor": 25000,
        "level": 0,
        "descricao": "Hatch médio clássico, combina conforto, qualidade e bom desempenho.",
        "imagem": "/carros/antigos/12-golf-mk3-glx.webp"
      },
      {
        "id": "antigos-13",
        "modelo": "Escort XR3",
        "valor": 25000,
        "level": 0,
        "descricao": "Esportivo clássico, famoso pelo visual agressivo e espírito esportivo.",
        "imagem": "/carros/antigos/13-escort-xr3.webp"
      },
      {
        "id": "antigos-14",
        "modelo": "Uno 1.6R",
        "valor": 28000,
        "level": 0,
        "descricao": "Versão esportiva do Uno, rara e muito valorizada entre colecionadores.",
        "imagem": "/carros/antigos/14-uno-1-6r.webp"
      },
      {
        "id": "antigos-15",
        "modelo": "X12 1.6 Tocantins",
        "valor": 29000,
        "level": 0,
        "descricao": "Clássico aventureiro, resistente e com visual único para trilhas leves.",
        "imagem": "/carros/antigos/15-x12-1-6-tocantins.webp"
      },
      {
        "id": "antigos-16",
        "modelo": "Vectra 2.2",
        "valor": 33000,
        "level": 0,
        "descricao": "Sedã robusto e confortável, referência de desempenho e estabilidade.",
        "imagem": "/carros/antigos/16-vectra-2-2.webp"
      },
      {
        "id": "antigos-17",
        "modelo": "Vectra GSI",
        "valor": 40000,
        "level": 1,
        "descricao": "Sedã esportivo que marcou época, potente e muito desejado até hoje.",
        "imagem": "/carros/antigos/17-vectra-gsi.webp"
      },
      {
        "id": "antigos-18",
        "modelo": "Uno turbo 1996",
        "valor": 48000,
        "level": 0,
        "descricao": "Ícone esportivo nacional, compacto, rápido e extremamente raro.",
        "imagem": "/carros/antigos/18-uno-turbo-1996.webp"
      },
      {
        "id": "antigos-19",
        "modelo": "Omega 4.1",
        "valor": 50000,
        "level": 1,
        "descricao": "Sedã de luxo com motor forte, conforto e presença marcante.",
        "imagem": "/carros/antigos/19-omega-4-1.webp"
      },
      {
        "id": "antigos-20",
        "modelo": "Tempra Turbo",
        "valor": 50000,
        "level": 1,
        "descricao": "Clássico turbo nacional, conhecido pela potência e desempenho acima da média.",
        "imagem": "/carros/antigos/20-tempra-turbo.webp"
      },
      {
        "id": "antigos-21",
        "modelo": "Astra GSI",
        "valor": 55000,
        "level": 1,
        "descricao": "Esportivo equilibrado, mistura conforto, visual esportivo e boa performance.",
        "imagem": "/carros/antigos/21-astra-gsi.webp"
      },
      {
        "id": "antigos-22",
        "modelo": "kadett GSI",
        "valor": 55000,
        "level": 1,
        "descricao": "Hatch esportivo clássico, muito querido pela performance e estilo.",
        "imagem": "/carros/antigos/22-kadett-gsi.webp"
      },
      {
        "id": "antigos-23",
        "modelo": "Gol GTS",
        "valor": 60000,
        "level": 1,
        "descricao": "Um dos esportivos mais marcantes da Volkswagen no Brasil.",
        "imagem": "/carros/antigos/23-gol-gts.webp"
      },
      {
        "id": "antigos-24",
        "modelo": "Corsa GSI",
        "valor": 60000,
        "level": 1,
        "descricao": "Compacto esportivo, raro e valorizado entre os fãs da marca.",
        "imagem": "/carros/antigos/24-corsa-gsi.webp"
      },
      {
        "id": "antigos-25",
        "modelo": "Golf GTI MK4",
        "valor": 65000,
        "level": 1,
        "descricao": "Hot hatch moderno para sua época, une conforto e esportividade.",
        "imagem": "/carros/antigos/25-golf-gti-mk4.webp"
      },
      {
        "id": "antigos-26",
        "modelo": "Marea Turbo",
        "valor": 70000,
        "level": 1,
        "descricao": "Sedã esportivo turbo, famoso pela potência e desempenho impressionante.",
        "imagem": "/carros/antigos/26-marea-turbo.webp"
      },
      {
        "id": "antigos-27",
        "modelo": "Golf GTI MK 4.5",
        "valor": 70000,
        "level": 1,
        "descricao": "Evolução do GTI, mantendo esportividade e visual refinado.",
        "imagem": "/carros/antigos/27-golf-gti-mk-4-5.webp"
      },
      {
        "id": "antigos-28",
        "modelo": "Gol GTI",
        "valor": 80000,
        "level": 1,
        "descricao": "Primeiro GTI nacional, símbolo de esportividade e inovação.",
        "imagem": "/carros/antigos/28-gol-gti.webp"
      },
      {
        "id": "antigos-29",
        "modelo": "Landau",
        "valor": 80000,
        "level": 1,
        "descricao": "Clássico de luxo, grande, confortável e cheio de presença.",
        "imagem": "/carros/antigos/29-landau.webp"
      },
      {
        "id": "antigos-30",
        "modelo": "A3 20v",
        "valor": 80000,
        "level": 1,
        "descricao": "Hatch premium com motor potente e excelente acabamento.",
        "imagem": "/carros/antigos/30-a3-20v.webp"
      },
      {
        "id": "antigos-31",
        "modelo": "Civic SI 2000",
        "valor": 99000,
        "level": 1,
        "descricao": "Esportivo japonês confiável, conhecido pela dirigibilidade e desempenho.",
        "imagem": "/carros/antigos/31-civic-si-2000.webp"
      },
      {
        "id": "antigos-32",
        "modelo": "Opala Comodoro",
        "valor": 105000,
        "level": 2,
        "descricao": "Clássico nacional elegante, confortável e muito respeitado.",
        "imagem": "/carros/antigos/32-opala-comodoro.webp"
      },
      {
        "id": "antigos-33",
        "modelo": "Veraneio 4.3",
        "valor": 105000,
        "level": 2,
        "descricao": "SUV clássico robusto, ideal para quem gosta de carros grandes e fortes.",
        "imagem": "/carros/antigos/33-veraneio-4-3.webp"
      },
      {
        "id": "antigos-34",
        "modelo": "Opala Diplomata",
        "valor": 110000,
        "level": 2,
        "descricao": "Versão de luxo do Opala, sinônimo de conforto e sofisticação.",
        "imagem": "/carros/antigos/34-opala-diplomata.webp"
      },
      {
        "id": "antigos-35",
        "modelo": "Opala Sedan 1972",
        "valor": 125000,
        "level": 2,
        "descricao": "Clássico nacional, robusto e muito apreciado até hoje.",
        "imagem": "/carros/antigos/35-opala-sedan-1972.webp"
      },
      {
        "id": "antigos-36",
        "modelo": "Opala Luxo 1972",
        "valor": 130000,
        "level": 2,
        "descricao": "Modelo histórico, elegante e muito valorizado por colecionadores.",
        "imagem": "/carros/antigos/36-opala-luxo-1972.webp"
      },
      {
        "id": "antigos-37",
        "modelo": "Opala SS",
        "valor": 145000,
        "level": 2,
        "descricao": "Esportivo clássico, símbolo de potência e estilo.",
        "imagem": "/carros/antigos/37-opala-ss.webp"
      },
      {
        "id": "antigos-38",
        "modelo": "Maveric GT",
        "valor": 160000,
        "level": 2,
        "descricao": "Esportivo raro e icônico, destaque no design brasileiro.",
        "imagem": "/carros/antigos/38-maveric-gt.webp"
      },
      {
        "id": "antigos-39",
        "modelo": "Opala SS 1972",
        "valor": 170000,
        "level": 2,
        "descricao": "Um dos esportivos mais lendários do Brasil, extremamente desejado.",
        "imagem": "/carros/antigos/39-opala-ss-1972.webp"
      }
    ]
  },
  {
    "slug": "basico",
    "nome": "Básico",
    "imagem": "/categorias/basico.webp",
    "carros": [
      {
        "id": "basico-01",
        "modelo": "Gol G3 1.8",
        "valor": 19000,
        "level": 0,
        "descricao": "Clássico brasileiro com visual retrô e mecânica robusta, símbolo das décadas passadas.",
        "imagem": "/carros/basico/01-gol-g3-1-8.webp"
      },
      {
        "id": "basico-02",
        "modelo": "Clio 1.6",
        "valor": 20000,
        "level": 0,
        "descricao": "Compacto ágil e econômico, ideal para cidade, com dirigibilidade leve e prática.",
        "imagem": "/carros/basico/02-clio-1-6.webp"
      },
      {
        "id": "basico-03",
        "modelo": "207",
        "valor": 22000,
        "level": 0,
        "descricao": "Hatch confortável, com bom acabamento e visual moderno para sua época.",
        "imagem": "/carros/basico/03-207.webp"
      },
      {
        "id": "basico-04",
        "modelo": "Tiida",
        "valor": 23000,
        "level": 0,
        "descricao": "Hatch confortável, com bom acabamento e visual moderno para sua época.",
        "imagem": "/carros/basico/04-tiida.webp"
      },
      {
        "id": "basico-05",
        "modelo": "Corsa 1.4 Hatch",
        "valor": 24000,
        "level": 0,
        "descricao": "Modelo versátil e confiável, muito usado no dia a dia pela economia e manutenção simples.",
        "imagem": "/carros/basico/05-corsa-1-4-hatch.webp"
      },
      {
        "id": "basico-06",
        "modelo": "Gol G4 Rally",
        "valor": 29000,
        "level": 0,
        "descricao": "Versão com visual aventureiro, mantendo robustez e bom desempenho urbano.",
        "imagem": "/carros/basico/06-gol-g4-rally.webp"
      },
      {
        "id": "basico-07",
        "modelo": "Fusion SEL 2.3",
        "valor": 30000,
        "level": 0,
        "descricao": "Sedã grande, confortável e elegante, ideal para quem busca espaço e presença.",
        "imagem": "/carros/basico/07-fusion-sel-2-3.webp"
      },
      {
        "id": "basico-08",
        "modelo": "I30",
        "valor": 30000,
        "level": 0,
        "descricao": "Hatch médio moderno, com bom nível de conforto e dirigibilidade equilibrada.",
        "imagem": "/carros/basico/08-i30.webp"
      },
      {
        "id": "basico-09",
        "modelo": "Azera 2008",
        "valor": 35000,
        "level": 0,
        "descricao": "Sedã de luxo, conhecido pelo conforto, silêncio e acabamento refinado.",
        "imagem": "/carros/basico/09-azera-2008.webp"
      },
      {
        "id": "basico-10",
        "modelo": "Variant 1600",
        "valor": 35000,
        "level": 0,
        "descricao": "Clássico familiar, espaçoso e com design retrô marcante.",
        "imagem": "/carros/basico/10-variant-1600.webp"
      },
      {
        "id": "basico-11",
        "modelo": "C4 VTR",
        "valor": 35000,
        "level": 0,
        "descricao": "Hatch esportivo, visual ousado e dirigibilidade firme.",
        "imagem": "/carros/basico/11-c4-vtr.webp"
      },
      {
        "id": "basico-12",
        "modelo": "Gol G6 1.6",
        "valor": 35000,
        "level": 0,
        "descricao": "Evolução do Gol, com design mais moderno e bom equilíbrio entre desempenho e economia.",
        "imagem": "/carros/basico/12-gol-g6-1-6.webp"
      },
      {
        "id": "basico-13",
        "modelo": "Palio 1.6 16v",
        "valor": 39000,
        "level": 0,
        "descricao": "Hatch ágil e confiável, com motor esperto e boa estabilidade.",
        "imagem": "/carros/basico/13-palio-1-6-16v.webp"
      },
      {
        "id": "basico-14",
        "modelo": "New Fiesta Sport",
        "valor": 40000,
        "level": 0,
        "descricao": "Compacto esportivo, com visual marcante e boa resposta ao volante.",
        "imagem": "/carros/basico/14-new-fiesta-sport.webp"
      },
      {
        "id": "basico-15",
        "modelo": "Civic EXS",
        "valor": 45000,
        "level": 0,
        "descricao": "Sedã confiável, confortável e com excelente reputação de durabilidade.",
        "imagem": "/carros/basico/15-civic-exs.webp"
      },
      {
        "id": "basico-16",
        "modelo": "Kwid",
        "valor": 49000,
        "level": 0,
        "descricao": "Compacto urbano, econômico e fácil de dirigir, ideal para iniciantes.",
        "imagem": "/carros/basico/16-kwid.webp"
      },
      {
        "id": "basico-17",
        "modelo": "Veloster 1.6",
        "valor": 55000,
        "level": 1,
        "descricao": "Hatch esportivo com design diferenciado e proposta moderna.",
        "imagem": "/carros/basico/17-veloster-1-6.webp"
      },
      {
        "id": "basico-18",
        "modelo": "ka Dragon",
        "valor": 58000,
        "level": 1,
        "descricao": "Hatch compacto com visual esportivo, focado em agilidade e estilo.",
        "imagem": "/carros/basico/18-ka-dragon.webp"
      }
    ]
  },
  {
    "slug": "importados",
    "nome": "Importados",
    "imagem": "/categorias/importados.webp",
    "carros": [
      {
        "id": "importados-01",
        "modelo": "328i Sedan",
        "valor": 100000,
        "level": 2,
        "descricao": "Sedã esportivo, equilíbrio perfeito entre conforto e desempenho.",
        "imagem": "/carros/importados/01-328i-sedan.webp"
      },
      {
        "id": "importados-02",
        "modelo": "Civic VTI",
        "valor": 110000,
        "level": 2,
        "descricao": "Ícone esportivo, leve, confiável e com pegada racing.",
        "imagem": "/carros/importados/02-civic-vti.webp"
      },
      {
        "id": "importados-03",
        "modelo": "Civic Type R EK9",
        "valor": 115000,
        "level": 2,
        "descricao": "Hatch lendário, focado em performance e alta rotação.",
        "imagem": "/carros/importados/03-civic-type-r-ek9.webp"
      },
      {
        "id": "importados-04",
        "modelo": "328i Coupê",
        "valor": 120000,
        "level": 2,
        "descricao": "Visual esportivo, tração traseira e condução envolvente.",
        "imagem": "/carros/importados/04-328i-coupe.webp"
      },
      {
        "id": "importados-05",
        "modelo": "500e V8",
        "valor": 120000,
        "level": 2,
        "descricao": "Projeto extremo, compacto com proposta totalmente fora do padrão.",
        "imagem": "/carros/importados/05-500e-v8.webp"
      },
      {
        "id": "importados-06",
        "modelo": "Ibiza 6L Cupra",
        "valor": 120000,
        "level": 2,
        "descricao": "Hatch esportivo europeu, leve, rápido e agressivo.",
        "imagem": "/carros/importados/06-ibiza-6l-cupra.webp"
      },
      {
        "id": "importados-07",
        "modelo": "Leon",
        "valor": 130000,
        "level": 2,
        "descricao": "Hatch médio com desempenho equilibrado e visual moderno.",
        "imagem": "/carros/importados/07-leon.webp"
      },
      {
        "id": "importados-08",
        "modelo": "Lancer Rally",
        "valor": 150000,
        "level": 2,
        "descricao": "Sedã esportivo com DNA de competição e tração integral.",
        "imagem": "/carros/importados/08-lancer-rally.webp"
      },
      {
        "id": "importados-09",
        "modelo": "Ibiza FR 2021",
        "valor": 150000,
        "level": 2,
        "descricao": "Hatch moderno, esportivo e bem equipado.",
        "imagem": "/carros/importados/09-ibiza-fr-2021.webp"
      },
      {
        "id": "importados-10",
        "modelo": "Corolla Trueno AE86",
        "valor": 150000,
        "level": 2,
        "descricao": "Lenda do drift, leve, tração traseira e puro carisma.",
        "imagem": "/carros/importados/10-corolla-trueno-ae86.webp"
      },
      {
        "id": "importados-11",
        "modelo": "Eclipse GSX",
        "valor": 160000,
        "level": 2,
        "descricao": "Esportivo AWD clássico, forte presença nos anos 90.",
        "imagem": "/carros/importados/11-eclipse-gsx.webp"
      },
      {
        "id": "importados-12",
        "modelo": "Lancer EVO VIII",
        "valor": 225000,
        "level": 3,
        "descricao": "Ícone japonês, tração integral e performance extrema.",
        "imagem": "/carros/importados/12-lancer-evo-viii.webp"
      },
      {
        "id": "importados-13",
        "modelo": "Lancer EVO X",
        "valor": 230000,
        "level": 3,
        "descricao": "Evolução moderna, agressiva e pronta para pista.",
        "imagem": "/carros/importados/13-lancer-evo-x.webp"
      },
      {
        "id": "importados-14",
        "modelo": "Impreza WRX STI 2006",
        "valor": 230000,
        "level": 3,
        "descricao": "Rally car de rua, potente e extremamente estável.",
        "imagem": "/carros/importados/14-impreza-wrx-sti-2006.webp"
      },
      {
        "id": "importados-15",
        "modelo": "350z",
        "valor": 270000,
        "level": 3,
        "descricao": "Esportivo V6, tração traseira e design musculoso.",
        "imagem": "/carros/importados/15-350z.webp"
      },
      {
        "id": "importados-16",
        "modelo": "BRZ",
        "valor": 280000,
        "level": 3,
        "descricao": "Leve, equilibrado e focado na diversão ao dirigir.",
        "imagem": "/carros/importados/16-brz.webp"
      },
      {
        "id": "importados-17",
        "modelo": "M3 E39",
        "valor": 300000,
        "level": 4,
        "descricao": "Sedã esportivo raro, potência e elegância clássica.",
        "imagem": "/carros/importados/17-m3-e39.webp"
      },
      {
        "id": "importados-18",
        "modelo": "RX7",
        "valor": 300000,
        "level": 4,
        "descricao": "Ícone rotativo, leve e extremamente esportivo.",
        "imagem": "/carros/importados/18-rx7.webp"
      },
      {
        "id": "importados-19",
        "modelo": "Evoque",
        "valor": 320000,
        "level": 4,
        "descricao": "SUV premium, luxo e desempenho urbano.",
        "imagem": "/carros/importados/19-evoque.webp"
      },
      {
        "id": "importados-20",
        "modelo": "370z",
        "valor": 320000,
        "level": 4,
        "descricao": "Esportivo moderno, potente e agressivo.",
        "imagem": "/carros/importados/20-370z.webp"
      },
      {
        "id": "importados-21",
        "modelo": "M3 E46",
        "valor": 340000,
        "level": 4,
        "descricao": "Esportivo moderno, potente e agressivo.",
        "imagem": "/carros/importados/21-m3-e46.webp"
      },
      {
        "id": "importados-22",
        "modelo": "180sx",
        "valor": 340000,
        "level": 4,
        "descricao": "Esportivo moderno, potente e agressivo.",
        "imagem": "/carros/importados/22-180sx.webp"
      },
      {
        "id": "importados-23",
        "modelo": "Impreza WRX STI 2019",
        "valor": 360000,
        "level": 4,
        "descricao": "Evolução moderna do rally, tecnologia e força.",
        "imagem": "/carros/importados/23-impreza-wrx-sti-2019.webp"
      },
      {
        "id": "importados-24",
        "modelo": "S2000",
        "valor": 380000,
        "level": 4,
        "descricao": "Roadster lendário, alta rotação e dirigibilidade pura.",
        "imagem": "/carros/importados/24-s2000.webp"
      },
      {
        "id": "importados-25",
        "modelo": "Charger 1969",
        "valor": 420000,
        "level": 4,
        "descricao": "Muscle car clássico, visual brutal e presença imponente.",
        "imagem": "/carros/importados/25-charger-1969.webp"
      },
      {
        "id": "importados-26",
        "modelo": "M5 E34",
        "valor": 420000,
        "level": 4,
        "descricao": "Sedã V8 clássico, luxo com alma esportiva.",
        "imagem": "/carros/importados/26-m5-e34.webp"
      },
      {
        "id": "importados-27",
        "modelo": "DMC",
        "valor": 520000,
        "level": 5,
        "descricao": "Ícone futurista, portas asa-de-gaivota e história lendária.",
        "imagem": "/carros/importados/27-dmc.webp"
      },
      {
        "id": "importados-28",
        "modelo": "Skyline R33",
        "valor": 1300000,
        "level": 6,
        "descricao": "JDM lendário, tração integral e potência refinada.",
        "imagem": "/carros/importados/28-skyline-r33.webp"
      },
      {
        "id": "importados-29",
        "modelo": "Skyline R34",
        "valor": 1500000,
        "level": 7,
        "descricao": "O ápice dos JDMs, tecnologia, performance e status lendário.",
        "imagem": "/carros/importados/29-skyline-r34.webp"
      }
    ]
  },
  {
    "slug": "intermediarios",
    "nome": "Intermediários",
    "imagem": "/categorias/intermediarios.webp",
    "carros": [
      {
        "id": "intermediarios-01",
        "modelo": "Up TSI",
        "valor": 50000,
        "level": 1,
        "descricao": "Compacto leve, turbo esperto e surpreendentemente rápido.",
        "imagem": "/carros/intermediarios/01-up-tsi.webp"
      },
      {
        "id": "intermediarios-02",
        "modelo": "Onix Turbo",
        "valor": 60000,
        "level": 1,
        "descricao": "Hatch moderno, econômico e ágil para o dia a dia urbano.",
        "imagem": "/carros/intermediarios/02-onix-turbo.webp"
      },
      {
        "id": "intermediarios-03",
        "modelo": "Focus",
        "valor": 60000,
        "level": 1,
        "descricao": "Conforto, estabilidade e ótima dirigibilidade em um hatch completo.",
        "imagem": "/carros/intermediarios/03-focus.webp"
      },
      {
        "id": "intermediarios-04",
        "modelo": "Fluence GT",
        "valor": 60000,
        "level": 1,
        "descricao": "Sedã turbo com visual esportivo e ótimo conforto.",
        "imagem": "/carros/intermediarios/04-fluence-gt.webp"
      },
      {
        "id": "intermediarios-05",
        "modelo": "208 GT 1.6",
        "valor": 65000,
        "level": 1,
        "descricao": "Hatch esportivo, leve e divertido de dirigir.",
        "imagem": "/carros/intermediarios/05-208-gt-1-6.webp"
      },
      {
        "id": "intermediarios-06",
        "modelo": "HB20 Turbo",
        "valor": 65000,
        "level": 1,
        "descricao": "Compacto moderno com bom desempenho e eficiência.",
        "imagem": "/carros/intermediarios/06-hb20-turbo.webp"
      },
      {
        "id": "intermediarios-07",
        "modelo": "DS-3",
        "valor": 69900,
        "level": 2,
        "descricao": "Hatch premium com design marcante e pegada esportiva.",
        "imagem": "/carros/intermediarios/07-ds-3.webp"
      },
      {
        "id": "intermediarios-08",
        "modelo": "Sandero RS",
        "valor": 70000,
        "level": 1,
        "descricao": "Esportivo raiz, focado em desempenho e emoção.",
        "imagem": "/carros/intermediarios/08-sandero-rs.webp"
      },
      {
        "id": "intermediarios-09",
        "modelo": "Lancer GT",
        "valor": 70000,
        "level": 1,
        "descricao": "Sedã com visual esportivo e bom nível de conforto.",
        "imagem": "/carros/intermediarios/09-lancer-gt.webp"
      },
      {
        "id": "intermediarios-10",
        "modelo": "C30 T5",
        "valor": 80000,
        "level": 1,
        "descricao": "Hatch potente, exclusivo e com forte desempenho.",
        "imagem": "/carros/intermediarios/10-c30-t5.webp"
      },
      {
        "id": "intermediarios-11",
        "modelo": "Polo TSI",
        "valor": 80000,
        "level": 1,
        "descricao": "Equilíbrio entre desempenho, tecnologia e conforto.",
        "imagem": "/carros/intermediarios/11-polo-tsi.webp"
      },
      {
        "id": "intermediarios-12",
        "modelo": "Golf TSI",
        "valor": 80000,
        "level": 1,
        "descricao": "Hatch refinado com ótima performance e dirigibilidade.",
        "imagem": "/carros/intermediarios/12-golf-tsi.webp"
      },
      {
        "id": "intermediarios-13",
        "modelo": "120I",
        "valor": 90000,
        "level": 1,
        "descricao": "Hatch premium com condução esportiva.",
        "imagem": "/carros/intermediarios/13-120i.webp"
      },
      {
        "id": "intermediarios-14",
        "modelo": "Nivus",
        "valor": 90000,
        "level": 1,
        "descricao": "SUV compacto moderno e eficiente.",
        "imagem": "/carros/intermediarios/14-nivus.webp"
      },
      {
        "id": "intermediarios-15",
        "modelo": "Cruze Turbo",
        "valor": 90000,
        "level": 1,
        "descricao": "Sedã confortável com bom desempenho turbo.",
        "imagem": "/carros/intermediarios/15-cruze-turbo.webp"
      },
      {
        "id": "intermediarios-16",
        "modelo": "Civic SI",
        "valor": 100000,
        "level": 2,
        "descricao": "Esportivo confiável, alto giro e ótima performance.",
        "imagem": "/carros/intermediarios/16-civic-si.webp"
      },
      {
        "id": "intermediarios-17",
        "modelo": "500 Abarth",
        "valor": 110000,
        "level": 2,
        "descricao": "Esportivo Compacto.",
        "imagem": "/carros/intermediarios/17-500-abarth.webp"
      },
      {
        "id": "intermediarios-18",
        "modelo": "Civic 1.5 Turbo",
        "valor": 120000,
        "level": 2,
        "descricao": "Equilíbrio perfeito entre conforto, tecnologia e potência.",
        "imagem": "/carros/intermediarios/18-civic-1-5-turbo.webp"
      },
      {
        "id": "intermediarios-19",
        "modelo": "Corolla Sedan",
        "valor": 125000,
        "level": 2,
        "descricao": "Confiabilidade, conforto e durabilidade reconhecida.",
        "imagem": "/carros/intermediarios/19-corolla-sedan.webp"
      },
      {
        "id": "intermediarios-20",
        "modelo": "Corolla GR",
        "valor": 125000,
        "level": 2,
        "descricao": "Versão esportiva com DNA de competição.",
        "imagem": "/carros/intermediarios/20-corolla-gr.webp"
      },
      {
        "id": "intermediarios-21",
        "modelo": "Fusca TSI",
        "valor": 140000,
        "level": 2,
        "descricao": "Clássico reinventado com motor turbo e muito estilo.",
        "imagem": "/carros/intermediarios/21-fusca-tsi.webp"
      },
      {
        "id": "intermediarios-22",
        "modelo": "Polo GTS",
        "valor": 150000,
        "level": 2,
        "descricao": "Hatch esportivo moderno e bem equipado.",
        "imagem": "/carros/intermediarios/22-polo-gts.webp"
      },
      {
        "id": "intermediarios-23",
        "modelo": "Civic SI 2.4 2014",
        "valor": 150000,
        "level": 2,
        "descricao": "Esportivo forte, confiável e divertido de dirigir.",
        "imagem": "/carros/intermediarios/23-civic-si-2-4-2014.webp"
      },
      {
        "id": "intermediarios-24",
        "modelo": "Troller T4",
        "valor": 180000,
        "level": 2,
        "descricao": "Off-road raiz, robusto e pronto para qualquer terreno.",
        "imagem": "/carros/intermediarios/24-troller-t4.webp"
      },
      {
        "id": "intermediarios-25",
        "modelo": "320i",
        "valor": 190000,
        "level": 2,
        "descricao": "Sedã premium com conforto e desempenho equilibrados.",
        "imagem": "/carros/intermediarios/25-320i.webp"
      },
      {
        "id": "intermediarios-26",
        "modelo": "Golf GTI MK 7.5",
        "valor": 190000,
        "level": 2,
        "descricao": "Hatch esportivo refinado e extremamente rápido.",
        "imagem": "/carros/intermediarios/26-golf-gti-mk-7-5.webp"
      },
      {
        "id": "intermediarios-27",
        "modelo": "Passat",
        "valor": 200000,
        "level": 3,
        "descricao": "Sedã grande, confortável e potente.",
        "imagem": "/carros/intermediarios/27-passat.webp"
      },
      {
        "id": "intermediarios-28",
        "modelo": "Jetta GLI",
        "valor": 220000,
        "level": 3,
        "descricao": "Sedã esportivo com visual agressivo e alta performance.",
        "imagem": "/carros/intermediarios/28-jetta-gli.webp"
      },
      {
        "id": "intermediarios-29",
        "modelo": "A3 Sportback",
        "valor": 250000,
        "level": 3,
        "descricao": "Hatch premium moderno com excelente dirigibilidade.",
        "imagem": "/carros/intermediarios/29-a3-sportback.webp"
      },
      {
        "id": "intermediarios-30",
        "modelo": "A3 Sedan",
        "valor": 280000,
        "level": 3,
        "descricao": "Elegância, tecnologia e desempenho em um sedã premium.",
        "imagem": "/carros/intermediarios/30-a3-sedan.webp"
      },
      {
        "id": "intermediarios-31",
        "modelo": "TT-S",
        "valor": 420000,
        "level": 4,
        "descricao": "Esportivo compacto com tração integral e visual marcante.",
        "imagem": "/carros/intermediarios/31-tt-s.webp"
      }
    ]
  },
  {
    "slug": "motos",
    "nome": "Motos",
    "imagem": "/categorias/motos.webp",
    "carros": [
      {
        "id": "motos-01",
        "modelo": "CRF 450RX",
        "valor": 80000,
        "level": 1,
        "descricao": "Moto off-road de alto desempenho, ideal para trilhas e competições, com força e excelente controle em terrenos difíceis.",
        "imagem": "/carros/motos/01-crf-450rx.webp"
      },
      {
        "id": "motos-02",
        "modelo": "Hornet 2000",
        "valor": 110000,
        "level": 2,
        "descricao": "Clássica e potente, oferece motor forte e pilotagem esportiva, perfeita para cidade e estrada.",
        "imagem": "/carros/motos/02-hornet-2000.webp"
      },
      {
        "id": "motos-03",
        "modelo": "Hornet 2014",
        "valor": 135000,
        "level": 2,
        "descricao": "Versão moderna da Hornet, com design atualizado, boa ciclística e equilíbrio entre conforto e esportividade.",
        "imagem": "/carros/motos/03-hornet-2014.webp"
      },
      {
        "id": "motos-04",
        "modelo": "Ninja ZX-6R",
        "valor": 177000,
        "level": 2,
        "descricao": "Superesportiva focada em velocidade e precisão, com visual agressivo e desempenho digno de pista.",
        "imagem": "/carros/motos/04-ninja-zx-6r.webp"
      }
    ]
  },
  {
    "slug": "muscle",
    "nome": "Muscle",
    "imagem": "/categorias/muscle.webp",
    "carros": [
      {
        "id": "muscle-01",
        "modelo": "Camaro ZL1",
        "valor": 600000,
        "level": 5,
        "descricao": "Muscle car moderno, potência extrema e presença imponente.",
        "imagem": "/carros/muscle/01-camaro-zl1.webp"
      },
      {
        "id": "muscle-02",
        "modelo": "Hellcat",
        "valor": 800000,
        "level": 5,
        "descricao": "Brutalidade pura, motor supercharged e desempenho insano.",
        "imagem": "/carros/muscle/02-hellcat.webp"
      },
      {
        "id": "muscle-03",
        "modelo": "Shelby Cobra",
        "valor": 2500000,
        "level": 12,
        "descricao": "Clássico lendário, leve, agressivo e feito para performance.",
        "imagem": "/carros/muscle/03-shelby-cobra.webp"
      }
    ]
  },
  {
    "slug": "peruas",
    "nome": "Peruas",
    "imagem": "/categorias/peruas.webp",
    "carros": [
      {
        "id": "peruas-01",
        "modelo": "Elba",
        "valor": 22000,
        "level": 0,
        "descricao": "Familiar clássica, simples e funcional.",
        "imagem": "/carros/peruas/01-elba.webp"
      },
      {
        "id": "peruas-02",
        "modelo": "Marajó coruja",
        "valor": 27000,
        "level": 0,
        "descricao": "Wagon clássica com visual marcante e estilo antigo.",
        "imagem": "/carros/peruas/02-marajo-coruja.webp"
      },
      {
        "id": "peruas-03",
        "modelo": "Parati GLS 1990",
        "valor": 30000,
        "level": 0,
        "descricao": "Conforto e espaço em uma perua versátil.",
        "imagem": "/carros/peruas/03-parati-gls-1990.webp"
      },
      {
        "id": "peruas-04",
        "modelo": "Marajó SE",
        "valor": 30000,
        "level": 0,
        "descricao": "Clássica brasileira, prática e resistente.",
        "imagem": "/carros/peruas/04-marajo-se.webp"
      },
      {
        "id": "peruas-05",
        "modelo": "Parati Surf",
        "valor": 34000,
        "level": 0,
        "descricao": "Estilo jovem, espaço e versatilidade.",
        "imagem": "/carros/peruas/05-parati-surf.webp"
      },
      {
        "id": "peruas-06",
        "modelo": "Santana Quantum",
        "valor": 35000,
        "level": 0,
        "descricao": "Perua grande, confortável e robusta.",
        "imagem": "/carros/peruas/06-santana-quantum.webp"
      },
      {
        "id": "peruas-07",
        "modelo": "Elba Turbo",
        "valor": 52000,
        "level": 1,
        "descricao": "Clássica preparada, desempenho acima do esperado.",
        "imagem": "/carros/peruas/07-elba-turbo.webp"
      },
      {
        "id": "peruas-08",
        "modelo": "Jetta Variant",
        "valor": 55000,
        "level": 1,
        "descricao": "Clássica preparada, desempenho acima do esperado.",
        "imagem": "/carros/peruas/08-jetta-variant.webp"
      },
      {
        "id": "peruas-09",
        "modelo": "Omega Suprema",
        "valor": 55000,
        "level": 1,
        "descricao": "Luxo, espaço e motor forte.",
        "imagem": "/carros/peruas/09-omega-suprema.webp"
      },
      {
        "id": "peruas-10",
        "modelo": "Passat variant 20v",
        "valor": 55000,
        "level": 1,
        "descricao": "Performance turbo com espaço e sofisticação.",
        "imagem": "/carros/peruas/10-passat-variant-20v.webp"
      },
      {
        "id": "peruas-11",
        "modelo": "Marea Weekend Turbo",
        "valor": 70000,
        "level": 1,
        "descricao": "Perua esportiva, rápida e intensa.",
        "imagem": "/carros/peruas/11-marea-weekend-turbo.webp"
      },
      {
        "id": "peruas-12",
        "modelo": "Caravan SS",
        "valor": 90000,
        "level": 1,
        "descricao": "Clássica esportiva, motor forte e presença marcante.",
        "imagem": "/carros/peruas/12-caravan-ss.webp"
      },
      {
        "id": "peruas-13",
        "modelo": "Caravan Comodoro",
        "valor": 115000,
        "level": 2,
        "descricao": "Elegância clássica com conforto e robustez.",
        "imagem": "/carros/peruas/13-caravan-comodoro.webp"
      },
      {
        "id": "peruas-14",
        "modelo": "Karavan K24 ZF8",
        "valor": 200000,
        "level": 3,
        "descricao": "Um ícone brasileiro reinventado. A Karavan K representa a força da cultura automotiva nacional, unindo a tradição das peruas clássicas com a ousadia da engenharia moderna. Mais que um carro, um símbolo de paixão, criatividade e identidade do Brasil.",
        "imagem": "/carros/peruas/14-karavan-k24-zf8.webp"
      }
    ]
  },
  {
    "slug": "picapes-grandes",
    "nome": "Picapes Grandes",
    "imagem": "/categorias/picapes-grandes.webp",
    "carros": [
      {
        "id": "picapes-grandes-01",
        "modelo": "Amarok Cabine Simples",
        "valor": 100000,
        "level": 3,
        "descricao": "Picape forte, robusta e pronta para o trabalho pesado.",
        "imagem": "/carros/picapes-grandes/01-amarok-cabine-simples.webp"
      },
      {
        "id": "picapes-grandes-02",
        "modelo": "F1000 Alcool",
        "valor": 110000,
        "level": 3,
        "descricao": "Clássica nacional, resistente e feita para durar.",
        "imagem": "/carros/picapes-grandes/02-f1000-alcool.webp"
      },
      {
        "id": "picapes-grandes-03",
        "modelo": "C10",
        "valor": 130000,
        "level": 3,
        "descricao": "Picape clássica americana, estilo e força bruta.",
        "imagem": "/carros/picapes-grandes/03-c10.webp"
      },
      {
        "id": "picapes-grandes-04",
        "modelo": "D-20",
        "valor": 140000,
        "level": 3,
        "descricao": "Ícone do trabalho pesado no Brasil.",
        "imagem": "/carros/picapes-grandes/04-d-20.webp"
      },
      {
        "id": "picapes-grandes-05",
        "modelo": "Silverado",
        "valor": 140000,
        "level": 3,
        "descricao": "Potência, conforto e presença imponente.",
        "imagem": "/carros/picapes-grandes/05-silverado.webp"
      },
      {
        "id": "picapes-grandes-06",
        "modelo": "F-250",
        "valor": 170000,
        "level": 3,
        "descricao": "Força extrema, robustez e grande capacidade de carga.",
        "imagem": "/carros/picapes-grandes/06-f-250.webp"
      },
      {
        "id": "picapes-grandes-07",
        "modelo": "F-350",
        "valor": 220000,
        "level": 4,
        "descricao": "Picape pesada, feita para serviços extremos.",
        "imagem": "/carros/picapes-grandes/07-f-350.webp"
      },
      {
        "id": "picapes-grandes-08",
        "modelo": "3500",
        "valor": 500000,
        "level": 6,
        "descricao": "Monstro do torque, capacidade absurda e respeito na estrada.",
        "imagem": "/carros/picapes-grandes/08-3500.webp"
      },
      {
        "id": "picapes-grandes-09",
        "modelo": "F450",
        "valor": 850000,
        "level": 6,
        "descricao": "Luxo extremo aliado à força máxima.",
        "imagem": "/carros/picapes-grandes/09-f450.webp"
      }
    ]
  },
  {
    "slug": "picapes-intermediarias",
    "nome": "Picapes Intermediárias",
    "imagem": "/categorias/picapes-intermediarias.webp",
    "carros": [
      {
        "id": "picapes-intermediarias-01",
        "modelo": "S10 Colina",
        "valor": 105000,
        "level": 3,
        "descricao": "Picape confiável, robusta e pronta pro trabalho diário.",
        "imagem": "/carros/picapes-intermediarias/01-s10-colina.webp"
      },
      {
        "id": "picapes-intermediarias-02",
        "modelo": "Toro 2.2 Diesel",
        "valor": 170000,
        "level": 3,
        "descricao": "Conforto de SUV com força de picape.",
        "imagem": "/carros/picapes-intermediarias/02-toro-2-2-diesel.webp"
      },
      {
        "id": "picapes-intermediarias-03",
        "modelo": "Maverick Pickup",
        "valor": 200000,
        "level": 4,
        "descricao": "Clássica americana, estilo retrô e atitude.",
        "imagem": "/carros/picapes-intermediarias/03-maverick-pickup.webp"
      }
    ]
  },
  {
    "slug": "picapes-medias",
    "nome": "Picapes Médias",
    "imagem": "/categorias/picapes-medias.webp",
    "carros": [
      {
        "id": "picapes-medias-01",
        "modelo": "Hilux 2012",
        "valor": 100000,
        "level": 3,
        "descricao": "Durabilidade lendária e força comprovada.",
        "imagem": "/carros/picapes-medias/01-hilux-2012.webp"
      },
      {
        "id": "picapes-medias-02",
        "modelo": "Frontier",
        "valor": 150000,
        "level": 3,
        "descricao": "Robustez, conforto e excelente desempenho off-road.",
        "imagem": "/carros/picapes-medias/02-frontier.webp"
      },
      {
        "id": "picapes-medias-03",
        "modelo": "Amarok V6",
        "valor": 200000,
        "level": 4,
        "descricao": "Potência bruta, luxo e performance elevada.",
        "imagem": "/carros/picapes-medias/03-amarok-v6.webp"
      },
      {
        "id": "picapes-medias-04",
        "modelo": "S10 2.8 Diesel",
        "valor": 205000,
        "level": 4,
        "descricao": "Torque forte, resistência e versatilidade.",
        "imagem": "/carros/picapes-medias/04-s10-2-8-diesel.webp"
      },
      {
        "id": "picapes-medias-05",
        "modelo": "L200 Triton",
        "valor": 240000,
        "level": 4,
        "descricao": "Picape valente, pronta pra qualquer terreno.",
        "imagem": "/carros/picapes-medias/05-l200-triton.webp"
      },
      {
        "id": "picapes-medias-06",
        "modelo": "Hilux 2024",
        "valor": 320000,
        "level": 5,
        "descricao": "Evolução moderna, força e tecnologia.",
        "imagem": "/carros/picapes-medias/06-hilux-2024.webp"
      },
      {
        "id": "picapes-medias-07",
        "modelo": "1500",
        "valor": 400000,
        "level": 5,
        "descricao": "Conforto premium com potência absurda.",
        "imagem": "/carros/picapes-medias/07-1500.webp"
      },
      {
        "id": "picapes-medias-08",
        "modelo": "F150 Raptor",
        "valor": 480000,
        "level": 5,
        "descricao": "Off-road extremo, desempenho brutal e presença dominante.",
        "imagem": "/carros/picapes-medias/08-f150-raptor.webp"
      }
    ]
  },
  {
    "slug": "picapes-pequenas",
    "nome": "Picapes Pequenas",
    "imagem": "/categorias/picapes-pequenas.webp",
    "carros": [
      {
        "id": "picapes-pequenas-01",
        "modelo": "Chevy 500",
        "valor": 28000,
        "level": 1,
        "descricao": "Picape compacta, simples e funcional.",
        "imagem": "/carros/picapes-pequenas/01-chevy-500.webp"
      },
      {
        "id": "picapes-pequenas-02",
        "modelo": "Saveiro CL",
        "valor": 30000,
        "level": 1,
        "descricao": "Clássica e confiável para o dia a dia.",
        "imagem": "/carros/picapes-pequenas/02-saveiro-cl.webp"
      },
      {
        "id": "picapes-pequenas-03",
        "modelo": "Saveiro G4 Surf",
        "valor": 34000,
        "level": 1,
        "descricao": "Compacta Otimo para o trabalho.",
        "imagem": "/carros/picapes-pequenas/03-saveiro-g4-surf.webp"
      },
      {
        "id": "picapes-pequenas-04",
        "modelo": "Saveiro G3 1.8",
        "valor": 39000,
        "level": 1,
        "descricao": "Compacta, forte e com pegada esportiva.",
        "imagem": "/carros/picapes-pequenas/04-saveiro-g3-1-8.webp"
      },
      {
        "id": "picapes-pequenas-05",
        "modelo": "Montana 2017",
        "valor": 52000,
        "level": 2,
        "descricao": "Moderno, confortável e versátil.",
        "imagem": "/carros/picapes-pequenas/05-montana-2017.webp"
      },
      {
        "id": "picapes-pequenas-06",
        "modelo": "Saveiro Summer",
        "valor": 70000,
        "level": 2,
        "descricao": "Estilo descontraído com espírito urbano.",
        "imagem": "/carros/picapes-pequenas/06-saveiro-summer.webp"
      },
      {
        "id": "picapes-pequenas-07",
        "modelo": "Saveiro Sunset",
        "valor": 80000,
        "level": 2,
        "descricao": "Versão especial, visual marcante e exclusiva.",
        "imagem": "/carros/picapes-pequenas/07-saveiro-sunset.webp"
      },
      {
        "id": "picapes-pequenas-08",
        "modelo": "Saveiro 2025",
        "valor": 99000,
        "level": 2,
        "descricao": "Nova geração, tecnologia e visual moderno.",
        "imagem": "/carros/picapes-pequenas/08-saveiro-2025.webp"
      }
    ]
  },
  {
    "slug": "premium",
    "nome": "Premium",
    "imagem": "/categorias/premium.webp",
    "carros": [
      {
        "id": "premium-01",
        "modelo": "240i",
        "valor": 265000,
        "level": 3,
        "descricao": "Esportivo equilibrado, rápido e refinado.",
        "imagem": "/carros/premium/01-240i.webp"
      },
      {
        "id": "premium-02",
        "modelo": "S60",
        "valor": 270000,
        "level": 3,
        "descricao": "Sedã elegante com desempenho e segurança.",
        "imagem": "/carros/premium/02-s60.webp"
      },
      {
        "id": "premium-03",
        "modelo": "A45 AMG",
        "valor": 320000,
        "level": 4,
        "descricao": "Hatch extremo, potência absurda e tração integral.",
        "imagem": "/carros/premium/03-a45-amg.webp"
      },
      {
        "id": "premium-04",
        "modelo": "Civic 2025",
        "valor": 330000,
        "level": 4,
        "descricao": "Um japones com uma potência absurda.",
        "imagem": "/carros/premium/04-civic-2025.webp"
      },
      {
        "id": "premium-05",
        "modelo": "Golf MK8",
        "valor": 430000,
        "level": 4,
        "descricao": "Evolução moderna, tecnologia e esportividade.",
        "imagem": "/carros/premium/05-golf-mk8.webp"
      },
      {
        "id": "premium-06",
        "modelo": "CLS 63S AMG",
        "valor": 450000,
        "level": 4,
        "descricao": "Luxo agressivo com desempenho brutal.",
        "imagem": "/carros/premium/06-cls-63s-amg.webp"
      },
      {
        "id": "premium-07",
        "modelo": "TT-RS",
        "valor": 540000,
        "level": 5,
        "descricao": "Compacto extremo, som marcante e aceleração brutal.",
        "imagem": "/carros/premium/07-tt-rs.webp"
      },
      {
        "id": "premium-08",
        "modelo": "M2 Competition",
        "valor": 550000,
        "level": 5,
        "descricao": "Esportivo puro, tração traseira e agressividade.",
        "imagem": "/carros/premium/08-m2-competition.webp"
      },
      {
        "id": "premium-09",
        "modelo": "M2 2023",
        "valor": 560000,
        "level": 5,
        "descricao": "Nova geração, força e visual musculoso.",
        "imagem": "/carros/premium/09-m2-2023.webp"
      },
      {
        "id": "premium-10",
        "modelo": "RS-3 SportBack",
        "valor": 650000,
        "level": 5,
        "descricao": "Hatch insano, tração integral e motor lendário.",
        "imagem": "/carros/premium/10-rs-3-sportback.webp"
      },
      {
        "id": "premium-11",
        "modelo": "M5 F90",
        "valor": 700000,
        "level": 5,
        "descricao": "Sedã executivo com alma de superesportivo.",
        "imagem": "/carros/premium/11-m5-f90.webp"
      },
      {
        "id": "premium-12",
        "modelo": "RS-3 Sedan",
        "valor": 700000,
        "level": 5,
        "descricao": "Performance extrema com elegância.",
        "imagem": "/carros/premium/12-rs-3-sedan.webp"
      },
      {
        "id": "premium-13",
        "modelo": "RS5 Competition",
        "valor": 900000,
        "level": 5,
        "descricao": "Esportivo refinado, potência e precisão.",
        "imagem": "/carros/premium/13-rs5-competition.webp"
      },
      {
        "id": "premium-14",
        "modelo": "Polestar One",
        "valor": 900000,
        "level": 5,
        "descricao": "Tecnologia avançada, design exclusivo e desempenho premium.",
        "imagem": "/carros/premium/14-polestar-one.webp"
      },
      {
        "id": "premium-15",
        "modelo": "M3 G80",
        "valor": 900000,
        "level": 5,
        "descricao": "Ícone moderno, agressivo e feito para pista.",
        "imagem": "/carros/premium/15-m3-g80.webp"
      },
      {
        "id": "premium-16",
        "modelo": "Supra A90",
        "valor": 1000000,
        "level": 6,
        "descricao": "Lenda japonesa moderna, potência e emoção.",
        "imagem": "/carros/premium/16-supra-a90.webp"
      },
      {
        "id": "premium-17",
        "modelo": "Gran Turismo",
        "valor": 1050000,
        "level": 6,
        "descricao": "Elegância italiana com som e performance.",
        "imagem": "/carros/premium/17-gran-turismo.webp"
      },
      {
        "id": "premium-18",
        "modelo": "RS7",
        "valor": 1100000,
        "level": 6,
        "descricao": "Luxo, brutalidade e presença imponente.",
        "imagem": "/carros/premium/18-rs7.webp"
      },
      {
        "id": "premium-19",
        "modelo": "Nissan GTR Nismo",
        "valor": 3000000,
        "level": 9,
        "descricao": "Superesportivo japonês, tecnologia extrema e respeito máximo.",
        "imagem": "/carros/premium/19-nissan-gtr-nismo.webp"
      },
      {
        "id": "premium-20",
        "modelo": "Ghost",
        "valor": 6000000,
        "level": 11,
        "descricao": "Luxo absoluto, silêncio e exclusividade.",
        "imagem": "/carros/premium/20-ghost.webp"
      }
    ]
  },
  {
    "slug": "suv",
    "nome": "SUV",
    "imagem": "/categorias/suv.webp",
    "carros": [
      {
        "id": "suv-01",
        "modelo": "Equinox",
        "valor": 110000,
        "level": 2,
        "descricao": "Conforto, espaço e versatilidade.",
        "imagem": "/carros/suv/01-equinox.webp"
      },
      {
        "id": "suv-02",
        "modelo": "Fastback",
        "valor": 120000,
        "level": 2,
        "descricao": "Design esportivo com praticidade urbana.",
        "imagem": "/carros/suv/02-fastback.webp"
      },
      {
        "id": "suv-03",
        "modelo": "Corolla Cross",
        "valor": 150000,
        "level": 2,
        "descricao": "Confiável, confortável e eficiente.",
        "imagem": "/carros/suv/03-corolla-cross.webp"
      },
      {
        "id": "suv-04",
        "modelo": "Trail-blazer",
        "valor": 160000,
        "level": 2,
        "descricao": "SUV robusto com capacidade off-road.",
        "imagem": "/carros/suv/04-trail-blazer.webp"
      },
      {
        "id": "suv-05",
        "modelo": "HR-V Turbo",
        "valor": 200000,
        "level": 2,
        "descricao": "Compacto moderno, eficiente e confortável.",
        "imagem": "/carros/suv/05-hr-v-turbo.webp"
      },
      {
        "id": "suv-06",
        "modelo": "Bronco",
        "valor": 260000,
        "level": 3,
        "descricao": "Off-road raiz com visual clássico.",
        "imagem": "/carros/suv/06-bronco.webp"
      },
      {
        "id": "suv-07",
        "modelo": "Tiguan",
        "valor": 280000,
        "level": 3,
        "descricao": "SUV familiar com conforto e tecnologia.",
        "imagem": "/carros/suv/07-tiguan.webp"
      },
      {
        "id": "suv-08",
        "modelo": "H6",
        "valor": 290000,
        "level": 3,
        "descricao": "SUV moderno, tecnológico e potente.",
        "imagem": "/carros/suv/08-h6.webp"
      }
    ]
  },
  {
    "slug": "suv-premium",
    "nome": "SUV Premium",
    "imagem": "/categorias/suv-premium.webp",
    "carros": [
      {
        "id": "suv-premium-01",
        "modelo": "SW4",
        "valor": 400000,
        "level": 4,
        "descricao": "Robustez, conforto e confiabilidade lendária.",
        "imagem": "/carros/suv-premium/01-sw4.webp"
      },
      {
        "id": "suv-premium-02",
        "modelo": "Defender",
        "valor": 550000,
        "level": 5,
        "descricao": "Off-road extremo com história e presença.",
        "imagem": "/carros/suv-premium/02-defender.webp"
      },
      {
        "id": "suv-premium-03",
        "modelo": "X6 M",
        "valor": 560000,
        "level": 5,
        "descricao": "SUV esportivo, agressivo e extremamente potente.",
        "imagem": "/carros/suv-premium/03-x6-m.webp"
      },
      {
        "id": "suv-premium-04",
        "modelo": "F-Pace S",
        "valor": 650000,
        "level": 5,
        "descricao": "Performance esportiva com elegância britânica.",
        "imagem": "/carros/suv-premium/04-f-pace-s.webp"
      },
      {
        "id": "suv-premium-05",
        "modelo": "X3",
        "valor": 650000,
        "level": 5,
        "descricao": "Equilíbrio entre esportividade, conforto e versatilidade.",
        "imagem": "/carros/suv-premium/05-x3.webp"
      },
      {
        "id": "suv-premium-06",
        "modelo": "Velar",
        "valor": 650000,
        "level": 5,
        "descricao": "Design sofisticado com tecnologia premium.",
        "imagem": "/carros/suv-premium/06-velar.webp"
      },
      {
        "id": "suv-premium-07",
        "modelo": "Cayenne Turbo",
        "valor": 950000,
        "level": 5,
        "descricao": "SUV de luxo com desempenho de esportivo.",
        "imagem": "/carros/suv-premium/07-cayenne-turbo.webp"
      },
      {
        "id": "suv-premium-08",
        "modelo": "Urus",
        "valor": 1400000,
        "level": 6,
        "descricao": "O SUV mais agressivo já criado.",
        "imagem": "/carros/suv-premium/08-urus.webp"
      },
      {
        "id": "suv-premium-09",
        "modelo": "Escalade",
        "valor": 1900000,
        "level": 7,
        "descricao": "Luxo absoluto, tamanho e presença dominante.",
        "imagem": "/carros/suv-premium/09-escalade.webp"
      }
    ]
  },
  {
    "slug": "super",
    "nome": "Super",
    "imagem": "/categorias/super.webp",
    "carros": [
      {
        "id": "super-01",
        "modelo": "Corvette C6",
        "valor": 400000,
        "level": 4,
        "descricao": "Esportivo americano, potente e visceral.",
        "imagem": "/carros/super/01-corvette-c6.webp"
      },
      {
        "id": "super-02",
        "modelo": "718 Boxter",
        "valor": 800000,
        "level": 5,
        "descricao": "Roadster equilibrado, leve e preciso.",
        "imagem": "/carros/super/02-718-boxter.webp"
      },
      {
        "id": "super-03",
        "modelo": "Gallardo",
        "valor": 1400000,
        "level": 6,
        "descricao": "Superesportivo italiano icônico.",
        "imagem": "/carros/super/03-gallardo.webp"
      },
      {
        "id": "super-04",
        "modelo": "992 Turbo S",
        "valor": 1900000,
        "level": 7,
        "descricao": "Performance extrema com controle absoluto.",
        "imagem": "/carros/super/04-992-turbo-s.webp"
      },
      {
        "id": "super-05",
        "modelo": "R8 V10",
        "valor": 2000000,
        "level": 8,
        "descricao": "Motor aspirado, som marcante e visual agressivo.",
        "imagem": "/carros/super/05-r8-v10.webp"
      },
      {
        "id": "super-06",
        "modelo": "Corvette C8",
        "valor": 2225000,
        "level": 8,
        "descricao": "Motor central e performance de supercarro.",
        "imagem": "/carros/super/06-corvette-c8.webp"
      },
      {
        "id": "super-07",
        "modelo": "GT3 RS",
        "valor": 2500000,
        "level": 8,
        "descricao": "Focado em pista, aerodinâmica extrema.",
        "imagem": "/carros/super/07-gt3-rs.webp"
      },
      {
        "id": "super-08",
        "modelo": "Huracan",
        "valor": 3000000,
        "level": 9,
        "descricao": "Brutalidade italiana com tecnologia moderna.",
        "imagem": "/carros/super/08-huracan.webp"
      },
      {
        "id": "super-09",
        "modelo": "458 Spider",
        "valor": 3300000,
        "level": 9,
        "descricao": "Elegância, som e emoção a céu aberto.",
        "imagem": "/carros/super/09-458-spider.webp"
      },
      {
        "id": "super-10",
        "modelo": "488 Pista",
        "valor": 4100000,
        "level": 10,
        "descricao": "Performance moderna com engenharia refinada.",
        "imagem": "/carros/super/10-488-pista.webp"
      },
      {
        "id": "super-11",
        "modelo": "720s",
        "valor": 4200000,
        "level": 10,
        "descricao": "Leveza extrema e aceleração brutal.",
        "imagem": "/carros/super/11-720s.webp"
      },
      {
        "id": "super-12",
        "modelo": "Aventador",
        "valor": 4300000,
        "level": 10,
        "descricao": "V12 puro, agressividade máxima.",
        "imagem": "/carros/super/12-aventador.webp"
      },
      {
        "id": "super-13",
        "modelo": "993 Turbo",
        "valor": 5000000,
        "level": 10,
        "descricao": "Clássico lendário, engenharia atemporal.",
        "imagem": "/carros/super/13-993-turbo.webp"
      },
      {
        "id": "super-14",
        "modelo": "812 SuperFast",
        "valor": 6500000,
        "level": 11,
        "descricao": "V12 brutal com sofisticação italiana.",
        "imagem": "/carros/super/14-812-superfast.webp"
      },
      {
        "id": "super-15",
        "modelo": "Senna",
        "valor": 8000000,
        "level": 11,
        "descricao": "Máquina de pista, extrema e sem concessões.",
        "imagem": "/carros/super/15-senna.webp"
      },
      {
        "id": "super-16",
        "modelo": "918",
        "valor": 13900000,
        "level": 11,
        "descricao": "Tecnologia híbrida com performance absurda.",
        "imagem": "/carros/super/16-918.webp"
      },
      {
        "id": "super-17",
        "modelo": "F40",
        "valor": 16000000,
        "level": 11,
        "descricao": "Lenda absoluta, crua e imortal.",
        "imagem": "/carros/super/17-f40.webp"
      },
      {
        "id": "super-18",
        "modelo": "Sian",
        "valor": 22000000,
        "level": 12,
        "descricao": "Exclusividade extrema e tecnologia futurista.",
        "imagem": "/carros/super/18-sian.webp"
      },
      {
        "id": "super-19",
        "modelo": "Agera RS",
        "valor": 30000000,
        "level": 12,
        "descricao": "Engenharia extrema, velocidade sem limites.",
        "imagem": "/carros/super/19-agera-rs.webp"
      },
      {
        "id": "super-20",
        "modelo": "La Voiture Noire",
        "valor": 89000000,
        "level": 12,
        "descricao": "Luxo supremo e exclusividade absoluta.",
        "imagem": "/carros/super/20-la-voiture-noire.webp"
      }
    ]
  },
  {
    "slug": "vans",
    "nome": "Vans",
    "imagem": "/categorias/vans.webp",
    "carros": [
      {
        "id": "vans-01",
        "modelo": "Fiorino",
        "valor": 50000,
        "level": 1,
        "descricao": "Utilitário compacto, simples e eficiente.",
        "imagem": "/carros/vans/01-fiorino.webp"
      },
      {
        "id": "vans-02",
        "modelo": "Kombi",
        "valor": 100000,
        "level": 3,
        "descricao": "Ícone nacional, versátil e histórico.",
        "imagem": "/carros/vans/02-kombi.webp"
      },
      {
        "id": "vans-03",
        "modelo": "Sprinter",
        "valor": 350000,
        "level": 5,
        "descricao": "Capacidade, robustez e confiabilidade profissional.",
        "imagem": "/carros/vans/03-sprinter.webp"
      }
    ]
  }
];

// Todos os carros de todas as categorias em uma lista só.
export const todosOsCarros: Carro[] = categorias.flatMap(
  (categoria) => categoria.carros,
);

// Carros que aparecem na seção "Alguns modelos" da página inicial.
const idsDestaques = [
  "importados-03", // Civic Type R EK9
  "antigos-18", // Uno turbo 1996
  "premium-16", // Supra A90
  "importados-29", // Skyline R34
  "muscle-01", // Camaro ZL1
  "super-03", // Gallardo
];

export const destaques: Carro[] = idsDestaques.flatMap((id) =>
  todosOsCarros.filter((carro) => carro.id === id),
);

// Procura uma categoria pelo slug (usado nas páginas /carros/[categoria]).
export function buscarCategoria(slug: string): Categoria | undefined {
  return categorias.find((categoria) => categoria.slug === slug);
}
