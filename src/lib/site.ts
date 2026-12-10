import { useEffect } from "react";
import { useLocation } from "@tanstack/react-router";

export const WHATSAPP = "https://wa.me/5562993415011";
export const WHATSAPP_LABEL = "(62) 99341-5011";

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
