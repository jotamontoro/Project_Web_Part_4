"use client";
import { FalhaSegmento, type ErrorProps } from "@/components/FalhaSegmento";
export default function ErrorBoundary(props: ErrorProps) {
  return <FalhaSegmento {...props} contexto="Testes de resiliência" mensagem="O processamento simulado do pedido falhou." />;
}
