import type { Metadata } from "next";
import { Chamada, Pilula } from "@/components/site/cartoes";
import { Faixa } from "@/components/site/pecas";
import { ATIVIDADES } from "@/lib/c/atividades";
export const metadata: Metadata = { title: "Atividades práticas", description: "Dez atividades de informática com passo a passo e lista para conferir: currículo, orçamento, pastas, e-mail, slides e segurança.", alternates: { canonical: "/atividades" } };
export default function Pagina() { return <><Faixa titulo="Atividades">Dez tarefas de verdade, com passo a passo e uma lista para conferir no fim.</Faixa><section className="secao bg-[#ffe9e0]"><div className="dentro grid gap-x-12 gap-y-9 xl:grid-cols-2" data-fila>{ATIVIDADES.map((a) => <Pilula key={a.id} a={a} />)}</div></section><div className="pt-[clamp(76px,9vw,130px)]"><Chamada titulo="Prefere no papel?" texto="Duas apostilas em PDF, prontas para imprimir e levar à sala." href="/materiais" botao="Ver as apostilas" /></div></>; }
