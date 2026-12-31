"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
/** Entradas do modelo ligadas à rolagem. Sem JavaScript ou com movimento reduzido, tudo aparece parado. */
export function Efeitos() {
  const rota = usePathname();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger); const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const $ = (s: string) => document.querySelectorAll<HTMLElement>(`.site ${s}`), ini = (e: Element, s = "top 90%") => ({ trigger: e, start: s, once: true }), desfaz: (() => void)[] = [];
      $("[data-letras]").forEach((e) => { const h = e.innerHTML; e.setAttribute("aria-label", e.textContent ?? ""); 
        const parte = (n: Node) => [...n.childNodes].forEach((c) => { if (c.nodeType !== 3) return parte(c); const fr = document.createDocumentFragment(); (c.textContent ?? "").split(/(\s+)/).forEach((p) => { if (!p.trim()) return fr.append(p); const w = Object.assign(document.createElement("span"), { className: "ltr", ariaHidden: "true" }); [...p].forEach((x) => w.append(Object.assign(document.createElement("i"), { className: "ltr", textContent: x }))); fr.append(w); }); c.replaceWith(fr); }); parte(e);
        gsap.from(e.querySelectorAll("i.ltr"), { x: 34, opacity: 0, duration: 0.7, stagger: 0.022, ease: "power4.out", scrollTrigger: ini(e) }); desfaz.push(() => { e.innerHTML = h; e.removeAttribute("aria-label"); }); });
      $("[data-lado]").forEach((e) => gsap.from(e, { x: 60, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: ini(e) }));
      $("[data-sobe]").forEach((e) => gsap.from(e, { y: 54, opacity: 0, duration: 0.9, delay: Number(e.dataset.sobe || 0), ease: "power3.out", scrollTrigger: ini(e) }));
      $("[data-fila]").forEach((e) => gsap.from(e.children, { y: 60, opacity: 0, duration: 0.8, stagger: 0.09, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: ini(e) }));
      $("[data-abre]").forEach((e) => gsap.from(e, { clipPath: "inset(0 100% 0 0)", duration: 1.2, ease: "power3.inOut", clearProps: "clipPath", scrollTrigger: ini(e) }));
      $("[data-conta]").forEach((e) => { const o = { v: 0 }, fim = Number(e.dataset.conta); gsap.to(o, { v: fim, duration: 1.7, ease: "power2.out", onUpdate: () => { e.textContent = String(Math.round(o.v)); }, scrollTrigger: ini(e) }); });
      $("[data-anda]").forEach((e) => gsap.fromTo(e, { yPercent: Number(e.dataset.anda) }, { yPercent: -Number(e.dataset.anda), ease: "none", scrollTrigger: { trigger: e, start: "top bottom", end: "bottom top", scrub: 0.6 } }));
      $("[data-gira]").forEach((e) => gsap.to(e, { rotate: Number(e.dataset.gira), ease: "none", scrollTrigger: { trigger: e, start: "top bottom", end: "bottom top", scrub: 0.8 } }));
      return () => desfaz.forEach((f) => f());
    });
    const t = setTimeout(() => ScrollTrigger.refresh(), 700); return () => { clearTimeout(t); mm.revert(); };
  }, [rota]);
  return null;
}
