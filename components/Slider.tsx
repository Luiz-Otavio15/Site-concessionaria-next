"use client"; // Precisa rodar no navegador por causa do estado e do temporizador.

import { useEffect, useState } from "react";
import { caminhoPublico } from "@/lib/caminhos";

// Fotos do carrossel da página inicial.
// Os arquivos ficam em public/banners/ e são acessados começando com "/".
// Para adicionar outro banner, basta copiar uma linha e trocar os dados.
const banners = [
  {src:"/banners/Screenshot_1.png", alt: "StreetMotors1"},
  {src:"/banners/Screenshot_103.png", alt: "StreetMotors2"},
  {src:"/banners/Rasteira_BM_1.png", alt: "StreetMotors3"},
  {src:"/banners/Screenshot_7.png", alt: "StreetMotors4"},

  
];

export default function Slider() {
  // "indice" guarda qual banner está aparecendo (0 = primeiro).
  // setIndice muda esse número e faz a tela atualizar.
  const [indice, setIndice] = useState(0);
  const total = banners.length;

  // Esse efeito agenda a troca automática de banner a cada 4 segundos.
  useEffect(() => {
    const timer = setTimeout(() => {
      // O operador % faz voltar para o primeiro depois do último.
      setIndice((atual) => (atual + 1) % total);
    }, 4000);

    // Cancela o timer antigo quando o índice muda ou o componente sai da tela.
    return () => clearTimeout(timer);
  }, [indice, total]);

  // Funções dos botões de anterior e próximo.
  const anterior = () => setIndice((atual) => (atual - 1 + total) % total);
  const proximo = () => setIndice((atual) => (atual + 1) % total);

  return (
    <div
      className="slider"
      aria-roledescription="carrossel"
      aria-label="Destaques da DriveCrew"
    >
      {/* Faixa que contém todos os banners lado a lado.
          O translateX move a faixa para mostrar o banner do índice atual. */}
      <div
        className="slides"
        style={{ transform: `translateX(-${indice * 100}%)` }}
      >
        {banners.map((banner, i) => (
          <div key={banner.src} className="slide" aria-hidden={i !== indice}>
            <img
              src={caminhoPublico(banner.src)}
              alt={banner.alt}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
            />
          </div>
        ))}
      </div>

      {/* Botões para passar o banner manualmente. */}
      <button
        type="button"
        className="slider-btn prev"
        onClick={anterior}
        aria-label="Banner anterior"
      >
        ❮
      </button>
      <button
        type="button"
        className="slider-btn next"
        onClick={proximo}
        aria-label="Próximo banner"
      >
        ❯
      </button>

      {/* Bolinhas na parte de baixo: cada uma leva para um banner específico. */}
      <div className="slider-dots">
        {banners.map((banner, i) => (
          <button
            key={banner.src}
            type="button"
            className={`slider-dot${i === indice ? " active" : ""}`}
            onClick={() => setIndice(i)}
            aria-label={`Ir para o banner ${i + 1}`}
            aria-current={i === indice ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
}
