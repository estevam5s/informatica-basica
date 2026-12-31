import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, Clock, MessageCircle } from "lucide-react";
import { Simbolo } from "../marca";
import { Azulejos, Pilha } from "./arte";
import { Busca } from "./busca";
import { Falar } from "./falar";
import { MENU, SITE } from "@/lib/c/site";
import { LEGAL } from "@/lib/legal";
import FOTOS from "@/lib/fotos.json";
export type Foto = { id: string; alt: string; autor: string; lic: string; licurl: string; pag: string; w: number; h: number };
export const FOTO = Object.fromEntries((FOTOS as Foto[]).map((f) => [f.id, f])) as Record<string, Foto>;
export function Img({ id, className, topo }: { id: string; className?: string; topo?: boolean }) { const f = FOTO[id]; return <img src={`/fotos/${id}.webp`} alt={f.alt} width={f.w} height={f.h} className={className} loading={topo ? "eager" : "lazy"} fetchPriority={topo ? "high" : undefined} decoding="async" />; }
export function Botao({ href, children, cor = "laranja" }: { href: string; children: ReactNode; cor?: "laranja" | "mata" | "branco" }) { const d = <><span>{children}</span><i aria-hidden><ArrowUpRight strokeWidth={2.2} /></i></>; return href.startsWith("http") || href.endsWith(".pdf") ? <a className="bt" data-cor={cor} href={href}>{d}</a> : <Link className="bt" data-cor={cor} href={href}>{d}</Link>; }
export const Etiqueta = ({ children }: { children: ReactNode }) => <p className="etiqueta" data-lado>{children}</p>;
/** Título com o começo em cinza, como no modelo. */
export function Cabeca({ sobre, cinza, children, texto, centro }: { sobre: string; cinza?: string; children: string; texto?: ReactNode; centro?: boolean }) { return <div className={centro ? "mx-auto flex max-w-[860px] flex-col items-center text-center" : ""}><Etiqueta>{sobre}</Etiqueta><h2 className="h2" data-letras>{cinza && <span className="text-[#6b6b6b]">{cinza} </span>}{children}</h2>{texto && <p className="mt-4 max-w-[60ch]" data-sobe>{texto}</p>}</div>; }
export function Faixa({ titulo, children, trilha = [] }: { titulo: string; children?: ReactNode; trilha?: [string, string][] }) {
  return <section className="escuro faixa"><div className="dentro relative z-[1] grid items-end gap-10 pb-20 pt-16 lg:grid-cols-[1fr_360px]"><div><nav aria-label="Você está em" className="migalha"><Link href="/">Início</Link>{trilha.map(([n, h]) => <span key={h}><Link href={h}>{n}</Link></span>)}<span aria-current="page">{titulo.length > 36 ? `${titulo.slice(0, 35)}…` : titulo}</span></nav><h1 className="h1 mt-5" data-letras>{titulo}</h1>{children && <p className="mt-5 max-w-[56ch] text-[19px] text-white/80" data-sobe>{children}</p>}</div></div><Azulejos className="azulejos" /></section>;
}
export function Rodape() {
  return <footer className="rodape"><div className="dentro grid gap-14 pb-16 pt-24 lg:grid-cols-[330px_1fr]">
    <div><Link href="/" className="marca text-white"><Simbolo className="size-11" cor="#fff" /><span>Informática<br />Básica</span></Link><Pilha className="mt-14 w-[230px] max-lg:hidden" /></div>
    <div><div className="flex flex-wrap items-center gap-x-10 gap-y-6 border-b border-white/25 pb-14"><p className="text-[34px] font-semibold leading-[1.12] tracking-[-0.02em] text-white">O que você<br />quer aprender?</p><Busca /></div>
      <div className="grid gap-12 pt-12 sm:grid-cols-2 xl:grid-cols-4">
        <div><h2>Páginas</h2><ul>{MENU.map(([n, h]) => <li key={h}><Link href={h}>{n}</Link></li>)}</ul></div>
        <div><h2>Documentos</h2><ul data-ponto>{Object.entries(LEGAL).map(([k, d]) => <li key={k}><Link href={`/legal/${k}`}>{d.titulo}</Link></li>)}</ul></div>
        <div><h2>Outros projetos do LTD</h2><ul data-ponto>{([["LTD Estácio", SITE.ltd], ["Química para Todos", "https://quimica.ltdestacio.com.br"], ["MathLearn", "https://matematica.ltdestacio.com.br"], ["Proteja seu Idoso", "https://idoso.ltdestacio.com.br"], ["DataScience Pro", "https://dados.ltdestacio.com.br"]] as const).map(([n, h]) => <li key={h}><a href={h}>{n}</a></li>)}</ul></div>
        <div><h2>Fale com a gente</h2><ul><li className="flex gap-3"><MessageCircle className="mt-1 size-4 shrink-0 text-[#4ad2cc]" aria-hidden /><Falar className="text-left hover:text-white">Chat no canto da tela</Falar></li><li className="flex gap-3"><Clock className="mt-1 size-4 shrink-0 text-[#4ad2cc]" aria-hidden />Resposta em dias úteis</li><li className="flex gap-3"><ArrowUpRight className="mt-1 size-4 shrink-0 text-[#4ad2cc]" aria-hidden /><a href={SITE.repo}>Código no GitHub</a></li></ul></div>
      </div></div></div>
    <div className="border-t border-white/20"><div className="dentro flex flex-wrap justify-between gap-4 py-7 text-[15px]"><p>LTD Estácio, Florianópolis, 2026</p><p className="flex gap-7 pr-16"><Link href="/legal">Termos e privacidade</Link><Link href="/painel">Abrir o painel</Link></p></div></div></footer>;
}
