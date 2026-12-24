// Caminhos públicos (imagens em public/) e o prefixo do GitHub Pages.
//
// No GitHub Pages de projeto o site fica em um endereço assim:
//   https://usuario.github.io/Site-concessionaria-next/
// Por isso as imagens também precisam começar com "/Site-concessionaria-next".
//
// O workflow .github/workflows/deploy-pages.yml define NEXT_PUBLIC_BASE_PATH
// durante o build. Localmente (npm run dev) essa variável não existe, então o
// prefixo fica vazio e os caminhos continuam sendo "/carros/..." etc.
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

// Coloca o prefixo do site antes de caminhos locais como "/icon.png".
// Links completos (https://...) e caminhos vazios são devolvidos sem mudança.
export function caminhoPublico(caminho: string): string {
  if (!caminho.startsWith("/") || caminho.startsWith("//")) {
    return caminho;
  }

  return `${basePath}${caminho}`;
}
