import type { Metadata } from "next";
import Link from "next/link";
import { FileDown } from "lucide-react";
import { Chamada } from "@/components/site/cartoes";
import { Faixa } from "@/components/site/pecas";
import { APOSTILAS } from "@/lib/c/site";
export const metadata: Metadata = { title: "Apostilas em PDF", description: "Duas apostilas gratuitas de informática básica em PDF: introdução à informática e Windows básico.", alternates: { canonical: "/materiais" } };
export default function Pagina() { return <><Faixa titulo="Apostilas em PDF">As apostilas originais do projeto, para imprimir ou ler sem internet.</Faixa><section className="secao"><div className="dentro grid gap-8 md:grid-cols-2" data-fila>{APOSTILAS.map((a, i) => <div key={a.arq} className="flex flex-col rounded-2xl p-[clamp(26px,3vw,44px)]" style={{ background: ["#ffebc0", "#b9efec", "#f0c8f5", "#e2f8cb"][i] }}><FileDown className="size-12 text-[#12131a]" strokeWidth={1.3} aria-hidden /><h2 className="h2 mt-6 !text-[32px]">{a.t}</h2><p className="mt-3 max-w-[44ch] text-[#2f3532]">{a.p}</p><p className="mt-4 text-[16px] text-[#2f3532]">{a.pags} páginas, {a.kb} KB. Relacionada à <Link className="elo" href={`/aulas/${a.aula}`}>aula no site</Link>.</p><div className="mt-8"><a className="abrir !bg-[#12131a] !text-white hover:!bg-[#2f5a4f]" href={`/materiais/${a.arq}`} download>Baixar o PDF</a></div></div>)}</div></section><Chamada titulo="Currículo e orçamento" texto="Essas duas atividades você faz direto no painel e salva em PDF." href="/painel/curriculo" botao="Montar o currículo" /></>; }
