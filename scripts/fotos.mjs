// Converte as fotos escolhidas para webp e grava os créditos. node scripts/fotos.mjs <lista.json>
import sharp from "sharp"; import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
mkdirSync("public/fotos", { recursive: true });
const l = await Promise.all(JSON.parse(readFileSync(process.argv[2])).map(async ({ src, modo, ...f }) => { let i = sharp(src).rotate(); if (modo === "recorte") i = sharp(await i.trim({ threshold: 12 }).toBuffer()); const o = await i.resize(modo === "larga" ? 1920 : 1280, 1280, { fit: "inside", withoutEnlargement: true }).webp({ quality: modo === "larga" ? 68 : 74, alphaQuality: 88 }).toFile(`public/fotos/${f.id}.webp`); return { ...f, w: o.width, h: o.height, kb: o.size >> 10 }; }));
console.log(l.map((x) => `${x.id} ${x.w}x${x.h} ${x.kb}KB`).join("\n")); writeFileSync("lib/fotos.json", JSON.stringify(l.map(({ kb, ...x }) => x), null, 1) + "\n");
