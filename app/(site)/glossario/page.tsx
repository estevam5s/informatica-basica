import type { Metadata } from "next";
import { Suspense } from "react";
import { Lista } from "@/components/site/lista";
import { Chamada } from "@/components/site/cartoes";
import { Faixa } from "@/components/site/pecas";
import { GLOSSARIO } from "@/lib/c/glossario";
export const metadata: Metadata = { title: "Glossário de informática", description: "As palavras da informática explicadas em uma frase: byte, nuvem, cookie, phishing, SSD, URL e muitas outras.", alternates: { canonical: "/glossario" } };
export default function Pagina() { return <><Faixa titulo="Glossário">{GLOSSARIO.length} palavras, uma frase para cada uma.</Faixa><section className="secao"><div className="dentro"><Suspense><Lista /></Suspense></div></section><Chamada titulo="Para não esquecer" texto="As mesmas palavras em cartões, que voltam no dia certo de rever." href="/painel/cartoes" botao="Abrir os cartões" /></>; }
