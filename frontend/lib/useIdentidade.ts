"use client";

import { useSyncExternalStore } from "react";

const eventoIdentidade = "credfacil:identidade";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(eventoIdentidade, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(eventoIdentidade, onChange);
  };
}

function getServerSnapshot() {
  return undefined;
}

// Guarda o id digitado no localStorage deste navegador, só para não
// precisar redigitar a cada visita. Não é autenticação de verdade,
// é só uma conveniência para o trabalho.
export function useIdentidade(chave: string) {
  const id = useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(chave) ?? "",
    getServerSnapshot,
  );

  function atualizar(novoId: string) {
    window.localStorage.setItem(chave, novoId);
    window.dispatchEvent(new Event(eventoIdentidade));
  }

  return { id: id ?? "", carregandoIdentidade: id === undefined, atualizar };
}
