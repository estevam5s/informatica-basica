import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { Chamada } from "@/components/site/cartoes";
import { Amostra } from "@/components/site/amostra";
import { Cabeca, Faixa, Img } from "@/components/site/pecas";
import { CUIDADOS, SOCORRO } from "@/lib/c/site";
export const metadata: Metadata = { title: "Segurança: senhas e golpes", description: "Como criar uma senha forte, reconhecer golpe por mensagem e o que fazer se fez um Pix para golpista, perdeu o celular ou teve o WhatsApp invadido.", alternates: { canonical: "/seguranca" } };
export default function Pagina() { return <><Faixa titulo="Segurança">O golpe funciona com pressa. Aqui você treina a parar, conferir e resolver.</Faixa>
  <section className="secao"><div className="dentro grid gap-[clamp(40px,6vw,90px)] lg:grid-cols-[.85fr_1.15fr]"><div><Cabeca sobre="Já aconteceu?" texto="Abra o seu caso. Os passos estão na ordem em que devem ser feitos.">Primeiro socorro digital</Cabeca><Img id="cadeado" className="mt-10 aspect-[1.3] w-full rounded-2xl object-cover" topo /></div><div>{SOCORRO.map((s, i) => <details key={s.t} className="acorda" open={!i}><summary>{s.t}<i aria-hidden><Plus className="size-5" /></i></summary><ol className="grid list-decimal gap-3 pb-8 pl-6">{s.p.map((x) => <li key={x}>{x}</li>)}</ol></details>)}</div></div></section>
  <section className="secao bg-[#ffe9e0]"><div className="dentro"><Cabeca centro sobre="Treine agora" texto="Mensagem escrita para este site, com nomes e números inventados.">É golpe ou não?</Cabeca><Amostra /></div></section>
  <section className="secao"><div className="dentro"><Cabeca sobre="Antes que aconteça">Seis cuidados que valem por muitos</Cabeca><div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3" data-fila>{CUIDADOS.map((c, i) => { const [b, d] = [["#ffebc0", "#ffd373"], ["#b9efec", "#4ad2cc"], ["#f0c8f5", "#dc93e6"], ["#e2f8cb", "#a9dd72"], ["#f9d3ce", "#f38073"], ["#ecf0ee", "#c2cecA"]][i]; return <div key={c.t} className="motivo !block" style={{ ["--b" as string]: b, ["--d" as string]: d }}><h3 className="h3">{c.t}</h3><p className="mt-2">{c.p}</p></div>; })}</div></div></section>
  <Chamada titulo="Sua senha aguenta quanto?" texto="Teste uma parecida e sorteie uma nova. Nada sai do seu aparelho." href="/painel/senha" botao="Testar" /></>; }
