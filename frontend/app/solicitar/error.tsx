"use client";
import { FalhaSegmento, type ErrorProps } from "@/components/FalhaSegmento";
export default function ErrorBoundary(props: ErrorProps) {
  return <FalhaSegmento {...props} contexto="Solicitação" mensagem="O formulário de empréstimo não pôde ser exibido." />;
}
