import type { Metadata, Viewport } from "next";
import { SITE } from "@/lib/c/site";
import Abertura from "@/components/abertura";
import "./globals.css";
const d = "Dezoito aulas curtas, atividades e um painel para treinar mouse, teclado, texto, planilha e segurança. Gratuito e sem cadastro. Projeto do LTD Estácio.";
export const metadata: Metadata = { metadataBase: new URL(SITE.url), title: { default: "Informática Básica: aulas gratuitas de computador", template: "%s | Informática Básica" }, description: d, applicationName: SITE.nome, openGraph: { type: "website", locale: "pt_BR", siteName: SITE.nome, description: d }, twitter: { card: "summary_large_image" } };
export const viewport: Viewport = { themeColor: "#12131a" };
export default function Raiz({ children }: { children: React.ReactNode }) { return <html lang="pt-BR" suppressHydrationWarning><body><Abertura />{children}</body></html>; }
