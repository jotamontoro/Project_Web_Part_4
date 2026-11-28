import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export const metadata: Metadata = {
  title: "CredFácil | Empréstimos",
  description: "Sistema acadêmico de solicitação e análise de crédito.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  if (process.env.NEXT_PUBLIC_ENABLE_FAILURE_TESTS === "true") {
    const requestHeaders = await headers();
    if (requestHeaders.get("x-credfacil-falha-layout") === "1") {
      throw new Error("Falha crítica ao inicializar o layout de análise de crédito");
    }
  }

  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
