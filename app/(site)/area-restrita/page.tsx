import type { Metadata } from "next";
import { Falar } from "@/components/site/falar";
import { Botao, Faixa } from "@/components/site/pecas";
export const metadata: Metadata = { title: "Área restrita", robots: { index: false, follow: false } };
export default function Pagina() { return <><Faixa titulo="Área restrita">As atividades do programa socioeducativo são entregues pela coordenação e não ficam abertas neste site.</Faixa><section className="secao"><div className="dentro"><p className="max-w-[60ch]">Se você faz parte do programa, peça o material à sua coordenação. As aulas e as atividades gerais estão abertas para todos.</p><div className="mt-9 flex flex-wrap items-center gap-4"><Botao href="/aulas">Ver as aulas abertas</Botao><Falar className="abrir !bg-[#ecf0ee]">Falar no chat</Falar></div></div></section></>; }
