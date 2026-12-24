"use client"; // Usa estado e eventos do navegador (abrir, fechar e tecla Esc).

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Links do menu principal.
// Para adicionar outra página, coloque mais um objeto aqui.
const linksDoMenu = [
  { href: "/", label: "Início" },
  { href: "/telacarros", label: "Carros" },
  { href: "/telatabela", label: "Tabela" },
];

export default function MenuHamburguer() {
  // "aberto" diz se o painel do menu está aparecendo.
  const [aberto, setAberto] = useState(false);

  // Referência do botão para devolver o foco a ele quando fechar com Esc.
  const botaoRef = useRef<HTMLButtonElement>(null);

  // Enquanto o menu está aberto: Esc fecha e o fundo da página não rola.
  useEffect(() => {
    if (!aberto) return;

    function aoApertarTecla(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setAberto(false);
        botaoRef.current?.focus();
      }
    }

    document.addEventListener("keydown", aoApertarTecla);

    // Guarda como estava o scroll para devolver tudo igual ao fechar.
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", aoApertarTecla);
      document.body.style.overflow = overflowAnterior;
    };
  }, [aberto]);

  return (
    <nav
      className={`menu-hamburguer${aberto ? " aberto" : ""}`}
      aria-label="Menu principal"
    >
      {/* Botão com as três barras (menu hambúrguer) que abre e fecha. */}
      <button
        ref={botaoRef}
        type="button"
        className="menu-hamburguer-botao"
        aria-expanded={aberto}
        aria-controls="menu-hamburguer-itens"
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        onClick={() => setAberto((valorAtual) => !valorAtual)}
      >
        <span className="menu-hamburguer-barras" aria-hidden="true" />
      </button>
      
      {/* Painel que abre abaixo do cabeçalho, ocupando o resto da tela. */}
      <ul className="menu-hamburguer-itens" id="menu-hamburguer-itens">
        {linksDoMenu.map((link, indice) => (
          <li key={link.href}>
            <Link
              href={link.href}
              prefetch={false}
              className="menu-hamburguer-link"
              tabIndex={aberto ? 0 : -1}
              onClick={() => setAberto(false)}
            >
              {/* Número do link (01, 02, 03...) para deixar o visual organizado. */}
              <span className="menu-hamburguer-numero" aria-hidden="true">
                0{indice + 1}
              </span>
              <span className="menu-hamburguer-texto">{link.label}</span>
              <span className="menu-hamburguer-seta" aria-hidden="true">
                →
              </span>
            </Link>
          </li>
        ))}
        
      </ul>
    </nav>
  );
}
