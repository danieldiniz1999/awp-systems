import { useEffect } from "react";
import { useLocation } from "@tanstack/react-router";
import { hasPanelSession, insertRow } from "./supabase";
import { getService } from "./services";

export const WHATSAPP_NUMBER = "5562993415011";
export const WHATSAPP_LABEL = "(62) 99341-5011";
export const WHATSAPP_GENERIC_MESSAGE =
  "Olá! Vi o site da AWP Systems e quero saber mais sobre os sistemas de vocês.\n\nPode me passar mais informações sobre como funciona e como fica o investimento para o meu negócio?";

/** Link do WhatsApp já com a mensagem pronta, a pessoa só toca em enviar. */
export function whatsappLink(message: string = WHATSAPP_GENERIC_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP = whatsappLink();

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Registra clique no WhatsApp e envio de formulário no analytics próprio
 * (tabela events) e avisa o pixel do Meta e a tag do Google, se estiverem
 * configurados no painel. Nunca trava a navegação: se falhar, segue o clique.
 */
export function trackConversion(tipo: "whatsapp" | "formulario", servico?: string | null) {
  if (hasPanelSession()) return;
  try {
    const pagina = window.location.pathname;
    const slug = pagina.match(/^\/servicos\/([^/]+)/)?.[1];
    const nomeServico = servico ?? (slug ? (getService(slug)?.title ?? null) : null);
    void insertRow("events", { tipo, pagina, servico: nomeServico }).catch(() => {});
    if (tipo === "whatsapp") {
      window.fbq?.("track", "Contact", { content_name: nomeServico ?? "Site" });
      window.gtag?.("event", "click_whatsapp", { servico: nomeServico ?? "Site" });
    } else {
      window.fbq?.("track", "Lead", { content_name: nomeServico ?? "Site" });
      window.gtag?.("event", "generate_lead", { servico: nomeServico ?? "Site" });
    }
  } catch {
    // analytics nunca pode quebrar o clique
  }
}

/**
 * Liga a animação de entrada dos elementos com a classe .reveal.
 * O IntersectionObserver é o caminho normal, mas no iPhone ele nem sempre
 * dispara ao rolar, e o elemento fica invisível para sempre (opacity 0).
 * Por isso tem uma rede de segurança: a cada rolagem e a cada 800 ms,
 * tudo que já estiver na tela ganha is-visible, com ou sem o observer.
 * Roda de novo a cada troca de página, para a navegação entre serviços
 * não deixar os elementos da página nova sem observar.
 */
export function useReveal() {
  const location = useLocation();
  useEffect(() => {
    const revealInView = () => {
      document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
          el.classList.add("is-visible");
        }
      });
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -5% 0px" },
    );
    document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
    revealInView();
    const timer = window.setInterval(() => {
      revealInView();
      if (document.querySelectorAll(".reveal:not(.is-visible)").length === 0) {
        window.clearInterval(timer);
      }
    }, 800);
    window.addEventListener("scroll", revealInView, { passive: true });
    window.addEventListener("resize", revealInView);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      window.removeEventListener("scroll", revealInView);
      window.removeEventListener("resize", revealInView);
    };
  }, [location.pathname]);
}
