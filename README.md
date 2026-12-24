# DriveCrew — site estático

Site da concessionária DriveCrew feito em Next.js e exportado como arquivos
estáticos (HTML, CSS, JavaScript e imagens). Não precisa de banco de dados nem
de servidor rodando para funcionar.

## Como rodar

```bash
npm install
npm run dev
```

Depois abra http://localhost:3000 no navegador.

Para gerar a versão final estática:

```bash
npm run build
```

Os arquivos prontos ficam na pasta `out/`. É só publicar essa pasta em qualquer
hospedagem estática (Netlify, Vercel, Cloudflare Pages, GitHub Pages etc.).

## Hospedagem grátis

### GitHub Pages (já configurado)

O projeto já tem o workflow `.github/workflows/deploy-pages.yml`, que monta o
site e publica a pasta `out/` no GitHub Pages sempre que houver push na branch
`main`.

1. Faça commit e push do projeto para o GitHub.
2. No repositório, abra **Settings → Pages**.
3. Em **Build and deployment → Source**, escolha **GitHub Actions** (não
   escolha "Deploy from a branch"; esse modo publica o README, não o site).
4. Abra a aba **Actions** e espere o workflow **Publicar site no GitHub Pages**
   ficar verde.
5. O site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

O workflow aproveita o endereço do Pages para definir a variável
`NEXT_PUBLIC_BASE_PATH` (ex.: `/Site-concessionaria-next`). Com isso, links,
CSS, JavaScript e imagens funcionam mesmo o site estando dentro de uma
subpasta. O `next.config.ts` lê essa variável e `lib/caminhos.ts` coloca o
mesmo prefixo nas imagens de `public/`.

Se um dia trocar para um domínio próprio ou para um repositório
`SEU-USUARIO.github.io`, o próprio GitHub Pages informa o prefixo correto
(vazio nesses casos) e o workflow continua funcionando.

### Netlify, Vercel ou Cloudflare Pages

Nessas opções o site fica na raiz do endereço, então não precisa de prefixo:

- **Netlify:** importe o repositório, use o comando `npm run build` e a pasta
  de publicação `out`.
- **Vercel:** importe o repositório e deixe o build padrão (`npm run build`);
  o Next.js com `output: "export"` gera a pasta `out`.
- **Cloudflare Pages:** use o comando `npm run build` e a pasta de saída `out`.

Também dá para testar a versão final no seu computador com:

```bash
npm run build
npx serve out
```

## Estrutura do projeto

```text
app/
  layout.tsx                 Cabeçalho e rodapé (aparecem em todas as páginas)
  page.tsx                   Página inicial (/)
  telacarros/page.tsx        Página de categorias (/telacarros)
  telatabela/page.tsx        Tabela de preços (/telatabela)
  carros/[categoria]/page.tsx Página de cada categoria (/carros/antigos, etc.)
  carros/[categoria]/[carro]/page.tsx Página de detalhes de um carro
  globals.css                CSS do site + import do Tailwind

components/
  Header.tsx                 Cabeçalho com logo, switch de tema e menu
  MenuHamburguer.tsx         Botão de três barras que abre os links de navegação
  Footer.tsx                 Rodapé
  ThemeToggle.tsx            Switch de tema claro/escuro
  Slider.tsx                 Carrossel da página inicial
  CampoPesquisa.tsx          Campo de busca reutilizável (categorias, carros e tabela)
  BuscaCategorias.tsx        Busca + lógica de filtro das categorias (/telacarros)
  ListaCategorias.tsx        Cards visuais das categorias (usado na home e em /telacarros)
  BuscaCarros.tsx            Busca + lógica de filtro dos carros de uma categoria
  ListaCarrosCategoria.tsx   Cards visuais dos carros de uma categoria
  TabelaCarros.tsx           Tabela com busca e filtro de level

data/
  catalogo.ts                Todos os carros e categorias ficam aqui

lib/
  caminhos.ts                Prefixo do GitHub Pages para imagens de public/
  formatar.ts                Funções de preço e busca

.github/
  workflows/deploy-pages.yml Build e publicação automática no GitHub Pages

public/
  banners/                   Fotos do carrossel
  categorias/                Fotos das categorias
  carros/                    Fotos dos carros
  logo.webp                  Logo
  .nojekyll                  Impede o GitHub Pages de ignorar a pasta _next
```

## Tailwind CSS

O projeto está configurado com Tailwind CSS v4 usando o loader do Turbopack
(`@tailwindcss/turbopack`). O `@import "tailwindcss";` fica no topo de
`app/globals.css`.

Você pode usar classes utilitárias do Tailwind normalmente nos componentes e
páginas, por exemplo:

```tsx
<h1 className="text-4xl font-bold text-black">UniPlace</h1>
```

O CSS já existente do site continua funcionando junto com o Tailwind.

## Menu hambúrguer

A navegação principal fica em `components/MenuHamburguer.tsx`, com o estilo de
menu hambúrguer usado em sites de marcas como RAM e Fiat: o botão de três barras
fica dentro do cabeçalho e abre um painel logo abaixo dele, ocupando o resto da
tela com links grandes:

- `01` `Início` → `/`
- `02` `Carros` → `/telacarros`
- `03` `Tabela` → `/telatabela`

O menu funciona no PC e no celular. Ele fecha ao clicar em um link, ao clicar de
novo no botão (que vira um X) ou ao apertar `Esc`. Enquanto está aberto, o fundo
da página não rola. Os estilos ficam em `app/globals.css`, na seção
`Menu hambúrguer`.

Para adicionar outra página, coloque mais um item na lista `linksDoMenu` em
`MenuHamburguer.tsx`; a numeração e o tamanho do painel se ajustam sozinhos.

## Tema claro e escuro

O cabeçalho tem um switch (input de marcar) para alternar o site entre tema
claro e escuro. A escolha fica salva no navegador (`localStorage`) e continua
igual ao recarregar ou abrir outra página.

- O switch fica em `components/ThemeToggle.tsx`.
- As cores do tema claro estão em `:root`, no começo de `app/globals.css`.
- As cores do tema escuro estão em `html[data-theme="dark"]`, logo abaixo.
- O script em `app/layout.tsx` aplica o tema salvo antes da página aparecer.

Para mudar o fundo do tema escuro, por exemplo, altere `--bg` no bloco
`html[data-theme="dark"]`. Para mudar o fundo do tema claro, altere `--bg` em
`:root`.

## Como editar os dados

Tudo fica em `data/catalogo.ts`.

Exemplo de carro:

```ts
{
  id: "importados-03",
  modelo: "Civic Type R EK9",
  valor: 115000,
  level: 2,
  descricao: "Texto curto sobre o carro.",
  imagem: "/carros/importados/03-civic-type-r-ek9.webp",
}
```

- `valor` é um número, sem `R$` e sem pontos.
- `descricao` pode ficar `""` (vazio).
- A seção "Alguns modelos" da página inicial usa a lista `idsDestaques`.

## Como colocar fotos

Existem duas formas:

1. **Foto local:** coloque o arquivo dentro de `public/` e use o caminho
   começando com `/`. Exemplo: um arquivo em
   `public/carros/importados/foto.webp` vira
   `imagem: "/carros/importados/foto.webp"`.
2. **Link externo:** use o endereço completo da imagem. Exemplo:
   `imagem: "https://exemplo.com/foto-do-carro.jpg"`.

As fotos atuais já estão salvas na pasta `public/carros/`, organizadas por
categoria, e são usadas nas páginas de cada categoria e na seção "Alguns
modelos" da página inicial.
