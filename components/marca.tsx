/** Marca: um i minúsculo em que a haste é o ponteiro do mouse. Desenho em docs/marca, gerado por scripts/marca.py. */
export const CORPO = "M59.6 77.7L59.6 235.7L93.1 177.7L130.4 242.3L166.8 221.3L129.4 156.7L196.4 156.7Z";
export const PINGO = "M125.6 46.7A33 33 0 1 1 59.6 46.7A33 33 0 1 1 125.6 46.7Z";
export function Simbolo({ className, cor = "currentColor", pingo = "#ff9960" }: { className?: string; cor?: string; pingo?: string }) { return <svg viewBox="0 0 256 256" className={className} aria-hidden><path className="marca-corpo" fill={cor} d={CORPO} /><path className="marca-pingo" fill={pingo} d={PINGO} /></svg>; }
