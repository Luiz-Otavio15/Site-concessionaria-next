import type { NextConfig } from "next";

// Prefixo usado quando o site é publicado em um subcaminho (ex.: GitHub Pages
// de projeto: "/Site-concessionaria-next"). O workflow define essa variável;
// localmente fica vazio.
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  // Gera um site 100% estático na pasta `out/` (não precisa de servidor).
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    // O export estático não usa o otimizador de imagens do Next.
    unoptimized: true,
  },
  experimental: {
    agentFeedback: true,
  },
  // Tailwind CSS pelo Turbopack (configuração recomendada pelo Next 16).
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
};

export default nextConfig;
