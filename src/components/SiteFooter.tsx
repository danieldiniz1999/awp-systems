import { Link } from "@tanstack/react-router";
import { services } from "../lib/services";
import { WHATSAPP, WHATSAPP_LABEL } from "../lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#03081a]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <img src="/logo-v2.png" alt="AWP Systems" className="h-12 w-auto" />
          <p className="mt-4 max-w-sm leading-relaxed text-slate-400">
            Software house com PDV para todos os segmentos, sistema automatizado de balança,
            chamada de pacientes com TV indoor, totens e sistema de fila para hospitais e
            clínicas, software sob medida, I.A com visão computacional e serviços de T.I.
          </p>
        </div>
        <div>
          <h3 className="font-black">Serviços</h3>
          <ul className="mt-4 space-y-2 text-slate-400">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  to="/servicos/$slug"
                  params={{ slug: service.slug }}
                  className="transition hover:text-cyan-300"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-black">Contato</h3>
          <p className="mt-4 text-slate-400">WhatsApp</p>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="mt-1 inline-block text-base font-bold text-cyan-300 hover:text-cyan-200"
          >
            {WHATSAPP_LABEL}
          </a>
          <p className="mt-4 text-sm text-slate-500">
            Fale direto com a equipe e conte o que mais trava na sua operação.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-slate-500">
        © 2026 AWP Systems. Todos os direitos reservados.
      </div>
    </footer>
  );
}
