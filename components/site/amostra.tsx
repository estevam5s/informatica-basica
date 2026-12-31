"use client";
import Link from "next/link";
import { useState } from "react";
import { MENSAGENS } from "@/lib/c/mensagens";
const L = ["filho", "banco-ok", "correio", "falsa-central"].map((x) => MENSAGENS.find((m) => m.id === x)!);
export function Amostra() {
  const [i, setI] = useState(0), [r, setR] = useState<boolean | null>(null), m = L[i];
  return <div className="mx-auto mt-12 max-w-[820px] rounded-[28px] bg-white p-[clamp(24px,4vw,56px)] shadow-[0_24px_60px_rgb(160_80_40/.15)]"><p className="flex justify-between gap-4 font-semibold text-black"><span>{m.de}</span><span className="font-normal text-[#515151]">{m.meio}</span></p><p className="mt-4 rounded-[22px] rounded-tl-md bg-[#ecf0ee] p-6 text-[20px] leading-relaxed text-[#12131a] [overflow-wrap:anywhere]">{m.texto}</p>
    {r === null ? <div className="mt-7 flex flex-wrap gap-3"><button type="button" className="abrir !bg-[#ff9960]" onClick={() => setR(true)}>É golpe</button><button type="button" className="abrir !bg-[#ecf0ee]" onClick={() => setR(false)}>Parece normal</button></div> : <div role="status" className="mt-7"><p className="text-[24px] font-bold text-black">{r === m.golpe ? "Isso." : "Quase."} {m.golpe ? "É golpe." : "Esta é normal."}</p><ul className="mt-3 grid list-disc gap-2 pl-5">{m.sinais.map((x) => <li key={x}>{x}</li>)}</ul><p className="mt-4"><b className="text-black">O que fazer:</b> {m.faca}</p><div className="mt-7 flex flex-wrap items-center gap-6">{i < L.length - 1 ? <button type="button" className="abrir !bg-[#2f5a4f] !text-white" onClick={() => { setI(i + 1); setR(null); }}>Próxima</button> : <Link href="/painel/golpe" className="abrir !bg-[#2f5a4f] !text-white">Ver as {MENSAGENS.length}</Link>}</div></div>}</div>;
}
