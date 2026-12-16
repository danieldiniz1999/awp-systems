import { homeFaqs, services, type ServiceDetail } from "./services";

export const SITE_URL = "https://awpsistemas.com.br";
export const WHATSAPP_NUMBER = "+55 62 99341-5011";

function jsonLd(data: Record<string, unknown>) {
  return { type: "application/ld+json", children: JSON.stringify(data) };
}

export function organizationJsonLd() {
  return jsonLd({
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organizacao`,
    name: "AWP Systems",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo-v2.png`,
    image: `${SITE_URL}/videos/hero-poster.jpg`,
    description:
      "Software house brasileira com sistemas para bar e jantinha, lanchonete, panificadora, restaurante, clínica e comércio, PDV, suporte de T.I, redes e projetos com IA.",
    telephone: WHATSAPP_NUMBER,
    areaServed: "BR",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: WHATSAPP_NUMBER,
      contactType: "sales",
      areaServed: "BR",
      availableLanguage: "pt-BR",
    },
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        url: `${SITE_URL}/servicos/${service.slug}`,
      },
    })),
  });
}

export function websiteJsonLd() {
  return jsonLd({
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#site`,
    name: "AWP Systems",
    url: `${SITE_URL}/`,
    inLanguage: "pt-BR",
    publisher: { "@id": `${SITE_URL}/#organizacao` },
  });
}

export function faqJsonLd(faqs: ({ q: string; a: string } | undefined)[]) {
  const validas = faqs.filter((faq): faq is { q: string; a: string } => faq !== undefined);
  return jsonLd({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: validas.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  });
}

export function serviceJsonLd(service: ServiceDetail) {
  const url = `${SITE_URL}/servicos/${service.slug}`;
  return jsonLd({
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#servico`,
    name: service.title,
    serviceType: service.title,
    description: service.seoDescription,
    url,
    image: `${SITE_URL}${service.image}`,
    areaServed: "BR",
    provider: { "@id": `${SITE_URL}/#organizacao` },
  });
}

export function breadcrumbJsonLd(service: ServiceDetail) {
  return jsonLd({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: service.title,
        item: `${SITE_URL}/servicos/${service.slug}`,
      },
    ],
  });
}

export function homeFaqJsonLd() {
  return faqJsonLd(homeFaqs);
}

export function serviceFaqJsonLd(service: ServiceDetail) {
  return faqJsonLd([...service.faqIndexes, 12].map((index) => homeFaqs[index]));
}
