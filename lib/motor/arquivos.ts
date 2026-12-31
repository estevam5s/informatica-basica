/** Um computador de treino: pastas, arquivos, área de transferência e lixeira. Nada aqui toca nos arquivos de verdade. */
export type Item = { id: string; nome: string; tipo: "pasta" | "arquivo"; pai: string; kb?: number; de?: string };
export type Disco = { itens: Item[]; n: number; copia: { id: string; corta: boolean } | null };
export const RAIZ = "raiz", LIXO = "lixo";
export const inicio = (): Disco => ({ n: 100, copia: null, itens: [
  { id: "doc", nome: "Documentos", tipo: "pasta", pai: RAIZ }, { id: "img", nome: "Imagens", tipo: "pasta", pai: RAIZ }, { id: "dow", nome: "Downloads", tipo: "pasta", pai: RAIZ }, { id: "a1", nome: "curriculo.docx", tipo: "arquivo", pai: "dow", kb: 48 }, { id: "a2", nome: "foto da praia.jpg", tipo: "arquivo", pai: "dow", kb: 2900 }, { id: "a3", nome: "conta de luz.pdf", tipo: "arquivo", pai: "dow", kb: 210 }, { id: "a4", nome: "instalador antigo.exe", tipo: "arquivo", pai: "dow", kb: 84000 }, { id: "a5", nome: "Documento1.docx", tipo: "arquivo", pai: "doc", kb: 31 }, { id: "a6", nome: "gastos.xlsx", tipo: "arquivo", pai: "doc", kb: 19 } ] });
export const filhos = (d: Disco, p: string) => d.itens.filter((x) => x.pai === p).sort((a, b) => (a.tipo === b.tipo ? a.nome.localeCompare(b.nome, "pt-BR", { numeric: true }) : a.tipo === "pasta" ? -1 : 1));
export const acha = (d: Disco, id: string) => d.itens.find((x) => x.id === id);
export function trilha(d: Disco, id: string): Item[] { const x = acha(d, id); return x ? [...trilha(d, x.pai), x] : []; }
export const dentro = (d: Disco, id: string, pasta: string): boolean => id === pasta || (acha(d, id) ? dentro(d, acha(d, id)!.pai, pasta) : false);
export const erroNome = (d: Disco, nome: string, pai: string, id?: string): string | null => (!nome.trim() ? "Escreva um nome." : /[\\/:*?"<>|]/.test(nome) ? 'Um nome não pode ter \\ / : * ? " < > |' : d.itens.some((x) => x.pai === pai && x.id !== id && x.nome.toLowerCase() === nome.trim().toLowerCase()) ? "Já existe um item com esse nome aqui." : null);
export function livre(d: Disco, nome: string, pai: string) { if (!erroNome(d, nome, pai)) return nome; const m = /^(.*?)(\.[^.]+)?$/.exec(nome)!; for (let i = 1; ; i++) { const t = `${m[1]} (${i})${m[2] ?? ""}`; if (!erroNome(d, t, pai)) return t; } }
const novo = (d: Disco, x: Omit<Item, "id">): Disco => ({ ...d, n: d.n + 1, itens: [...d.itens, { ...x, id: `n${d.n}` }] });
export const criarPasta = (d: Disco, pai: string, nome = "Nova pasta") => novo(d, { nome: livre(d, nome, pai), tipo: "pasta", pai });
export const renomear = (d: Disco, id: string, nome: string): Disco => ({ ...d, itens: d.itens.map((x) => (x.id === id ? { ...x, nome: nome.trim() } : x)) });
export const mover = (d: Disco, id: string, pai: string): Disco => (dentro(d, pai, id) || acha(d, id)?.pai === pai ? d : { ...d, itens: d.itens.map((x) => (x.id === id ? { ...x, nome: livre({ ...d, itens: d.itens.filter((y) => y.id !== id) }, x.nome, pai), pai } : x)) });
export function copiar(d: Disco, id: string, pai: string): Disco { if (dentro(d, pai, id)) return d; const x = acha(d, id)!, r = novo(d, { ...x, nome: livre(d, x.nome, pai), pai }), nid = `n${d.n}`; return filhos(d, id).reduce((q, f) => copiar(q, f.id, nid), r); }
export const colar = (d: Disco, pai: string): Disco => { if (!d.copia || !acha(d, d.copia.id)) return d; return d.copia.corta ? { ...mover(d, d.copia.id, pai), copia: null } : copiar(d, d.copia.id, pai); };
export const jogar = (d: Disco, id: string): Disco => ({ ...d, itens: d.itens.map((x) => (x.id === id ? { ...x, de: x.pai, pai: LIXO } : x)) });
export const restaurar = (d: Disco, id: string): Disco => { const x = acha(d, id)!, p = x.de && (x.de === RAIZ || (acha(d, x.de) && !dentro(d, x.de, LIXO))) ? x.de : RAIZ; return { ...d, itens: d.itens.map((y) => (y.id === id ? { ...y, pai: p, de: undefined, nome: livre({ ...d, itens: d.itens.filter((z) => z.id !== id) }, y.nome, p) } : y)) }; };
export const apagarTudo = (d: Disco): Disco => ({ ...d, itens: d.itens.filter((x) => !dentro(d, x.id, LIXO)) });
const em = (d: Disco, nome: RegExp, pasta: string) => d.itens.some((x) => nome.test(x.nome) && x.pai !== LIXO && acha(d, x.pai)?.nome.toLowerCase() === pasta.toLowerCase());
export const MISSOES: { t: string; dica: string; ok: (d: Disco) => boolean }[] = [
  { t: "Crie uma pasta chamada Contas dentro de Documentos", dica: "Abra Documentos, toque em Nova pasta e escreva Contas.", ok: (d) => d.itens.some((x) => x.tipo === "pasta" && x.nome.toLowerCase() === "contas" && x.pai === "doc") },
  { t: "Mova conta de luz.pdf de Downloads para Contas", dica: "Selecione o arquivo, Recortar, abra Contas e Colar.", ok: (d) => em(d, /^conta de luz\.pdf$/i, "Contas") && !em(d, /^conta de luz\.pdf$/i, "Downloads") },
  { t: "Copie foto da praia.jpg para Imagens, sem tirar de Downloads", dica: "Copiar deixa o original no lugar. Recortar leva embora.", ok: (d) => em(d, /^foto da praia\.jpg$/i, "Imagens") && em(d, /^foto da praia\.jpg$/i, "Downloads") },
  { t: "Troque o nome de Documento1.docx para um nome que explique o conteúdo", dica: "Selecione, toque em Renomear e mantenha o final .docx.", ok: (d) => { const x = acha(d, "a5"); return !!x && x.pai !== LIXO && !/^documento\s*\d*\.docx$/i.test(x.nome) && /^.{4,}\.docx$/i.test(x.nome); } },
  { t: "Jogue instalador antigo.exe na Lixeira e esvazie", dica: "Excluir manda para a Lixeira. O espaço só volta quando ela é esvaziada.", ok: (d) => !d.itens.some((x) => x.id === "a4" || x.pai === LIXO) },
];
