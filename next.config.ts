import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Gera um site 100% estático na pasta `out/` (não precisa de servidor).
  output: "export",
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
