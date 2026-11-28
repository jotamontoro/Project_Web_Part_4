import Link from "next/link";
export const dynamic = "force-dynamic";
export default async function TesteServidor({ searchParams }: { searchParams: Promise<{ recuperado?: string }> }) {
  if (process.env.NEXT_PUBLIC_ENABLE_FAILURE_TESTS !== "true") return <p>Testes desativados.</p>;
  const params = await searchParams;
  if (params.recuperado !== "1") {
    await new Promise(resolve => setTimeout(resolve, 150));
    throw new Error("Banco de dados indisponível ao consultar solicitações de crédito (simulação)");
  }
  return <main className="p-8"><h1>Consulta simulada recuperada</h1><Link href="/testes">Voltar ao laboratório</Link></main>;
}
