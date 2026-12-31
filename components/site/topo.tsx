"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Simbolo } from "../marca";
import { Falar } from "./falar";
import { MENU, SITE } from "@/lib/c/site";
import { AULAS, BLOCOS } from "@/lib/c/aulas";
const PRINC: [string, string, [string, string][]?][] = [["Início", "/"], ["Aulas", "/aulas", BLOCOS.map((b) => [b.nome, `/aulas#${b.id}`])], ["Praticar", "/atividades", [["Atividades", "/atividades"], ["Ferramentas do painel", "/ferramentas"], ["Atalhos de teclado", "/atalhos"], ["Apostilas em PDF", "/materiais"]]], ["Segurança", "/seguranca"], ["Ajuda", "/perguntas", [["Perguntas", "/perguntas"], ["Glossário", "/glossario"], ["O projeto", "/projeto"], ["Contato", "/contato"]]]];
export function Topo() {
  const rota = usePathname(), g = useRef<HTMLDialogElement>(null), [rolou, setRolou] = useState(false);
  useEffect(() => { const f = () => setRolou(scrollY > 220); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => { g.current?.close(); }, [rota]);
  const aqui = (h: string) => (h === "/" ? rota === "/" : rota.startsWith(h));
  return <><div className="barra-topo"><div><p><span>{AULAS.length} aulas gratuitas</span><span>Sem cadastro</span><span>LTD Estácio, Florianópolis</span></p><p><Falar className="hover:text-[#2f5a4f]">Falar no chat</Falar><a href={SITE.repo}>GitHub</a><a href={SITE.ltd}>Site do LTD</a></p></div></div>
    <header className="topo" data-rolou={rolou || undefined}><div><Link href="/" className="marca" aria-label="Informática Básica, início"><Simbolo className="size-10" cor="#fff" /><span>Informática Básica</span></Link>
      <nav aria-label="Principal"><ul>{PRINC.map(([n, h, sub]) => <li key={n}><Link href={h} aria-current={aqui(h) || sub?.some((s) => aqui(s[1])) ? "page" : undefined}>{n}{sub && <ChevronDown className="size-4" strokeWidth={2.6} aria-hidden />}</Link>{sub && <ul>{sub.map(([a, b]) => <li key={b}><Link href={b}>{a}</Link></li>)}</ul>}</li>)}</ul></nav>
      <div className="flex items-center gap-3"><Link href="/painel" className="abrir">Abrir o painel</Link><button type="button" className="so-gaveta grid size-11 place-items-center rounded-full bg-white text-[#12131a]" onClick={() => g.current?.showModal()} aria-label="Abrir o menu"><Menu className="size-5" /></button></div></div>
      <dialog ref={g} className="gaveta" aria-label="Menu" onClick={(e) => e.target === g.current && g.current?.close()}><div className="mb-6 flex items-center justify-between"><span className="marca"><Simbolo className="size-9" cor="#fff" /><span>Informática Básica</span></span><button type="button" onClick={() => g.current?.close()} aria-label="Fechar o menu" className="grid size-11 place-items-center rounded-full bg-white/10"><X className="size-5" /></button></div><ul className="mb-8">{MENU.map(([n, h, t]) => <li key={h}><Link href={h} aria-current={aqui(h) ? "page" : undefined}>{n}<small>{t}</small></Link></li>)}</ul><Link href="/painel" className="abrir !flex">Abrir o painel</Link></dialog></header></>;
}
