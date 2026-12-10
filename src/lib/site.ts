import { useEffect } from "react";

export const WHATSAPP = "https://wa.me/5562993415011";
export const WHATSAPP_LABEL = "(62) 99341-5011";

/** Liga a animação de entrada dos elementos com a classe .reveal. */
export function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}
