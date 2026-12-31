import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Icone } from "@/components/icone";
import { Botao, Faixa } from "@/components/site/pecas";
import { GRUPOS, TELAS } from "@/lib/telas";
export const metadata: Metadata = { title: "Ferramentas do painel", description: "Planilha, editor de texto, slides, currículo, treino de digitação e mouse, teste de senha e mais. Gratuito, no navegador, sem cadastro.", alternates: { canonical: "/ferramentas" } };
const F = ["#ffebc0", "#b9efec", "#e2f8cb", "#f9d3ce", "#f0c8f5", "#ecf0ee"];
export default function Pagina() { return <><Faixa titulo="Ferramentas">São {TELAS.length} telas que funcionam no navegador. Nada para instalar e nenhuma conta para criar.</Faixa><section className="secao"><div className="dentro grid gap-[clamp(56px,6vw,90px)]">{GRUPOS.map((g, i) => <div key={g.id} id={g.id} className="scroll-mt-28"><h2 className="h2 !text-[36px]" data-letras>{g.grupo}</h2><p className="mt-2">{g.frase}</p><div className="grade mt-8" data-fila>{g.telas.map((t) => <Link key={t.href} href={t.href} className="cartao group" style={{ ["--b" as string]: F[i], borderColor: "transparent" }}><span className="flex justify-between"><span className="grid size-14 place-items-center rounded-full bg-white text-[#12131a]"><Icone nome={t.icone} className="size-6" strokeWidth={1.7} /></span><ArrowUpRight className="size-8 text-black/30 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-black" strokeWidth={1.5} aria-hidden /></span><b className="h3 mt-6">{t.nome}</b><span className="mt-1.5 text-[16.5px] leading-normal text-[#363c3a]">{t.texto}</span></Link>)}</div></div>)}<div><Botao href="/painel">Abrir o painel</Botao></div></div></section></>; }
