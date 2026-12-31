/** Desmonta um endereço da internet e aponta o dono de verdade: o que vem antes da primeira barra, lido de trás para a frente. */
const DUPLOS = /\.(com|gov|org|net|edu|jus|leg|mil|blog|adv|med|eco|ind|art|inf|tv|wiki|app|dev)\.br$|\.(co|org|ac|gov)\.uk$|\.com\.(ar|mx|pt|co)$/;
export type Partes = { protocolo: string; seguro: boolean; sub: string; dono: string; caminho: string; busca: string; host: string };
export function desmonta(t: string): Partes | null {
  const s = t.trim(); if (!s || /\s/.test(s)) return null; let u: URL; try { u = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(s) ? s : `https://${s}`); } catch { return null; }
  if (!/^https?:$/.test(u.protocol) || !u.hostname.includes(".")) return null; const h = u.hostname, ip = /^\d+(\.\d+){3}$/.test(h), p = h.split("."), n = ip ? p.length : /^((www|acesso|sso|servicos|assinador|cadastro)\.)*gov\.br$/.test(h) ? 2 : DUPLOS.test(h) ? 3 : 2;
  return { protocolo: u.protocol.slice(0, -1), seguro: u.protocol === "https:", sub: p.slice(0, -n).join("."), dono: p.slice(-n).join("."), caminho: u.pathname === "/" ? "" : u.pathname, busca: u.search, host: h };
}
const MARCAS: [string, string[]][] = [["bancodobrasil", ["bb.com.br", "bancodobrasil.com.br"]], ["caixa", ["caixa.gov.br"]], ["itau", ["itau.com.br"]], ["bradesco", ["bradesco.com.br", "banco.bradesco"]], ["nubank", ["nubank.com.br"]], ["correios", ["correios.com.br"]], ["mercadolivre", ["mercadolivre.com.br"]], ["whatsapp", ["whatsapp.com"]], ["google", ["google.com", "google.com.br"]], ["microsoft", ["microsoft.com"]], ["netflix", ["netflix.com"]], ["gov", []], ["receita", []], ["instagram", ["instagram.com"]], ["facebook", ["facebook.com"]]];
/** Sinais de cuidado que dá para ver só no texto do endereço. Não abre nem consulta nada. */
export function sinais(p: Partes): string[] {
  const l: string[] = [], tudo = p.host.replace(/[-.]/g, ""); if (/^\d+(\.\d+){3}$/.test(p.host)) l.push("É um número no lugar do nome. Site de empresa não faz isso."); if (!p.seguro) l.push("Começa com http, sem s: o que você digitar pode ser lido no caminho."); if (/xn--/.test(p.host)) l.push("Usa letras especiais que podem imitar outras.");
  for (const [m, d] of MARCAS) if (m === "gov" ? /gov/.test(p.host) && !/\.gov(\.br)?$/.test(p.dono) && !/\.gov$/.test(p.dono) : m === "receita" ? /receita/.test(tudo) && !/\.gov\.br$/.test(p.dono) && p.dono !== "gov.br" : tudo.includes(m) && !d.includes(p.dono)) { if (p.dono === "gov.br") continue; l.push(`Cita "${m}", mas o dono do endereço é ${p.dono}.`); }
  if (/\d/.test(p.dono.split(".")[0]) && /[a-z]\d[a-z]/.test(p.dono)) l.push("Tem número no meio da palavra, como 0 no lugar de o."); if ((p.host.match(/-/g) ?? []).length >= 2) l.push("Muitos hifens no nome é comum em página feita às pressas."); if (/^(bit\.ly|tinyurl\.com|t\.co|cutt\.ly|encurtador\.com\.br|is\.gd|goo\.gl)$/.test(p.dono)) l.push("É um link encurtado: ele esconde para onde leva.");
  if (/\.(exe|apk|scr|bat|msi|zip|rar)$/i.test(p.caminho)) l.push("O link baixa um programa ou arquivo compactado."); return [...new Set(l)];
}
