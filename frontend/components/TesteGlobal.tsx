"use client";
import { useEffect, useState } from "react";
export default function TesteGlobal() {
  const [falhar, setFalhar] = useState(false);
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_ENABLE_FAILURE_TESTS === "true" && sessionStorage.getItem("credfacil-falha-global") === "1") {
      sessionStorage.removeItem("credfacil-falha-global");
      setFalhar(true);
    }
  }, []);
  if (falhar) throw new Error("Falha crítica ao inicializar o layout de análise de crédito");
  return null;
}
