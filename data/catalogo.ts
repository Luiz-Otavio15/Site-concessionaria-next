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
        "modelo":"Obey A3 TFSI",
        "valor":117900,
        "descricao":"Carro Sedan",
        "imagem":"/carros/Sedans/Audi_A3_TFSI_1.png",
        "portaMalas":"42KG",
        "motor":"I4",
        "assento":5,
      },
      {
        "id":"sedans-azera",
        "modelo":"Azera 2008",
        "valor":69990,
        "descricao":"Carro Sedan",
        "imagem":"/carros/Sedans/Azera_2008_1.png",
        "portaMalas":"47KG",
        "motor":"V6",
        "assento":5,
      },
      {
        "id":"sedans-330i",
        "modelo":"Ubermacht 330I",
        "valor":226900,
        "descricao":"Carro Sedan",
        "imagem":"/carros/Sedans/BMW_330i.png",
        "portaMalas":"35KG",
        "motor":"I4",
        "assento":5,
      },
      {
        "id":"sedans-m5g60",
        "modelo":"Ubermacht M5 G60 Wagon",
        "valor":725990,
        "descricao":"Carro Sedan",
        "imagem":"/carros/Sedans/BMW_M5_G60_Wagon.png",
        "portaMalas":"50KG",
        "motor":"V8",
        "assento":5,
      },
      {
        "id":"sedans-civicsi",
        "modelo":"Dinka Civic SI",
        "valor":97990,
        "descricao":"Carro Sedan",
        "imagem":"/carros/Sedans/Civic_Si.png",
        "portaMalas":"34KG",
        "motor":"I4",
        "assento":5,
      },
      {
        "id":"sedans-jettagli",
        "modelo":"BF Jetta GLI",
        "valor":245000,
        "descricao":"Carro Sedan",
        "imagem":"/carros/Sedans/Jetta_GLi.png",
        "portaMalas":"32KG",
        "motor":"I4",
        "assento":5,
      },
      {
        "id":"sedans-jetta25",
        "modelo":"BF Jetta 2.5 2008",
        "valor":56000,
        "descricao":"Carro Sedan",
        "imagem":"/carros/Sedans/Jetta_MK5.png",
        "portaMalas":"52KG",
        "motor":"I5",
        "assento":5,
      },
      {
        "id":"sedans-jettavariant",
        "modelo":"BF Jetta Variant 2.5",
        "valor":62000,
        "descricao":"Carro Sedan",
        "imagem":"/carros/Sedans/Jetta_Variant_MK5.png",
        "portaMalas":"46KG",
        "motor":"I5",
        "assento":5,
      },
      {
        "id":"sedans-marea",
        "modelo":"Lampadati Marea Turbo",
        "valor":38000,
        "descricao":"Carro Sedan",
        "imagem":"/carros/Sedans/Marea.png",
        "portaMalas":"43KG",
        "motor":"I5",
        "assento":5,
      },
      {
        "id":"sedans-mareaweek",
        "modelo":"Lampadati Marea Weekend 5cc Turbo",
        "valor":89900,
        "descricao":"Carro Sedan",
        "imagem":"/carros/Sedans/Marea_Weekend.png",
        "portaMalas":"50KG",
        "motor":"I5",
        "assento":5,
      },
      {
        "id":"sedans-s63",
        "modelo":"Benefactor S63 Maybach",
        "valor":992990,
        "descricao":"Carro Sedan",
        "imagem":"/carros/Sedans/Mercedes_S63_Maybach.png",
        "portaMalas":"50KG",
        "motor":"V8",
        "assento":5,
      },
      {
        "id":"sedans-parati",
        "modelo":"BF Parati G4",
        "valor":63990,
        "descricao":"Carro Sedan",
        "imagem":"/carros/Sedans/Parati_Surf_G4.png",
        "portaMalas":"43KG",
        "motor":"I4",
        "assento":5,
      },
      {
        "id":"sedans-fluence",
        "modelo":"Bollokan fluence GT",
        "valor":54900,
        "descricao":"Carro Sedan",
        "imagem":"/carros/Sedans/Renault_Flence_GT.png",
        "portaMalas":"38KG",
        "motor":"I4",
        "assento":5,
      },
      {
        "id":"sedans-vectra",
        "modelo":"Benefactor Vectra 2004",
        "valor":26000,
        "descricao":"Carro Sedan",
        "imagem":"/carros/Sedans/Vectra.png",
        "portaMalas":"45KG",
        "motor":"I4",
        "assento":5,
      },
    ]
  },
  {
    "slug":"coupe",
    "nome":"Coupe",
    "imagem":"/categorias/coupe.png",
    "carros": [
      {
        "id":"coupe-240i",
        "modelo":"Ubermacht 240i ",
        "valor":275500,
        "descricao":"Carro Coupe",
        "imagem":"/carros/Coupe/BMW_M240i.png",
        "portaMalas":"39KG",
        "motor":"I6",
        "assento":4,
      },
      {
        "id":"coupe-civicsi14",
        "modelo":"Dinka Civic SI 2014 ",
        "valor":135000,
        "descricao":"Carro Coupe",
        "imagem":"/carros/Coupe/Civic_Si_2014.png",
        "portaMalas":"35KG",
        "motor":"I4",
        "assento":5,
      },
      {
        "id":"coupe-veloster",
        "modelo":"Schyster Veloster 2013 ",
        "valor":72000,
        "descricao":"Carro Coupe",
        "imagem":"/carros/Coupe/Veloster.png",
        "portaMalas":"56KG",
        "motor":"I4",
        "assento":5,
      },
    ]
  },
  
  
  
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
