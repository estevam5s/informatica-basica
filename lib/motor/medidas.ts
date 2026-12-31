/** Tamanho de arquivo, tempo de download e números em binário. */
export const UNID = ["B", "KB", "MB", "GB", "TB"] as const; export type Un = (typeof UNID)[number];
/** `base` 1000 é a do fabricante do disco; 1024 é a que o Windows usa para mostrar. */
export const emBytes = (v: number, u: Un, base = 1000) => v * base ** UNID.indexOf(u);
export function legivel(b: number, base = 1000): { v: number; u: Un } { let i = 0; while (b >= base && i < UNID.length - 1) { b /= base; i++; } return { v: b, u: UNID[i] }; }
/** Segundos para baixar, com a velocidade em megabits por segundo. */
export const baixar = (bytes: number, mbps: number) => (bytes * 8) / (mbps * 1e6);
export function tempo(s: number) { if (s < 1) return "menos de 1 segundo"; const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = Math.round(s % 60); if (h > 48) return `${Math.round(h / 24)} dias`; return [h && `${h} h`, m && `${m} min`, !h && x && `${x} s`].filter(Boolean).join(" ") || "1 s"; }
export const TIPICOS: { nome: string; bytes: number }[] = [{ nome: "Página de texto", bytes: 30e3 }, { nome: "Foto do celular", bytes: 3e6 }, { nome: "Música em MP3", bytes: 4e6 }, { nome: "Minuto de vídeo em HD", bytes: 60e6 }, { nome: "Filme em HD", bytes: 4e9 }, { nome: "Jogo grande", bytes: 80e9 }];
export const binario = (n: number, casas = 8) => (n >>> 0).toString(2).padStart(casas, "0");
export const parcelas = (n: number) => [...n.toString(2)].map((d, i, a) => ({ peso: 2 ** (a.length - 1 - i), on: d === "1" }));
