"use client";
import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    Sentry.withScope(scope => {
      scope.setTag("camada", "global");
      if (error.digest) scope.setExtra("digest", error.digest);
      Sentry.captureException(error);
    });
  }, [error]);
  return <html lang="pt-BR"><body style={{fontFamily:"system-ui", background:"#f4f6fa", color:"#172033", margin:0}}>
    <main role="alert" style={{maxWidth:560, margin:"15vh auto", padding:32, background:"white", borderRadius:16}}>
      <p style={{color:"#1d4ed8",fontWeight:700}}>CREDFÁCIL · FALHA CRÍTICA</p>
      <h1>O sistema está temporariamente indisponível</h1>
      <p>Não foi possível inicializar a área de empréstimos. Nenhuma nova solicitação foi enviada por esta tela.</p>
      <button onClick={reset} style={{padding:12,background:"#1d4ed8",color:"white",border:0,borderRadius:8}}>Tentar novamente</button>
      <p><a href="/">Voltar ao início</a></p>
    </main>
  </body></html>;
}
