"use client";
import { useEffect, useState } from "react";
import { Check } from "lucide-react";
/** Lista para conferir no fim da atividade. Fica guardada neste navegador. */
export function Conferir({ id, itens }: { id: string; itens: string[] }) {
  const k = `ib_conferir_${id}`, [m, setM] = useState<number[]>([]);
  useEffect(() => { try { const x = JSON.parse(localStorage.getItem(k) ?? "[]"); if (Array.isArray(x)) setM(x.filter((i) => Number.isInteger(i) && i >= 0 && i < itens.length)); } catch { /* começa vazia */ } }, [k, itens.length]);
  const muda = (i: number) => { const n = m.includes(i) ? m.filter((x) => x !== i) : [...m, i]; setM(n); try { localStorage.setItem(k, JSON.stringify(n)); } catch { /* sem guardar */ } };
  return <div className="rounded-xl bg-[#c3f58f] p-8 text-[#1c2b12]"><h2 className="h3">Ficou pronto quando</h2><ul className="mt-4 grid gap-1">{itens.map((x, i) => <li key={x}><button type="button" role="checkbox" aria-checked={m.includes(i)} onClick={() => muda(i)} className="flex w-full items-start gap-3.5 rounded-lg py-2 text-left"><span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border-2 border-[#12131a] ${m.includes(i) ? "bg-[#12131a] text-white" : ""}`}>{m.includes(i) && <Check className="size-4" strokeWidth={3} />}</span><span className={m.includes(i) ? "line-through opacity-70" : ""}>{x}</span></button></li>)}</ul><p className="mt-4 text-[15.5px]" role="status">{m.length === itens.length ? "Tudo certo. Atividade concluída." : `${m.length} de ${itens.length} conferidos`}</p></div>;
}
