"use client";
import { FalhaSegmento, type ErrorProps } from "@/components/FalhaSegmento";
export default function ErrorBoundary(props: ErrorProps) {
  return <FalhaSegmento {...props} contexto="Edição" mensagem="Não foi possível abrir a solicitação." />;
}
