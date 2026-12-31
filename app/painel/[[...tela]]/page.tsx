import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { TELAS } from "@/lib/telas";
import { Preferencias } from "@/components/preferencias";
import { Ajustes, Caderno, Progresso, Relatorio, Visao } from "@/components/telas/comeco";
import { Atalhos, Digitacao, Mouse, Pastas, Pecas } from "@/components/telas/treinar";
import { Curriculo, Orcamento, Planilha, Slides, Texto } from "@/components/telas/programas";
import { Endereco, Golpe, Medidas, Senha } from "@/components/telas/internet";
import { Aulas, Cartoes, Exercicios, Simulado } from "@/components/telas/praticar";
type P = { params: Promise<{ tela?: string[] }> };
const T: Record<string, React.ComponentType> = { "": Visao, progresso: Progresso, caderno: Caderno, digitacao: Digitacao, mouse: Mouse, atalhos: Atalhos, pastas: Pastas, pecas: Pecas, planilha: Planilha, texto: Texto, slides: Slides, curriculo: Curriculo, orcamento: Orcamento, golpe: Golpe, endereco: Endereco, senha: Senha, medidas: Medidas, aulas: Aulas, exercicios: Exercicios, cartoes: Cartoes, simulado: Simulado, relatorio: Relatorio };
export async function generateMetadata({ params }: P): Promise<Metadata> { const k = (await params).tela?.join("/"); return { title: TELAS.find((t) => t.href === `/painel${k ? `/${k}` : ""}`)?.nome }; }
export default async function Pagina({ params }: P) {
  const k = (await params).tela?.join("/") ?? "", c = await cookies(); if (k === "ajustes") return <Ajustes preferencias={<Preferencias tema={c.get("ib_tema")?.value === "escuro" ? "escuro" : "claro"} fixo={c.get("ib_menu")?.value === "fixo"} />} />;
  if (!Object.hasOwn(T, k)) notFound(); const X = T[k]; return <Suspense><X /></Suspense>;
}
