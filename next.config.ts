import type { NextConfig } from "next";
const cabecalhos = [
  { key: "Content-Security-Policy", value: `default-src 'self'; img-src 'self' data: blob:; font-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""} https://sistemas.estevamsouza.com.br; connect-src 'self' https://sistemas.estevamsouza.com.br; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'` },
  { key: "Strict-Transport-Security", value: "max-age=31536000" }, { key: "X-Content-Type-Options", value: "nosniff" }, { key: "X-Frame-Options", value: "DENY" }, { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" }, { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];
const config: NextConfig = { poweredByHeader: false,
  async headers() { return [{ source: "/(.*)", headers: cabecalhos }, { source: "/painel/:p*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }]; },
  async redirects() { return ([["/socioeducativo", "/area-restrita"], ["/socioeducativo/:p*", "/area-restrita"], ["/aulas/aula01.html", "/aulas/introducao"], ["/aulas/aula02.html", "/aulas/sistemas-operacionais"], ["/aulas/aula03.html", "/aulas/internet-e-navegadores"], ["/aulas/aula04.html", "/aulas/word"], ["/aulas/aula05.html", "/aulas/excel"], ["/aulas/aula06.html", "/aulas/powerpoint"], ["/index.html", "/"], ["/area-restrita.html", "/area-restrita"], ["/dashboard", "/painel"], ["/sobre", "/projeto"]] as const).map(([source, destination]) => ({ source, destination, permanent: true })); } };
export default config;
