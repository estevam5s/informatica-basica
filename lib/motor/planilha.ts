/** Planilha pequena com as funções da aula, em português, como no Excel e no LibreOffice do Brasil. */
export type Valor = number | string | boolean | null;
export class Err { constructor(readonly t: string) {} toString() { return this.t; } }
export type Celula = Valor | Err;
export const DIV = new Err("#DIV/0!"), NOME = new Err("#NOME?"), VALOR = new Err("#VALOR!"), REF = new Err("#REF!"), ND = new Err("#N/D"), CICLO = new Err("#CIRCULAR"), SINTAXE = new Err("#ERRO!");
export const FUNCOES: Record<string, { uso: string; para: string }> = {
  SOMA: { uso: "=SOMA(B2:B6)", para: "Soma os números do intervalo." }, MÉDIA: { uso: "=MÉDIA(B2:B6)", para: "Média dos números. Célula vazia não conta." }, MÁXIMO: { uso: "=MÁXIMO(B2:B6)", para: "O maior valor." }, MÍNIMO: { uso: "=MÍNIMO(B2:B6)", para: "O menor valor." },
  "CONT.NÚM": { uso: "=CONT.NÚM(B2:B6)", para: "Quantas células têm número." }, "CONT.VALORES": { uso: "=CONT.VALORES(A2:A6)", para: "Quantas células não estão vazias." }, "CONT.SE": { uso: '=CONT.SE(B2:B6;">50")', para: "Quantas células atendem à condição." }, SOMASE: { uso: '=SOMASE(A2:A6;"Mercado";B2:B6)', para: "Soma só as linhas que atendem à condição." },
  SE: { uso: '=SE(B2>=6;"Aprovado";"Recuperação")', para: "Escolhe entre dois resultados." }, E: { uso: "=E(B2>5;C2>5)", para: "Verdadeiro se tudo for verdadeiro." }, OU: { uso: "=OU(B2>5;C2>5)", para: "Verdadeiro se algo for verdadeiro." }, SEERRO: { uso: '=SEERRO(B2/C2;"sem dado")', para: "Troca o erro por outro texto." },
  PROCV: { uso: "=PROCV(D1;A2:B6;2;FALSO)", para: "Procura na primeira coluna e devolve outra coluna da mesma linha." }, ARRED: { uso: "=ARRED(B2;2)", para: "Arredonda para tantas casas." }, ABS: { uso: "=ABS(B2)", para: "Tira o sinal de menos." }, RAIZ: { uso: "=RAIZ(B2)", para: "Raiz quadrada." },
  MAIÚSCULA: { uso: "=MAIÚSCULA(A2)", para: "Texto em letras grandes." }, MINÚSCULA: { uso: "=MINÚSCULA(A2)", para: "Texto em letras pequenas." }, "NÚM.CARACT": { uso: "=NÚM.CARACT(A2)", para: "Quantos caracteres há no texto." }, CONCATENAR: { uso: '=CONCATENAR(A2;" ";B2)', para: "Junta textos. O sinal & faz o mesmo." }, HOJE: { uso: "=HOJE()", para: "A data de hoje." },
};
const semAcento = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase(), REAL = new Map(Object.keys(FUNCOES).map((k) => [semAcento(k), k]));
export const coluna = (n: number): string => (n < 26 ? "" : coluna(Math.floor(n / 26) - 1)) + String.fromCharCode(65 + (n % 26));
export const nome = (c: number, l: number) => `${coluna(c)}${l + 1}`;
export function posicao(r: string): [number, number] { const m = /^\$?([A-Z]{1,2})\$?(\d{1,3})$/i.exec(r)!; let c = 0; for (const x of m[1].toUpperCase()) c = c * 26 + x.charCodeAt(0) - 64; return [c - 1, Number(m[2]) - 1]; }
/** "1.234,56", "R$ 10", "15%" e "3,5" viram número. O resto fica texto. */
export function digitado(t: string): Valor {
  const s = t.trim(); if (!s) return null; if (/^verdadeiro$/i.test(s)) return true; if (/^falso$/i.test(s)) return false;
  const m = /^(-?)\s*(?:R\$\s*)?(-?)(\d{1,3}(?:\.\d{3})+|\d+)?(?:,(\d+))?\s*(%?)$/.exec(s); if (!m || (m[3] === undefined && m[4] === undefined)) return t;
  const n = Number(`${(m[3] ?? "0").replace(/\./g, "")}.${m[4] ?? "0"}`) * (m[1] || m[2] ? -1 : 1); return m[5] ? n / 100 : n;
}
type T = { k: "n" | "s" | "r" | "f" | "o"; v: string };
function fichas(t: string): T[] {
  const re = /\s+|(\d+(?:,\d+)?)|"((?:[^"]|"")*)"|(\$?[A-Za-z]{1,2}\$?\d{1,3}(?![\w(]))|([A-Za-zÀ-ú][A-Za-zÀ-ú.]*)|(<>|<=|>=|[-+*/^&=<>():;%])/y, l: T[] = []; let i = 0;
  while (i < t.length) { re.lastIndex = i; const m = re.exec(t); if (!m) throw SINTAXE; i = re.lastIndex; if (m[1] !== undefined) l.push({ k: "n", v: m[1].replace(",", ".") }); else if (m[2] !== undefined) l.push({ k: "s", v: m[2].replace(/""/g, '"') }); else if (m[3]) l.push({ k: "r", v: m[3].replace(/\$/g, "").toUpperCase() }); else if (m[4]) l.push({ k: "f", v: semAcento(m[4]) }); else if (m[5]) l.push({ k: "o", v: m[5] }); }
  return l;
}
type Area = Celula[][]; type Res = Celula | Area;
const sol = (x: Res): Celula => (Array.isArray(x) ? (x.length === 1 && x[0].length === 1 ? x[0][0] : VALOR) : x);
const joga = (x: Celula): Valor => { if (x instanceof Err) throw x; return x; };
const nu = (x: Res): number => { const v = joga(sol(x)); if (v === null) return 0; if (typeof v === "boolean") return v ? 1 : 0; if (typeof v === "number") return v; const d = digitado(v); if (typeof d === "number") return d; throw VALOR; };
const tx = (x: Res): string => mostra(joga(sol(x)));
export const mostra = (v: Celula): string => (v instanceof Err ? v.t : v === null ? "" : typeof v === "boolean" ? (v ? "VERDADEIRO" : "FALSO") : typeof v === "number" ? new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 6, useGrouping: false }).format(v) : v);
export type Formato = "geral" | "moeda" | "pct" | "num2";
export const formata = (v: Celula, f: Formato = "geral") => (typeof v !== "number" || f === "geral" ? mostra(v) : f === "moeda" ? new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v).replace(/\u00a0/g, " ") : f === "pct" ? new Intl.NumberFormat("pt-BR", { style: "percent", maximumFractionDigits: 1 }).format(v) : new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v));
function compara(a: Valor, b: Valor) { if (typeof a === "string" || typeof b === "string") { if (typeof a === "string" && typeof b === "string") return a.localeCompare(b, "pt-BR", { sensitivity: "accent" }); if (a === null) return b === "" ? 0 : -1; if (b === null) return a === "" ? 0 : 1; return typeof a === "string" ? 1 : -1; } return Number(a ?? 0) - Number(b ?? 0); }
function criterio(c: Valor) { const m = typeof c === "string" ? /^(<>|<=|>=|<|>|=)?([\s\S]*)$/.exec(c)! : null, op = m?.[1] ?? "=", alvo = m ? digitado(m[2]) : c; return (v: Celula) => { if (v instanceof Err) return false; if (op === "=") return alvo === null ? v === null : v !== null && typeof v === typeof alvo && compara(v, alvo) === 0; if (op === "<>") return v === null || typeof v !== typeof alvo || compara(v, alvo) !== 0; if (typeof v !== typeof alvo || v === null) return false; const d = compara(v, alvo); return op === "<" ? d < 0 : op === ">" ? d > 0 : op === "<=" ? d <= 0 : d >= 0; }; }
/** Calcula a folha inteira. `cel` tem só as células preenchidas, como "B2": "=A2*2". */
export function calcular(cel: Record<string, string>) {
  const pronto = new Map<string, Celula>(), aberto = new Set<string>();
  const ver = (r: string): Celula => { if (pronto.has(r)) return pronto.get(r)!; if (aberto.has(r)) return CICLO; const t = cel[r] ?? ""; if (!t.startsWith("=")) { const v = digitado(t); pronto.set(r, v); return v; } aberto.add(r); let v: Celula; try { v = sol(formula(t.slice(1))); if (v === null) v = 0; if (typeof v === "number" && !Number.isFinite(v)) v = DIV; } catch (e) { v = e instanceof Err ? e : SINTAXE; } aberto.delete(r); pronto.set(r, v); return v; };
  function formula(t: string): Res {
    const l = fichas(t); let i = 0; if (!l.length) throw SINTAXE; const op = (v: string) => l[i]?.k === "o" && l[i].v === v && ++i > 0, exige = (v: string) => { if (!op(v)) throw SINTAXE; };
    const comp = (): Res => { let a = junta(); for (;;) { const o = ["=", "<>", "<=", ">=", "<", ">"].find((x) => l[i]?.k === "o" && l[i].v === x); if (!o) return a; i++; const d = compara(joga(sol(a)), joga(sol(junta()))); a = o === "=" ? d === 0 : o === "<>" ? d !== 0 : o === "<" ? d < 0 : o === ">" ? d > 0 : o === "<=" ? d <= 0 : d >= 0; } };
    const junta = (): Res => { let a = soma(); while (op("&")) a = tx(a) + tx(soma()); return a; };
    const soma = (): Res => { let a = vezes(); for (;;) { if (op("+")) a = nu(a) + nu(vezes()); else if (op("-")) a = nu(a) - nu(vezes()); else return a; } };
    const vezes = (): Res => { let a = pot(); for (;;) { if (op("*")) a = nu(a) * nu(pot()); else if (op("/")) { const x = nu(a), y = nu(pot()); if (!y) throw DIV; a = x / y; } else return a; } };
    const pot = (): Res => { let a = sinal(); while (op("^")) a = nu(a) ** nu(sinal()); return a; };
    const sinal = (): Res => { if (op("-")) return -nu(sinal()); if (op("+")) return sinal(); let a = atomo(); while (op("%")) a = nu(a) / 100; return a; };
    const atomo = (): Res => {
      const x = l[i]; if (!x) throw SINTAXE; i++;
      if (x.k === "n") return Number(x.v); if (x.k === "s") return x.v;
      if (x.k === "o" && x.v === "(") { const a = comp(); exige(")"); return a; }
      if (x.k === "r") { if (op(":")) { const y = l[i++]; if (y?.k !== "r") throw SINTAXE; const [a, b] = posicao(x.v), [c, d] = posicao(y.v), r: Area = []; for (let q = Math.min(b, d); q <= Math.max(b, d); q++) { const n: Celula[] = []; for (let p = Math.min(a, c); p <= Math.max(a, c); p++) n.push(ver(nome(p, q))); r.push(n); } return r; } return ver(x.v); }
      if (x.k === "f") { if (x.v === "VERDADEIRO" && l[i]?.v !== "(") return true; if (x.v === "FALSO" && l[i]?.v !== "(") return false; const n = REAL.get(x.v); if (!n) throw NOME; exige("("); if (n === "SE" || n === "SEERRO") return preguica(n); const a: Res[] = []; if (!op(")")) { do a.push(comp()); while (op(";")); exige(")"); } return aplica(n, a); }
      throw SINTAXE;
    };
    const guarda = (): Res => { try { return comp(); } catch (e) { if (e instanceof Err && e !== SINTAXE) return e; throw e; } };
    const preguica = (n: string): Res => { const a: Res[] = [guarda()]; while (op(";")) a.push(guarda()); exige(")"); if (n === "SEERRO") { if (a.length !== 2) throw SINTAXE; return sol(a[0]) instanceof Err ? a[1] : a[0]; } if (a.length < 2 || a.length > 3) throw SINTAXE; const c = joga(sol(a[0])); if (typeof c === "string") throw VALOR; return c ? a[1] : (a[2] ?? false); };
    const r = comp(); if (i < l.length) throw SINTAXE; return r;
  }
  return { ver, valor: (r: string) => ver(r) };
}
function aplica(n: string, a: Res[]): Res {
  const area = (k: number): Area => (a[k] === undefined ? (() => { throw SINTAXE; })() : Array.isArray(a[k]) ? (a[k] as Area) : [[a[k] as Celula]]), tudo = (): Celula[] => a.flatMap((x) => (Array.isArray(x) ? x.flat() : [x])), nums = () => tudo().map(joga).filter((x): x is number => typeof x === "number"), quer = (q: number, m = q) => { if (a.length < q || a.length > m) throw SINTAXE; };
  switch (n) {
    case "SOMA": return +nums().reduce((s, x) => s + x, 0).toPrecision(15); case "MÉDIA": { const l = nums(); if (!l.length) throw DIV; return l.reduce((s, x) => s + x, 0) / l.length; }
    case "MÁXIMO": { const l = nums(); return l.length ? Math.max(...l) : 0; } case "MÍNIMO": { const l = nums(); return l.length ? Math.min(...l) : 0; }
    case "CONT.NÚM": return tudo().filter((x) => typeof x === "number").length; case "CONT.VALORES": return tudo().filter((x) => x !== null).length;
    case "CONT.SE": { quer(2); const f = criterio(joga(sol(a[1]))); return area(0).flat().filter(f).length; }
    case "SOMASE": { quer(2, 3); const f = criterio(joga(sol(a[1]))), l = area(0).flat(), s = (a[2] === undefined ? area(0) : area(2)).flat(); return l.reduce<number>((t, x, i) => t + (f(x) && typeof s[i] === "number" ? (s[i] as number) : 0), 0); }
    case "E": quer(1, 30); return tudo().every((x) => !!joga(x)); case "OU": quer(1, 30); return tudo().some((x) => !!joga(x));
    case "PROCV": { quer(3, 4); const alvo = joga(sol(a[0])), t = area(1), c = Math.floor(nu(a[2])); if (c < 1) throw VALOR; if (c > t[0].length) throw REF; const exato = a[3] !== undefined && !joga(sol(a[3])); let r: Celula[] | undefined; if (exato) r = t.find((x) => !(x[0] instanceof Err) && x[0] !== null && typeof x[0] === typeof alvo && compara(x[0], alvo) === 0); else for (const x of t) if (!(x[0] instanceof Err) && x[0] !== null && typeof x[0] === typeof alvo && compara(x[0], alvo) <= 0) r = x; if (!r) throw ND; return r[c - 1]; }
    case "ARRED": { quer(2); const p = 10 ** Math.trunc(nu(a[1])), v = nu(a[0]); return (Math.sign(v) * Math.round(+(Math.abs(v) * p).toPrecision(14))) / p; } case "ABS": quer(1); return Math.abs(nu(a[0])); case "RAIZ": { quer(1); const v = nu(a[0]); if (v < 0) throw new Err("#NÚM!"); return Math.sqrt(v); }
    case "MAIÚSCULA": quer(1); return tx(a[0]).toLocaleUpperCase("pt-BR"); case "MINÚSCULA": quer(1); return tx(a[0]).toLocaleLowerCase("pt-BR"); case "NÚM.CARACT": quer(1); return [...tx(a[0])].length; case "CONCATENAR": return a.map(tx).join("");
    case "HOJE": { quer(0); const d = new Date(); return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`; }
  }
  throw NOME;
}
/** Copia a fórmula para outra célula: A1 anda junto, $A$1 fica preso. */
export const arrastar = (t: string, dc: number, dl: number) => (t.startsWith("=") ? t.replace(/"[^"]*"|(\$?)([A-Za-z]{1,2})(\$?)(\d{1,3})(?![\w(])/g, (m, a, c, b, l) => { if (c === undefined) return m; const [x, y] = posicao(`${c}${l}`), nc = a ? x : x + dc, nl = b ? y : y + dl; return nc < 0 || nl < 0 ? "#REF!" : `${a}${coluna(nc)}${b}${nl + 1}`; }) : t);
/** Troca o erro por uma frase que ajuda. */
export const EXPLICA: Record<string, string> = { "#DIV/0!": "A fórmula divide por zero ou por uma célula vazia.", "#NOME?": "O nome da função está errado. Confira o acento: é MÉDIA, não MEDIA... embora aqui os dois funcionem.", "#VALOR!": "Há texto onde a conta esperava número.", "#REF!": "A fórmula aponta para um lugar que não existe.", "#N/D": "PROCV procurou e não achou.", "#CIRCULAR": "A fórmula depende dela mesma.", "#ERRO!": "Falta fechar parênteses ou separar com ponto e vírgula.", "#NÚM!": "Essa conta não tem resultado, como raiz de número negativo." };
EXPLICA["#NOME?"] = "O nome da função não existe. Confira a escrita, como em =SOMA ou =MÉDIA.";
