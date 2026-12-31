import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TriangleAlert } from "lucide-react";
import { CartaoAula } from "@/components/site/cartoes";
import { Botao, Faixa, Img } from "@/components/site/pecas";
import { AULAS } from "@/lib/c/aulas";
import { ATIVIDADES } from "@/lib/c/atividades";
import { SITE } from "@/lib/c/site";
type P = { params: Promise<{ id: string }> };
export const dynamicParams = false; export const generateStaticParams = () => AULAS.map((a) => ({ id: a.id }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { id } = await params, b = AULAS.find((x) => x.id === id); return b ? { title: b.titulo, description: b.resumo, alternates: { canonical: `/aulas/${id}` } } : {}; }
export default async function Pagina({ params }: P) {
  const { id } = await params, a = AULAS.find((x) => x.id === id); if (!a) notFound(); const i = AULAS.indexOf(a), prox = [1, 2, 3].map((k) => AULAS[(i + k) % AULAS.length]), at = ATIVIDADES.filter((x) => x.aula === id);
  const ld = { "@context": "https://schema.org", "@type": "LearningResource", name: a.titulo, description: a.resumo, inLanguage: "pt-BR", isAccessibleForFree: true, timeRequired: `PT${a.min}M`, url: `${SITE.url}/aulas/${a.id}`, provider: { "@type": "Organization", name: "LTD Estácio", url: SITE.ltd } };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /><Faixa titulo={a.titulo} trilha={[["Aulas", "/aulas"]]}>{a.resumo} Leva uns {a.min} minutos.</Faixa>
    <section className="secao"><div className="dentro grid gap-[clamp(40px,5vw,80px)] lg:grid-cols-[1fr_390px]"><div><Img id={a.foto} topo className="mb-12 aspect-[2] w-full rounded-2xl object-cover" /><article className="prosa">{a.partes.map((p) => <section key={p.t}><h2>{p.t}</h2>{p.p.map((x) => <p key={x}>{x}</p>)}</section>)}</article>
      <div className="mt-10 flex max-w-[74ch] gap-5 rounded-xl bg-[#fdeae7] p-7" data-sobe><TriangleAlert className="mt-1 size-8 shrink-0 text-[#c4402f]" aria-hidden /><div><h2 className="h3">Erro comum</h2><p className="mt-1.5 text-[#3c2a27]">{a.erro}</p></div></div></div>
      <aside className="grid content-start gap-7"><div className="rounded-xl bg-[#c3f58f] p-8 text-[#1c2b12]"><h2 className="h3 !text-[26px]">{a.faca.t}</h2><ol className="mt-5 grid gap-4">{a.faca.p.map((x, k) => <li key={x} className="flex gap-4"><b className="grid size-8 shrink-0 place-items-center rounded-full bg-[#12131a] text-[15px] text-white">{k + 1}</b>{x}</li>)}</ol><div className="mt-7"><Botao href={a.tela[0]} cor="mata">{a.tela[1]}</Botao></div></div>
        <div className="rounded-xl bg-[#ecf0ee] p-8"><h2 className="h3">Palavras desta aula</h2><dl className="mt-5 grid gap-4">{a.termos.map(([t, d]) => <div key={t}><dt className="font-semibold text-black">{t}</dt><dd className="text-[16.5px] leading-normal">{d}</dd></div>)}</dl></div>
        {at.length > 0 && <div className="rounded-xl bg-[#ffe9e0] p-8"><h2 className="h3">Para fazer depois</h2><ul className="mt-4 grid gap-3">{at.map((x) => <li key={x.id}><Link className="elo" href={`/atividades/${x.id}`}>{x.titulo}</Link></li>)}</ul></div>}</aside></div></section>
    <section className="secao bg-[#ecf0ee]"><div className="dentro"><h2 className="h2" data-letras>Continue por aqui</h2><div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3" data-fila>{prox.map((x) => <CartaoAula key={x.id} a={x} />)}</div></div></section></>;
}
