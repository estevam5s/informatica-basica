"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { GLOSSARIO, semAcento } from "@/lib/c/glossario";
const G = ["Todas", ...new Set(GLOSSARIO.map((x) => x[1]))], ORD = [...GLOSSARIO].sort((a, b) => a[0].localeCompare(b[0], "pt-BR"));
export function Lista() {
  const q0 = useSearchParams().get("q") ?? "", [q, setQ] = useState(q0), [g, setG] = useState("Todas"), l = ORD.filter((x) => (g === "Todas" || x[1] === g) && (semAcento(x[0]).includes(semAcento(q.trim())) || semAcento(x[2]).includes(semAcento(q.trim()))));
  useEffect(() => setQ(q0), [q0]);
  return <><div className="flex flex-wrap items-center gap-3"><input type="search" aria-label="Procurar uma palavra" placeholder="Procurar uma palavra" className="h-14 min-w-0 flex-1 basis-[280px] rounded-full border border-[#b9c5c0] px-6 text-black outline-none focus:border-[#2f5a4f]" value={q} onChange={(e) => setQ(e.target.value)} />{G.map((x) => <button key={x} type="button" aria-pressed={x === g} onClick={() => setG(x)} className="h-12 rounded-full bg-[#ecf0ee] px-5 font-medium text-[#12131a] transition hover:bg-[#dbe3df] aria-pressed:bg-[#2f5a4f] aria-pressed:text-white">{x}</button>)}</div>
    <p className="mt-8" role="status">{l.length} {l.length === 1 ? "palavra" : "palavras"}</p><dl className="mt-5 grid gap-x-14 md:grid-cols-2 xl:grid-cols-3">{l.map(([t, k, d]) => <div key={t} className="border-t border-[#d3dbd7] py-6"><dt className="flex items-baseline justify-between gap-3"><b className="h3">{t}</b><span className="text-[14.5px]">{k}</span></dt><dd className="mt-2 leading-normal">{d}</dd></div>)}</dl></>;
}
