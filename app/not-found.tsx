import type { Metadata } from "next";
import { Topo } from "@/components/site/topo";
import { Botao, Rodape } from "@/components/site/pecas";
import { Painel } from "@/components/site/arte";
export const metadata: Metadata = { title: "Página não encontrada" };
export default function NaoAchou() { return <div className="site"><Topo /><main id="conteudo"><section className="escuro overflow-clip pt-[90px]"><div className="dentro grid min-h-[72vh] items-center gap-12 md:grid-cols-[1.3fr_.8fr]"><div className="py-16"><p className="etiqueta">Erro 404</p><h1 className="h1">Este arquivo não está nesta pasta</h1><p className="mb-10 mt-6 max-w-[46ch] text-[20px]">O endereço mudou ou foi digitado com erro. Confira letra por letra ou volte ao começo.</p><div className="flex flex-wrap gap-4"><Botao href="/">Voltar ao início</Botao><Botao href="/aulas" cor="branco">Ver as aulas</Botao></div></div><Painel className="w-full max-w-[430px] self-end max-md:hidden" /></div></section></main><Rodape /></div>; }
