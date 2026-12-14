import { useLocation } from "@tanstack/react-router";
import { getService } from "../lib/services";
import { trackConversion, whatsappLink } from "../lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

/**
 * Botão flutuante: na página de um serviço, a mensagem pronta já fala
 * daquele serviço; nas outras páginas, vai a mensagem geral.
 */
export function FloatingWhatsApp() {
  const location = useLocation();
  const slug = location.pathname.match(/^\/servicos\/([^/]+)/)?.[1];
  const service = slug ? getService(slug) : undefined;
  if (location.pathname.startsWith("/painel")) return null;
  return (
    <a
      href={whatsappLink(service?.whatsappMessage)}
      onClick={() => trackConversion("whatsapp", service?.title)}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar com a AWP Systems no WhatsApp"
      className="animate-pulse-ring fixed right-4 bottom-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-2xl transition hover:scale-110 sm:right-6 sm:bottom-6 sm:h-16 sm:w-16"
    >
      <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />
    </a>
  );
}
