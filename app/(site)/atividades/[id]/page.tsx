import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Lightbulb } from "lucide-react";
import { Conferir } from "@/components/site/conferir";
import { Pilula } from "@/components/site/cartoes";
import { Botao, Faixa, Img } from "@/components/site/pecas";
import { ATIVIDADES } from "@/lib/c/atividades";
import { AULAS } from "@/lib/c/aulas";
type P = { params: Promise<{ id: string }> };
export const dynamicParams = false; export const generateStaticParams = () => ATIVIDADES.map((a) => ({ id: a.id }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { id } = await params, a = ATIVIDADES.find((x) => x.id === id); return a ? { title: a.titulo, description: `${a.resumo} Passo a passo, em ${a.min} minutos.`, alternates: { canonical: `/atividades/${id}` } } : {}; }
export default async function Pagina({ params }: P) {
  const { id } = await params, a = ATIVIDADES.find((x) => x.id === id); if (!a) notFound(); const i = ATIVIDADES.indexOf(a), au = AULAS.find((x) => x.id === a.aula)!;
  return <><Faixa titulo={a.titulo} trilha={[["Atividades", "/atividades"]]}>{a.resumo} Reserve {a.min} minutos.</Faixa>
    <section className="secao"><div className="dentro grid gap-[clamp(40px,5vw,80px)] lg:grid-cols-[1fr_390px]"><div><h2 className="h2" data-letras>Passo a passo</h2><ol className="mt-9 grid gap-5" data-fila>{a.passos.map((x, k) => <li key={x} className="flex items-center gap-6 rounded-xl border border-[#dde4e0] p-6 text-[19px] text-[#22282a]"><b className="grid size-14 shrink-0 place-items-center text-[24px] font-bold text-black" style={{ background: ["#ffd988", "#b9efec", "#f0c8f5", "#c3f58f", "#f9c6c0"][k % 5], borderRadius: k % 2 ? "100% 0 0 0" : "0 100% 0 0" }}>{k + 1}</b>{x}</li>)}</ol><p className="mt-9 flex max-w-[74ch] gap-5 rounded-xl bg-[#fff1cf] p-7 text-[#3b2f10]"><Lightbulb className="mt-1 size-7 shrink-0" aria-hidden />{a.dica}</p></div>
      <aside className="grid content-start gap-7"><Img id={a.foto} topo className="aspect-[1.35] w-full rounded-xl object-cover" /><div className="rounded-xl bg-[#ecf0ee] p-8"><h2 className="h3">Tenha à mão</h2><ul className="mt-4 grid list-disc gap-2 pl-5">{a.precisa.map((x) => <li key={x}>{x}</li>)}</ul></div><Conferir id={a.id} itens={a.pronto} /><div className="grid justify-items-start gap-4">{a.tela && <Botao href={a.tela[0]}>{a.tela[1]}</Botao>}<Botao href={`/aulas/${au.id}`} cor="mata">{`Aula: ${au.titulo.length > 24 ? "ler antes" : au.titulo}`}</Botao></div></aside></div></section>
    <section className="secao bg-[#ffe9e0]"><div className="dentro"><h2 className="h2" data-letras>Outras atividades</h2><div className="mt-10 grid gap-x-12 gap-y-9 xl:grid-cols-2" data-fila>{[1, 2].map((k) => ATIVIDADES[(i + k) % ATIVIDADES.length]).map((x) => <Pilula key={x.id} a={x} />)}</div></div></section></>;
}
