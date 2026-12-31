"use client";
import { useEffect, useState, type ReactNode } from "react";
import { createPortal, flushSync } from "react-dom";
/** Imprime só o documento, sem o painel em volta. Quem usa escolhe "Salvar como PDF" na janela do navegador. */
export function useImprimir(doc: ReactNode, classe = "") {
  const [on, setOn] = useState(false);
  useEffect(() => { const fim = () => { setOn(false); delete document.documentElement.dataset.imprime; }; addEventListener("afterprint", fim); return () => { removeEventListener("afterprint", fim); delete document.documentElement.dataset.imprime; }; }, []);
  return { papel: on ? createPortal(<div className={`para-imprimir ${classe}`}>{doc}</div>, document.body) : null, imprime: () => { flushSync(() => setOn(true)); document.documentElement.dataset.imprime = "1"; window.print(); } };
}
export function baixar(nome: string, texto: string, tipo: string) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([texto], { type: tipo })); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
