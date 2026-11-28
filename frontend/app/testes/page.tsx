"use client";
import { useState } from "react";
import Link from "next/link";
export default function Testes() {
  const [falhar, setFalhar] = useState(false);
  if (process.env.NEXT_PUBLIC_ENABLE_FAILURE_TESTS !== "true") return <main className="p-8">Testes desativados. <Link href="/">Voltar</Link></main>;
  if (falhar) throw new Error("Falha ao processar formulário no client");
  const estilo = "rounded-xl border border-zinc-300 bg-white p-5 text-left text-zinc-900 hover:border-blue-600";
  return <main className="mx-auto flex w-full max-w-2xl flex-col gap-5 p-8">
    <Link href="/" className="text-blue-700">← CredFácil</Link>
    <h1 className="text-3xl font-semibold">Laboratório de resiliência</h1>
    <p>Simulações acadêmicas sem envio de solicitações nem alteração do banco.</p>
    <button className={estilo} onClick={() => setFalhar(true)}><strong>1. Falha no formulário (client)</strong><br/>Força erro de renderização e testa a recuperação.</button>
    <Link className={estilo} href="/testes/servidor" prefetch={false}><strong>2. Banco indisponível (server)</strong><br/>Simula falha assíncrona na consulta de crédito.</Link>
    <button className={estilo} onClick={() => { sessionStorage.setItem("credfacil-falha-global","1"); window.location.reload(); }}><strong>3. Falha crítica no layout</strong><br/>Aciona o tratamento global.</button>
  </main>;
}
