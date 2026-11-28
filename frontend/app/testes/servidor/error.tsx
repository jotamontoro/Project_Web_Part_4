"use client";
import { useRouter } from "next/navigation";
import { startTransition } from "react";
import { FalhaSegmento, type ErrorProps } from "@/components/FalhaSegmento";
export default function ErrorBoundary({error, reset}: ErrorProps) {
  const router = useRouter();
  return <FalhaSegmento error={error} reset={() => startTransition(() => { router.replace("/testes/servidor?recuperado=1"); reset(); })} contexto="Consulta de crédito" mensagem="O banco de dados simulado está indisponível." />;
}
