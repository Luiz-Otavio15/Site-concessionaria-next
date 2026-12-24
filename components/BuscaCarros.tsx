"use client"; // Usa estado e eventos do navegador (busca e filtro).

import { useMemo, useState } from "react";
import CampoPesquisa from "@/components/CampoPesquisa";
import ListaCarrosCategoria from "@/components/ListaCarrosCategoria";
import { normalizarTexto } from "@/lib/formatar";
import type { Carro } from "@/data/catalogo";

// Componente da página /carros/[categoria]: busca e lista de carros da categoria.
// Recebe o slug da categoria e a lista "carros" dela.
export default function BuscaCarros({
  categoria,
  carros,
}: {
  categoria: string;
  carros: Carro[];
}) {
  // "busca" é o texto do campo de pesquisa. Começa vazio.
  const [busca, setBusca] = useState("");

  // "filtrados" é a lista que vai para a tela.
  // O useMemo só recalcula quando "busca" ou "carros" mudam.
  const filtrados = useMemo(() => {
    // normalizarTexto tira acentos e deixa minúsculo para facilitar a comparação.
    const termo = normalizarTexto(busca.trim());

    // Se a busca estiver vazia, mostra todos os carros.
    if (!termo) return carros;

    // filter cria uma nova lista só com os carros que contêm o termo no nome.
    return carros.filter((carro) =>
      normalizarTexto(carro.modelo).includes(termo),
    );
  }, [busca, carros]);

  return (
    <>
      {/* Campo de busca dos carros (componente reutilizável). */}
      <div className="busca-topo">
        <CampoPesquisa
          valor={busca}
          aoMudar={setBusca}
          placeholder="Pesquisar modelos..."
          ariaLabel="Pesquisar modelos"
        />
      </div>

      <section className="secao secao-lista">
        <h2 className="secao-titulo">Lista de carros</h2>

        {/* Se a lista filtrada tiver carros, mostra os cards; senão, mostra aviso. */}
        {filtrados.length > 0 ? (
          <ListaCarrosCategoria categoria={categoria} carros={filtrados} />
        ) : (
          <p className="vazio">Nenhum carro encontrado.</p>
        )}
      </section>
    </>
  );
}
