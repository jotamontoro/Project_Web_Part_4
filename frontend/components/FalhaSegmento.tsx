"use client";
import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";
import Link from "next/link";
export type ErrorProps = { error: Error & { digest?: string }; reset: () => void };
export function FalhaSegmento({ error, reset, contexto, mensagem }: ErrorProps & { contexto: string; mensagem: string }) {
  useEffect(() => {
    Sentry.withScope(scope => {
      scope.setTag("camada", "segmento");
      scope.setTag("feature", contexto);
      if (error.digest) scope.setExtra("digest", error.digest);
      Sentry.captureException(error);
    });
  }, [error, contexto]);
  return <main role="alert" className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-4 p-8">
    <p className="text-sm font-bold tracking-widest text-blue-700">CREDFÁCIL · {contexto}</p>
    <h1 className="text-3xl font-semibold">Não foi possível concluir esta operação</h1>
    <p className="text-zinc-600">{mensagem} Tente novamente. Se persistir, volte ao início.</p>
    <button onClick={reset} className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white">Tentar novamente</button>
    <Link href="/" className="text-blue-700 underline">Voltar ao início</Link>
  </main>;
}
