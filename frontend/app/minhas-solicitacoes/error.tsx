"use client";
import { FalhaSegmento, type ErrorProps } from "@/components/FalhaSegmento";
export default function ErrorBoundary(props: ErrorProps) {
  return <FalhaSegmento {...props} contexto="Meus pedidos" mensagem="Não foi possível carregar seus pedidos." />;
}
