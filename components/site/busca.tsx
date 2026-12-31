"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { procurar } from "@/lib/c/busca";
/** No lugar da newsletter do modelo: procura em aulas, atividades, telas e palavras. */
export function Busca() {
  const [q, setQ] = useState(""), r = useRouter(), l = procurar(q);
  return <form role="search" className="relative w-full max-w-[540px] flex-1" onSubmit={(e) => { e.preventDefault(); if (l[0]) { r.push(l[0].h); setQ(""); } }}><div className="flex rounded-lg border border-white/70 p-1.5"><input aria-label="Procurar no site" className="h-12 min-w-0 flex-1 bg-transparent px-4 text-white outline-none placeholder:text-white/60" value={q} onChange={(e) => setQ(e.target.value)} placeholder="planilha, senha, currículo" autoComplete="off" /><button className="h-12 shrink-0 rounded-md bg-[#ff9960] px-5 font-semibold text-[#12131a] hover:bg-[#ffb184]">Procurar</button></div>
    {q.trim().length > 1 && <ul className="absolute inset-x-0 bottom-full z-10 mb-2 overflow-hidden rounded-xl bg-white p-1.5 text-[#12131a] shadow-2xl" aria-live="polite">{l.length ? l.map((x) => <li key={x.h + x.t}><Link href={x.h} onClick={() => setQ("")} className="flex items-baseline justify-between gap-4 rounded-lg px-3.5 py-2.5 !text-[#12131a] hover:bg-[#ecf0ee]"><b className="font-semibold">{x.t}</b><span className="shrink-0 text-[13px] text-[#515151]">{x.q}</span></Link></li>) : <li className="px-3.5 py-3">Nada com essas palavras. Tente uma só.</li>}</ul>}</form>;
}
