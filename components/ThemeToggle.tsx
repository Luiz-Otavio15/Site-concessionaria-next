"use client"; // Usa efeito e eventos do navegador (switch e localStorage).

import { useEffect, useRef } from "react";
import type { ChangeEvent } from "react";

// Nome da chave que guarda a escolha do usuário no navegador.
// O mesmo nome é usado no script dentro de app/layout.tsx.
const CHAVE_TEMA = "tema";

export default function ThemeToggle() {
  // Referência para o <input> real da página. Assim não precisamos de estado
  // do React só para marcar ou desmarcar o switch.
  const inputRef = useRef<HTMLInputElement>(null);

  // Depois que a página abre no navegador, deixa o switch igual ao tema ativo.
  // O tema salvo já foi aplicado antes pelo script de app/layout.tsx.
  useEffect(() => {
    const estaEscuro =
      document.documentElement.getAttribute("data-theme") === "dark";

    if (inputRef.current) {
      inputRef.current.checked = estaEscuro;
    }
  }, []);

  // Função executada quando o usuário marca ou desmarca o input.
  function alternarTema(event: ChangeEvent<HTMLInputElement>) {
    // Se a caixinha ficou marcada, o tema é escuro; senão, é claro.
    const novoTema = event.target.checked ? "dark" : "light";

    // O CSS usa data-theme="dark" no <html> para trocar as cores.
    document.documentElement.setAttribute("data-theme", novoTema);

    // Salva a escolha para continuar igual ao recarregar a página.
    try {
      localStorage.setItem(CHAVE_TEMA, novoTema);
    } catch {
      // Se o navegador bloquear o localStorage, o tema ainda funciona na página.
    }
  }

  return (
    <label
      className="tema-switch"
      title="Alternar entre tema claro e escuro"
    >
      {/* O input é a caixa de marcar original; o CSS esconde ele e desenha o switch. */}
      <input
        ref={inputRef}
        type="checkbox"
        role="switch"
        onChange={alternarTema}
        aria-label="Ativar tema escuro"
      />
      <span className="tema-switch-trilho" aria-hidden="true">
        <span className="tema-switch-bolinha" />
      </span>

      {/* O CSS mostra "Claro" ou "Escuro" conforme o input está marcado. */}
      <span className="tema-switch-texto tema-switch-texto-claro">Claro</span>
      <span className="tema-switch-texto tema-switch-texto-escuro">Escuro</span>
    </label>
  );
}
