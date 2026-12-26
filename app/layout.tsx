import type { Metadata } from "next";
import "./globals.css";
import InlineScript from "@/components/InlineScript";
import Navbar from "@/components/Header";
import Footer from "@/components/Footer";

// Metadados são as informações que ficam no <head> de todas as páginas.
// O "template" usa o título de cada página: "Carros" vira "Carros | DriveCrew".
export const metadata: Metadata = {
  title: {
    default: "Concessionária",
    template: "%s | Concessionária",
  },
  description:
    "A Drive Crew é uma concessionária especializada em carros novos, criada para atender todos os perfis de motoristas, de modelos para iniciantes a esportivos e superesportivos.",
};

// Script pequeno que roda antes do site aparecer.
// Ele lê o tema salvo no navegador (localStorage) e coloca data-theme="dark"
// no <html>, evitando que a página pisque no tema claro antes de ficar escura.
const scriptTema = `
  (function () {
    try {
      var tema = localStorage.getItem("tema");
      if (tema === "dark" || tema === "light") {
        document.documentElement.setAttribute("data-theme", tema);
      }
    } catch (e) {}
  })();
`;

// RootLayout é o layout raiz: envolve TODAS as páginas do site.
// "children" é o conteúdo da página que está aberta no momento.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning evita aviso porque o script acima muda o <html>.
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* Script inline para aplicar o tema antes da página aparecer, sem aviso do React. */}
        <InlineScript html={scriptTema} />
      </head>
      <body>
        {/* Cabeçalho e rodapé ficam fora de "children" para aparecerem em todas as páginas. */}
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
