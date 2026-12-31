import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Estudo } from "@/components/estudo";
import { Shell } from "@/components/shell";
export const metadata: Metadata = { title: { default: "Painel", template: "%s | Informática Básica" }, robots: { index: false, follow: false } };
export default async function PainelLayout({ children }: { children: React.ReactNode }) { const c = await cookies(); return <Estudo><Shell tema={c.get("ib_tema")?.value === "escuro" ? "escuro" : "claro"} fixo={c.get("ib_menu")?.value === "fixo"}>{children}</Shell></Estudo>; }
