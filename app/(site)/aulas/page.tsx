import type { Metadata } from "next";
import { CartaoAula, Chamada } from "@/components/site/cartoes";
import { Composicao } from "@/components/site/arte";
import { Cabeca, Faixa } from "@/components/site/pecas";
import { AULAS, BLOCOS } from "@/lib/c/aulas";
export const metadata: Metadata = { title: "Aulas de informática básica", description: "Dezoito aulas curtas e gratuitas: computador, mouse, internet, e-mail, segurança, Word, Excel, PowerPoint, currículo e gov.br.", alternates: { canonical: "/aulas" } };
export default function Pagina() { return <><Faixa titulo="Aulas">Dezoito aulas de dez a dezesseis minutos. Todas terminam em uma tarefa.</Faixa>{BLOCOS.map((b, i) => <section key={b.id} id={b.id} className={`secao scroll-mt-10 ${i % 2 ? "bg-[#ecf0ee]" : ""}`}><div className="dentro"><div className="flex items-end justify-between gap-10"><Cabeca sobre={`Bloco ${i + 1}`} texto={b.frase}>{b.nome}</Cabeca><Composicao id={b.id} className="w-[190px] shrink-0 max-md:hidden" /></div><div className={`mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3 ${i % 2 ? "" : "[&_.aula]:shadow-[0_0_0_1px_#dde4e0]"}`} data-fila>{AULAS.filter((a) => a.bloco === b.nome).map((a) => <CartaoAula key={a.id} a={a} />)}</div></div></section>)}<div className="pt-[clamp(76px,9vw,130px)]"><Chamada /></div></>; }
