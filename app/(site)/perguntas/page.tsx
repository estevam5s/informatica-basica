import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { Falar } from "@/components/site/falar";
import { Cabeca, Faixa } from "@/components/site/pecas";
import { PERGUNTAS } from "@/lib/c/site";
export const metadata: Metadata = { title: "Perguntas comuns", description: "Por onde começar, computador lento, arquivo apagado, Windows 10 e dúvidas sobre o site.", alternates: { canonical: "/perguntas" } };
export default function Pagina() { const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: PERGUNTAS.flatMap((g) => g.itens).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }; return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /><Faixa titulo="Perguntas">Se a sua não estiver aqui, mande pelo chat.</Faixa><section className="secao"><div className="dentro grid gap-[clamp(56px,7vw,100px)]">{PERGUNTAS.map((g, i) => <div key={g.grupo} className="grid gap-8 lg:grid-cols-[380px_1fr]"><Cabeca sobre={`Parte ${i + 1}`}>{g.grupo}</Cabeca><div>{g.itens.map(([q, a], k) => <details key={q} className="acorda" open={!i && !k}><summary>{q}<i aria-hidden><Plus className="size-5" /></i></summary><p>{a}</p></details>)}</div></div>)}<div><Falar className="abrir !bg-[#ff9960]">Perguntar no chat</Falar></div></div></section></>; }
