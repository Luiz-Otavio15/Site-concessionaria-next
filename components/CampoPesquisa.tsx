// Campo de busca reutilizável (o mesmo em categorias, carros e tabela).
// Ele não guarda o texto digitado: recebe o valor em "valor" e avisa cada
// mudança com "aoMudar". Assim cada componente decide como filtrar sua lista.
type CampoPesquisaProps = {
  valor: string;
  aoMudar: (novoValor: string) => void;
  placeholder: string;
  ariaLabel: string;
};

export default function CampoPesquisa({
  valor,
  aoMudar,
  placeholder,
  ariaLabel,
}: CampoPesquisaProps) {
  return (
    <div className="search">
      {/* Ícone de lupa desenhado em SVG */}
      <svg
        className="search-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.2-3.2" />
      </svg>

      {/* O value mostra o texto atual e o onChange avisa quando o usuário digita. */}
      <input
        type="search"
        value={valor}
        onChange={(event) => aoMudar(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
      />
    </div>
  );
}
