"use client"; // Usa estado e eventos do navegador (busca e filtro).

import { useMemo, useState } from "react";
import CampoPesquisa from "@/components/CampoPesquisa";
import { formatarPreco, normalizarTexto } from "@/lib/formatar";
import type { CarroComCategoria } from "@/data/catalogo";

// Cria a lista [0, 1, 2, ..., 12] para montar as opções do filtro de level.


// Recebe todos os carros e mostra a tabela com busca e filtro de level.
export default function TabelaCarros({ carros }: { carros: CarroComCategoria[] }) {
  // Texto digitado na busca.
  const [busca, setBusca] = useState("");
  // Level escolhido no <select>. String vazia "" significa "Todos os Levels".
  const [level, setLevel] = useState("");
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("");
  // Filtra a lista juntando as duas condições: nome e level.
  const filtrados = useMemo(() => {
    const termo = normalizarTexto(busca.trim());

    return carros.filter((carro) => {
      // Se não digitou nada, qualquer nome serve; senão, precisa conter o termo.
      const combinaNome =
        termo === "" || normalizarTexto(carro.modelo).includes(termo);
      // Se nenhum level foi escolhido, qualquer level serve; senão, precisa ser igual.
      const combinaCategoria = categoriaSelecionada === "" || carro.categoria === categoriaSelecionada;
      return combinaNome && combinaCategoria;
    });
  }, [busca, categoriaSelecionada, carros]);


  const categorias = useMemo(
    () =>
      Array.from(new Set(carros.map((carro) => carro.categoria))).sort((a, b) =>
        a.localeCompare(b, "pt-BR")
      ),
      [carros],
  );

  return (
    <>
      {/* Título e filtros da tabela */}
      <div className="tabela-topo">
        <h1 className="secao-titulo">Tabela de preços</h1>

        <div className="filtros">
          {/* Campo de busca reutilizável para filtrar os modelos da tabela. */}
          <CampoPesquisa
            valor={busca}
            aoMudar={setBusca}
            placeholder="Pesquisar modelos..."
            ariaLabel="Pesquisar modelos"
          />

          {/* Filtro de level: o value de cada option é enviado para o estado "level". */}
          <select
            className="select-level"
            value={categoriaSelecionada}
            onChange={(event) => setCategoriaSelecionada(event.target.value)}
            aria-label="Filtrar por categora"
          >
            <option value="">Todas as Categorias</option>
            {categorias.map((categoria) => (
              <option key={categoria} value={categoria}>
                {categoria}
              </option>
            ))}
            
          </select>
        </div>
      </div>

      <div className="tabela-wrap">
        {/* Mostra quantos carros passaram pelos filtros. */}
        <p className="tabela-contagem" aria-live="polite">
          {filtrados.length}{" "}
          {filtrados.length === 1 ? "modelo encontrado" : "modelos encontrados"}
        </p>

        <div className="tabela-scroll">
          <table className="tabela">
            {/* Cabeçalho da tabela */}
            <thead>
              <tr>
                <th scope="col">Modelo</th>
                <th scope="col">Categoria</th>
                <th scope="col">Preço (R$)</th>
                <th scope="col">Porta-Malas</th>
              </tr>
            </thead>

            <tbody>
              {filtrados.length === 0 ? (
                // Se nada combinar com a busca, mostra uma linha de aviso.
                <tr>
                  <td colSpan={4} className="tabela-vazia">
                    Nenhum carro encontrado
                  </td>
                </tr>
              ) : (
                // Para cada carro filtrado, cria uma linha <tr> com quatro células.
                filtrados.map((carro) => (
                  <tr key={carro.id}>
                    <td>{carro.modelo}</td>
                    <td>
                      <span className="categoria-badge">{carro.categoria}</span>
                    </td>
                    <td className="preco">{formatarPreco(carro.valor)}</td>
                    <td>{carro.portaMalas}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
