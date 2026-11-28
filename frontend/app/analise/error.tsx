"use client";
import { FalhaSegmento, type ErrorProps } from "@/components/FalhaSegmento";
export default function ErrorBoundary(props: ErrorProps) {
  return <FalhaSegmento {...props} contexto="Análise de crédito" mensagem="A fila de análise não pôde ser carregada." />;
}
