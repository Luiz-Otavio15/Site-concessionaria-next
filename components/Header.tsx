"use client"; // Indica que este componente roda no navegador (Client Component).

import Link from "next/link";
import MenuHamburguer from "@/components/MenuHamburguer";
import ThemeToggle from "@/components/ThemeToggle";
import { caminhoPublico } from "@/lib/caminhos";

// Cabeçalho do site. Ele é chamado uma vez no layout e aparece em todas as páginas.
export default function Navbar() {
  return (
    <>
      <header className="header">
        {/* Link do Next: navega entre as páginas sem recarregar o site inteiro. */}
        <Link
          href="/"
          prefetch={false}
          className="brand"
          aria-label="DriveCrew, página inicial"
        >
          {/* O caminho "/Street_Logo_03.png" representa o arquivo public/Street_Logo_03.png. */}
          <img
            src={caminhoPublico("/Street_Logo_03.png")}
            alt="Logo DriveCrew"
            width={500}
            height={333}
            className="brand-logo"
          />
        </Link>

        {/* Nome escrito ao lado do logo. */}
        <span className="logo">Concessionária</span>

        {/* Switch de tema e botão do menu hambúrguer no lado direito. */}
        <div className="header-acoes">
          <ThemeToggle />
          <MenuHamburguer />
        </div>
      </header>
    </>
  );
}
