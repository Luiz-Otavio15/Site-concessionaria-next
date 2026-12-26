"use client"; // Precisa rodar no navegador para saber se está no servidor ou no cliente.

// Script inline que roda durante o carregamento inicial da página (antes do React
// hidratar), mas não é executado de novo quando o React renderiza no cliente.
// No servidor vai como "text/javascript" (o navegador executa na hora);
// no cliente vai como "text/plain" (o React ignora, sem aviso no console).
// Baseado no guia de "Prevent flash before hydration" do Next.js 16.
export default function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
