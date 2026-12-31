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
  // Sedans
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
  // Coupe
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
  // Compactos
  {
    "slug": "compactos",
    "nome": "Compactos",
    "imagem": "/categorias/compacto.png",
    "carros": [
      {
        "id":"compacto-astra",
        "modelo":"Declasse Astra Sport 99 ",
        "valor":26000,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/Astra_99_Sport.png",
        "portaMalas":"27KG",
        "motor":"I4",
        "assento":5,
      },
      {
        "id":"compacto-120i",
        "modelo":"Ubermacht 120i ",
        "valor":153990,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/BMW_120i.png",
        "portaMalas":"36KG",
        "motor":"I4",
        "assento":5,
      },
      {
        "id":"compacto-cupra",
        "modelo":"Obey Leon Cupra Diesel",
        "valor":82000,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/Cupra.png",
        "portaMalas":"38KG",
        "motor":"I4",
        "assento":5
      },
      {
        "id":"compacto-500",
        "modelo":"Friat 500 Abarth",
        "valor":129000,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/Fiat_500.png",
        "portaMalas":"20KG",
        "motor":"I4",
        "assento":4
      },
      {
        "id":"compacto-fuscatsi",
        "modelo":"BF Fusca TSI",
        "valor":121990,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/Fusca_TSi.png",
        "portaMalas":"31KG",
        "motor":"I4",
        "assento":4
      },
      {
        "id":"compacto-golg4",
        "modelo":"BF Gol G4 Rallye",
        "valor":46000,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/Gol_G4_Rallye.png",
        "portaMalas":"28KG",
        "motor":"I4",
        "assento":5
      },
      {
        "id":"compacto-golfmk7",
        "modelo":"BF Golf GTI MK7",
        "valor":193990,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/Golf_GTi_MK7.png",
        "portaMalas":"38KG",
        "motor":"I4",
        "assento":5
      },
      {
        "id":"compacto-golfmk4",
        "modelo":"BF Golf GTI MK4",
        "valor":122500,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/Golf_MK4_GTi.png",
        "portaMalas":"33KG",
        "motor":"I4",
        "assento":5
      },
      {
        "id":"compacto-golfsportline",
        "modelo":"BF Golf Sportline",
        "valor":45000,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/Golf_Sportline.png",
        "portaMalas":"33KG",
        "motor":"I4",
        "assento":5
      },
      {
        "id":"compacto-golftsi",
        "modelo":"BF Golf TSI",
        "valor":78000,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/Golf_TSi.png",
        "portaMalas":"38KG",
        "motor":"I4",
        "assento":5
      },
      {
        "id":"compacto-hb20",
        "modelo":"Schyster HB20 2024",
        "valor":67990,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/Hyundai_HB20.png",
        "portaMalas":"30KG",
        "motor":"I4",
        "assento":5
      },
      {
        "id":"compacto-i30",
        "modelo":"Karin I30",
        "valor":35000,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/Hyundai_I30.png",
        "portaMalas":"37KG",
        "motor":"I4",
        "assento":5
      },
      {
        "id":"compacto-mini-cooper",
        "modelo":"Weeny Mini Cooper",
        "valor":160000,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/Mini_Cooper.png",
        "portaMalas":"20KG",
        "motor":"I4",
        "assento":5
      },
      {
        "id":"compacto-onix23",
        "modelo":"Declasse Onix 2023",
        "valor":74000,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/Onix_2023.png",
        "portaMalas":"28KG",
        "motor":"I3",
        "assento":5
      },
      {
        "id":"compacto-208",
        "modelo":"Troupe 208 GT",
        "valor":72550,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/Peugeot_208_GT.png",
        "portaMalas":"26KG",
        "motor":"I4",
        "assento":5
      },
      {
        "id":"compacto-gts",
        "modelo":"BF Polo GTS",
        "valor":101590,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/Polo_GTS.png",
        "portaMalas":"30KG",
        "motor":"I4",
        "assento":5
      },
      {
        "id":"compacto-highline",
        "modelo":"BF Polo Highline",
        "valor":105000,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/Polo_Highline.png",
        "portaMalas":"30KG",
        "motor":"I3",
        "assento":5
      },
      {
        "id":"compacto-sanderors",
        "modelo":"Schyster Sandero RS",
        "valor":72900,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/Sandero_RS.png",
        "portaMalas":"32KG",
        "motor":"I4",
        "assento":5
      },
      {
        "id":"compacto-stilo",
        "modelo":"Friat Stilo",
        "valor":31990,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/Stilo.png",
        "portaMalas":"38KG",
        "motor":"I4",
        "assento":5
      },
      {
        "id":"compacto-up",
        "modelo":"BF Up TSI",
        "valor":77000,
        "descricao":"Carro Compacto",
        "imagem":"/carros/Compactos/Up_TSi.png",
        "portaMalas":"25KG",
        "motor":"I3",
        "assento":4
      },
    ]
  },
  // Esportivos
  {
    "slug":"esportivos",
    "nome":"Esportivos",
    "imagem":"/categorias/esportivos.png",
    "carros":[
      {
        "id":"esportivos-911",
        "modelo":"Pfister 911 992 GTS 25 ",
        "valor":1739990,
        "descricao":"Carro Esportivos",
        "imagem":"/carros/Esportivos/911_992_GTS_25.png",
        "portaMalas":"14KG",
        "motor":"Boxer 6cc",
        "assento":2,
      },
      {
        "id":"esportivos-amggt",
        "modelo":"Benefactor AMG GT 63 S 4MATIC+ ",
        "valor":899890,
        "descricao":"Carro Esportivos",
        "imagem":"/carros/Esportivos/AMG_GT_63_S_4MATIC+.png",
        "portaMalas":"33KG",
        "motor":"V8",
        "assento":5,
      },
      {
        "id":"esportivos-rs3",
        "modelo":"Obey RS3 2018 Sportback ",
        "valor":337590,
        "descricao":"Carro Esportivos",
        "imagem":"/carros/Esportivos/Audi_RS3_Sportback.png",
        "portaMalas":"20KG",
        "motor":"I5",
        "assento":5,
      },
      {
        "id":"esportivos-rs5",
        "modelo":"Obey RS5 Sportback 2027",
        "valor":733590,
        "descricao":"Carro Esportivos",
        "imagem":"/carros/Esportivos/Audi_RS5_Sportback.png",
        "portaMalas":"33KG",
        "motor":"I5",
        "assento":5,
      },
      {
        "id":"esportivos-m3e46",
        "modelo":"Ubermacht M3 E46 2003",
        "valor":157000,
        "descricao":"Carro Esportivos",
        "imagem":"/carros/Esportivos/BMW_E46.png",
        "portaMalas":"41KG",
        "motor":"I6",
        "assento":5,
      },
      {
        "id":"esportivos-m3e92",
        "modelo":"Ubermacht M3 E92",
        "valor":570890,
        "descricao":"Carro Esportivos",
        "imagem":"/carros/Esportivos/BMW_M3_E92.png",
        "portaMalas":"0KG > No sistema da concessionaria, não aparece a quantidade de kg do carro!",
        "motor":"V8",
        "assento":5,
      },
      {
        "id":"esportivos-z4",
        "modelo":"Ubermacht Z4 2012",
        "valor":250000,
        "descricao":"Carro Esportivos",
        "imagem":"/carros/Esportivos/BMW_Z4.png",
        "portaMalas":"22KG",
        "motor":"I4",
        "assento":2,
      },
      {
        "id":"esportivos-c7",
        "modelo":"Invetero Corvette C7 Stingray",
        "valor":780990,
        "descricao":"Carro Esportivos",
        "imagem":"/carros/Esportivos/Corvette_C7.png",
        "portaMalas":"45KG",
        "motor":"V8",
        "assento":2,
      },
      {
        "id":"esportivos-f430",
        "modelo":"Grotti F430",
        "valor":1889900,
        "descricao":"Carro Esportivos",
        "imagem":"/carros/Esportivos/F430.png",
        "portaMalas":"25KG",
        "motor":"V8",
        "assento":2,
      },
      {
        "id":"esportivos-718s",
        "modelo":"Pfister 718 Boxster S",
        "valor":389900,
        "descricao":"Carro Esportivos",
        "imagem":"/carros/Esportivos/Porsche_Boxster.png",
        "portaMalas":"27KG",
        "motor":"Boxer 4cc",
        "assento":2,
      },
      {
        "id":"esportivos-s2000",
        "modelo":"Dinka Honda S2000",
        "valor":345500,
        "descricao":"Carro Esportivos",
        "imagem":"/carros/Esportivos/S2000.png",
        "portaMalas":"16KG",
        "motor":"I4",
        "assento":2,
      },
      {
        "id":"esportivos-wrx",
        "modelo":"Karin WRX STI 2010",
        "valor":277900,
        "descricao":"Carro Esportivos",
        "imagem":"/carros/Esportivos/Subaru_WRX_STi.png",
        "portaMalas":"31KG",
        "motor":"Boxer 4cc",
        "assento":5,
      }
    ]
  
  },
  // Muscle
  {
    "slug":"muscle",
    "nome":"Muscle",
    "imagem":"/categorias/muscle.png",
    "carros":[
      {
        "id":"muscle-camaro",
        "modelo":"Declasse Camaro 2012",
        "valor":237990,
        "descricao":"Carro Muscle",
        "imagem":"/carros/Muscle/Camaro.png",
        "portaMalas":"38KG",
        "motor":"V8",
        "assento":4,
      },
    ]
  
  },
  // Suv
  {
    "slug":"suv",
    "nome":"Suv",
    "imagem":"/categorias/suv.png",
    "carros":[
      {
        "id":"suv-sw4",
        "modelo":"Karin SW4 2022 Diesel",
        "valor":254900,
        "descricao":"Carro Suv",
        "imagem":"/carros/SUV/Hilux_SW4.png",
        "portaMalas":"90KG",
        "motor":"I4",
        "assento":7,
      },
      {
        "id":"suv-nivus",
        "modelo":"BF Nivus 2024",
        "valor":135000,
        "descricao":"Carro Suv",
        "imagem":"/carros/SUV/Nivus_2024.png",
        "portaMalas":"41KG",
        "motor":"I3",
        "assento":5,
      },
      {
        "id":"suv-tera",
        "modelo":"BF Tera 2025",
        "valor":135000,
        "descricao":"Carro Suv",
        "imagem":"/carros/SUV/Tera.png",
        "portaMalas":"44KG",
        "motor":"I3",
        "assento":5,
      },
      {
        "id":"suv-tiguan",
        "modelo":"BF Tiguan 2026",
        "valor":289900,
        "descricao":"Carro Suv",
        "imagem":"/carros/SUV/Tiguan.png",
        "portaMalas":"65KG",
        "motor":"I4",
        "assento":5,
      },
      {
        "id":"suv-velar",
        "modelo":"Gallivanter Velar P400 2024",
        "valor":477390,
        "descricao":"Carro Suv",
        "imagem":"/carros/SUV/Velar_P400.png",
        "portaMalas":"62KG",
        "motor":"I6",
        "assento":5,
      },
    ]
  },
  // Off-Road
  {
    "slug":"offroad",
    "nome":"Off-Road",
    "imagem":"/categorias/offroad.png",
    "carros":[
      {
        "id":"offroad-amarok",
        "modelo":"Vapid Amarok V6",
        "valor":290000,
        "descricao":"Carro Off-Road",
        "imagem":"/carros/Off-Road/Amarok.png",
        "portaMalas":"140KG",
        "motor":"V6",
        "assento":5,
      },
      {
        "id":"offroad-f250",
        "modelo":"Vapid F250 Cummins 6cc",
        "valor":190000,
        "descricao":"Carro Off-Road",
        "imagem":"/carros/Off-Road/F-250.png",
        "portaMalas":"140KG",
        "motor":"I6",
        "assento":5,
      },
      {
        "id":"offroad-frontier",
        "modelo":"Annis Frontier 2019",
        "valor":147800,
        "descricao":"Carro Off-Road",
        "imagem":"/carros/Off-Road/Frontier.png",
        "portaMalas":"140KG",
        "motor":"I4",
        "assento":5,
      },
      {
        "id":"offroad-hilux",
        "modelo":"Karin Hilux 2024",
        "valor":250000,
        "descricao":"Carro Off-Road",
        "imagem":"/carros/Off-Road/Hilux.png",
        "portaMalas":"140KG",
        "motor":"I4",
        "assento":5,
      },
      {
        "id":"offroad-hilux2027",
        "modelo":"Ubermacht Hilux 2027 Diesel",
        "valor":299990,
        "descricao":"Carro Off-Road",
        "imagem":"/carros/Off-Road/Hilux_2027.png",
        "portaMalas":"140KG",
        "motor":"I4",
        "assento":5,
      },
      {
        "id":"offroad-montana",
        "modelo":"Declasse Montana 2023",
        "valor":127990,
        "descricao":"Carro Off-Road",
        "imagem":"/carros/Off-Road/Montana.png",
        "portaMalas":"90KG",
        "motor":"I3",
        "assento":2,
      },
      {
        "id":"offroad-1500",
        "modelo":"Bravado Ram 1500 2024",
        "valor":495990,
        "descricao":"Carro Off-Road",
        "imagem":"/carros/Off-Road/1500.png",
        "portaMalas":"150KG",
        "motor":"V8",
        "assento":5,
      },
      {
        "id":"offroad-raptor",
        "modelo":"Vapid Ranger Raptor 2023",
        "valor":470000,
        "descricao":"Carro Off-Road",
        "imagem":"/carros/Off-Road/Ranger_Raptor.png",
        "portaMalas":"140KG",
        "motor":"V6",
        "assento":5,
      },
      {
        "id":"offroad-t4",
        "modelo":"Canis T-4 2007",
        "valor":95000,
        "descricao":"Carro Off-Road",
        "imagem":"/carros/Off-Road/Troller.png",
        "portaMalas":"140KG",
        "motor":"I4",
        "assento":5,
      },
    ]
  },
  // SuperSport
  {
    "slug":"supersport",
    "nome":"Super Sport",
    "imagem":"/categorias/supersport.png",
    "carros":[
      {
        "id":"supersport-296",
        "modelo":"Grotti 296 Speciale 2026",
        "valor":4980990,
        "descricao":"Carro Super Sport",
        "imagem":"/carros/Super-Sport/296_Speciale.png",
        "portaMalas":"15KG",
        "motor":"V6",
        "assento":2,
      },
      {
        "id":"supersport-autovista",
        "modelo":"Pegassi Reventon AUTOVISTA",
        "valor":4293550,
        "descricao":"Carro Super Sport",
        "imagem":"/carros/Super-Sport/Reventon_AUTOVISTA.png",
        "portaMalas":"10KG",
        "motor":"V12",
        "assento":2,
      },
    ]
  },
  // Utilitarios
  {
    "slug":"utilitarios",
    "nome":"Utilitarios",
    "imagem":"/categorias/utilitarios.png",
    "carros": [
      {
        "id":"utilitarios-saveiro",
        "modelo":"BF Saveiro G4 Surf",
        "valor":62800,
        "descricao":"Carro Utilitario",
        "imagem":"/carros/Utilitários/Saveiro_G4_Surf.png",
        "portaMalas":"87KG",
        "motor":"I4",
        "assento":2,
      },
    ]
  },
  // Caminhões
  {
    "slug":"caminhao",
    "nome":"Caminhões",
    "imagem":"/categorias/caminhao.png",
    "carros": [
      {
        "id":"caminhao-440",
        "modelo":"Volvo FH 440 2010",
        "valor":585000,
        "descricao":"Caminhão",
        "imagem":"/carros/Caminhões/FH_440_2010.png",
        "portaMalas":"0",
        "motor":"I6",
        "assento":2,
      },
      {
        "id":"caminhao-c600",
        "modelo":"Ford C-600",
        "valor":95000,
        "descricao":"Caminhão",
        "imagem":"/carros/Caminhões/Ford_C-600.png",
        "portaMalas":"0",
        "motor":"I6",
        "assento":2,
      },
      {
        "id":"caminhao-harvester",
        "modelo":"International International Harvester 1971",
        "valor":95000,
        "descricao":"Caminhão",
        "imagem":"/carros/Caminhões/International_Harvester.png",
        "portaMalas":"0",
        "motor":"I6",
        "assento":2,
      },
      {
        "id":"caminhao-w900",
        "modelo":"Kenworth W-900",
        "valor":790000,
        "descricao":"Caminhão",
        "imagem":"/carros/Caminhões/Kenworth_W-900.png",
        "portaMalas":"0",
        "motor":"V8",
        "assento":2,
      },
      {
        "id":"caminhao-mack",
        "modelo":"Mack Mack 1953",
        "valor":75000,
        "descricao":"Caminhão",
        "imagem":"/carros/Caminhões/Mack_1953.png",
        "portaMalas":"0",
        "motor":"I6",
        "assento":2,
      },
      {
        "id":"caminhao-1620",
        "modelo":"Mercedes-Benz MB 1620",
        "valor":165000,
        "descricao":"Caminhão",
        "imagem":"/carros/Caminhões/Mercedes-Benz_MB_1620.png",
        "portaMalas":"0",
        "motor":"I6",
        "assento":2,
      },
      {
        "id":"caminhao-351",
        "modelo":"Peterbil Peterbilt 351",
        "valor":90000,
        "descricao":"Caminhão",
        "imagem":"/carros/Caminhões/Peterbilt_351.png",
        "portaMalas":"0",
        "motor":"I6",
        "assento":2,
      },
      {
        "id":"caminhao-111h",
        "modelo":"Scania 111-H",
        "valor":125000,
        "descricao":"Caminhão",
        "imagem":"/carros/Caminhões/Scania_111-H.png",
        "portaMalas":"0",
        "motor":"I6",
        "assento":2,
      },
      {
        "id":"caminhao-113h",
        "modelo":"Scania 113-H",
        "valor":185000,
        "descricao":"Caminhão",
        "imagem":"/carros/Caminhões/Scania_113-H.png",
        "portaMalas":"0",
        "motor":"I6",
        "assento":2,
      },
      {
        "id":"caminhao-s700",
        "modelo":"Scania S 700",
        "valor":955000,
        "descricao":"Caminhão",
        "imagem":"/carros/Caminhões/Scania_S700.png",
        "portaMalas":"0",
        "motor":"I6",
        "assento":2,
      },
      {
        "id":"caminhao-stralis",
        "modelo":"Inveco Inveco Stralis 480",
        "valor":420000,
        "descricao":"Caminhão",
        "imagem":"/carros/Caminhões/Stralis_480.png",
        "portaMalas":"0",
        "motor":"I6",
        "assento":2,
      },
      {
        "id":"caminhao-fh16",
        "modelo":"Volvo FH 16 700",
        "valor":995000,
        "descricao":"Caminhão",
        "imagem":"/carros/Caminhões/Volvo_FH_16_700.png",
        "portaMalas":"0",
        "motor":"I6",
        "assento":2,
      },
      {
        "id":"caminhao-titan",
        "modelo":"Volkswagen VW Titan",
        "valor":145000,
        "descricao":"Caminhão",
        "imagem":"/carros/Caminhões/VW_Titan.png",
        "portaMalas":"0",
        "motor":"I6",
        "assento":2,
      },
    ]
  },
];

// Carro com o nome da categoria de onde ele veio (usado na coluna Categoria da tabela).
export type CarroComCategoria = Carro & { categoria: string };

// Todos os carros de todas as categorias em uma lista só.
export const todosOsCarros: CarroComCategoria[] = categorias.flatMap(
  (categoria) =>
    categoria.carros.map((carro) => ({
      ...carro,
      categoria: categoria.nome,
    })),
);

// Carros que aparecem na seção "Alguns modelos" da página inicial.
const idsDestaques = [
  "coupe-civicsi14"
];

export const destaques: Carro[] = idsDestaques.flatMap((id) =>
  todosOsCarros.filter((carro) => carro.id === id),
);

// Procura uma categoria pelo slug (usado nas páginas /carros/[categoria]).
export function buscarCategoria(slug: string): Categoria | undefined {
  return categorias.find((categoria) => categoria.slug === slug);
}
