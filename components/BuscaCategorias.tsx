"use client"; // Usa estado e eventos do navegador (campo de busca).

import { useMemo, useState } from "react";
import CampoPesquisa from "@/components/CampoPesquisa";
import ListaCategorias from "@/components/ListaCategorias";
import { normalizarTexto } from "@/lib/formatar";
import type { Categoria } from "@/data/catalogo";

// Componente da página /telacarros: busca e lista de categorias.
// Recebe a lista de categorias de data/catalogo.ts e mostra só as que combinam.
export default function BuscaCategorias({
  categorias,
}: {
  categorias: Categoria[];
}) {
  // Texto digitado no campo de pesquisa.
  const [busca, setBusca] = useState("");

  // Lista filtrada; é recalculada quando a busca ou as categorias mudam.
  const filtradas = useMemo(() => {
    const termo = normalizarTexto(busca.trim());
    if (!termo) return categorias;

    return categorias.filter((categoria) =>
      normalizarTexto(categoria.nome).includes(termo),
    );
  }, [busca, categorias]);

  return (
    <section className="secao secao-topo">
      <h1 className="secao-titulo">Categorias</h1>

      {/* Campo de busca das categorias (componente reutilizável). */}
      <CampoPesquisa
        valor={busca}
        aoMudar={setBusca}
        placeholder="Pesquisar categorias..."
        ariaLabel="Pesquisar categorias"
      />

      {/* Mostra a grade de categorias ou uma mensagem se nada for encontrado. */}
      {filtradas.length > 0 ? (
        <ListaCategorias categorias={filtradas} />
      ) : (
        <p className="vazio">Nenhuma categoria encontrada.</p>
      )}
    </section>
  );
}
