import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { getService, homeFaqs, services } from "../../lib/services";
import {
  breadcrumbJsonLd,
  organizationJsonLd,
  serviceFaqJsonLd,
  serviceJsonLd,
} from "../../lib/seo";
import { trackConversion, useReveal, whatsappLink, WHATSAPP_LABEL } from "../../lib/site";
import { LeadForm } from "../../components/LeadForm";
import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { FloatingWhatsApp } from "../../components/FloatingWhatsApp";
import { WhatsAppIcon } from "../../components/WhatsAppIcon";

export const Route = createFileRoute("/servicos/$slug")({
  component: ServiceDetailPage,
  notFoundComponent: ServiceNotFound,
  beforeLoad: ({ params }) => {
    if (!getService(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const service = getService(params.slug);
    const title = service ? service.seoTitle : "Serviços | AWP Systems";
    const description = service
      ? service.seoDescription
      : "Serviços da AWP Systems: sistemas para bar, lanchonete, panificadora, restaurante, clínica e comércio, PDV, suporte de T.I, redes e projetos com IA.";
    const url = `https://awpsistemas.com.br/servicos/${params.slug}`;
    const image = service ? `https://awpsistemas.com.br${service.image}` : undefined;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        ...(image
          ? [
              { property: "og:image", content: image },
              { name: "twitter:image", content: image },
            ]
          : []),
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: service
        ? [
            organizationJsonLd(),
            serviceJsonLd(service),
            breadcrumbJsonLd(service),
            serviceFaqJsonLd(service),
          ]
        : [],
    };
  },
});

function ServiceNotFound() {
  return (
    <div className="min-h-screen bg-[#050d1f] text-white antialiased">
      <SiteHeader />
      <main className="mx-auto flex max-w-3xl flex-col items-center px-4 pt-32 pb-24 text-center sm:px-6">
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
          Serviço não encontrado
        </h1>
        <p className="mt-4 leading-relaxed text-slate-300">
          Essa página não existe ou o serviço mudou de endereço. Volte para a página
          principal e use o menu superior, em Serviços, para ver os serviços da AWP Systems.
        </p>
        <Link
          to="/"
          hash="topo"
          className="btn-glow mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3 font-bold text-[#050d1f]"
        >
          Voltar para a página principal <ArrowRight className="h-5 w-5" />
        </Link>
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
}

function ServiceDetailPage() {
  const { slug } = Route.useParams();
  const service = getService(slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useReveal();

  // Ao trocar de serviço sem sair da página, a primeira dúvida volta a ser a aberta.
  useEffect(() => {
    setOpenFaq(0);
  }, [slug]);

  if (!service) return <ServiceNotFound />;

  const others = services.filter((item) => item.slug !== service.slug);
  const serviceFaqs = [
    ...service.faqIndexes.map((index) => homeFaqs[index]),
    homeFaqs[12],
  ].filter((faq): faq is (typeof homeFaqs)[number] => faq !== undefined);

  return (
    <div className="min-h-screen bg-[#050d1f] text-white antialiased">
      <SiteHeader />
      <main id="topo">
        <section className="mx-auto max-w-7xl px-4 pt-32 pb-12 sm:px-6 sm:pt-36 sm:pb-16 lg:pt-32">
          <Link
            to="/"
            hash="topo"
            className="reveal inline-flex items-center gap-2 text-sm font-bold text-cyan-300 transition hover:text-cyan-200"
          >
            ← Todos os serviços
          </Link>
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-2">
            <div className="reveal">
              <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">
                {service.eyebrow}
              </p>
              <h1 className="mt-3 text-3xl leading-[1.08] font-black tracking-tight sm:text-5xl">
                {service.detailTitle}
              </h1>
              {service.intro.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappLink(service.whatsappMessage)}
                  onClick={() => trackConversion("whatsapp", service.title)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glow shine relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3 text-sm font-bold text-[#050d1f] sm:w-auto sm:text-base"
                >
                  <WhatsAppIcon className="h-5 w-5" /> {service.ctaLabel}
                </a>
                <a
                  href="#outros-servicos"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold backdrop-blur transition hover:border-cyan-300 hover:bg-white/20 sm:w-auto sm:text-base"
                >
                  Ver outros serviços <ArrowRight className="h-5 w-5" />
                </a>
              </div>
              <p className="mt-4 text-sm text-slate-400">
                Próximo passo: chame no WhatsApp e conte o seu segmento.
              </p>
            </div>
            <div className="reveal aspect-[3/2] overflow-hidden rounded-3xl border border-cyan-400/20 shadow-2xl">
              <img
                src={service.image}
                alt={service.alt}
                width={1920}
                height={1280}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        {(service.pain || service.result) && (
          <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
            <div className="grid gap-4 md:grid-cols-2">
              {service.pain && (
                <div className="reveal rounded-3xl border border-rose-400/30 bg-rose-500/10 p-6 sm:p-8">
                  <p className="text-sm font-bold tracking-widest text-rose-300 uppercase">A dor</p>
                  <p className="mt-3 text-base leading-relaxed text-rose-100 sm:text-lg">
                    {service.pain}
                  </p>
                </div>
              )}
              {service.result && (
                <div className="reveal rounded-3xl border border-cyan-400/30 bg-cyan-400/10 p-6 sm:p-8">
                  <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">
                    O resultado
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-cyan-50 sm:text-lg">
                    {service.result}
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        <section className="border-y border-cyan-400/15 bg-[#071633]">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
            <div className="reveal max-w-3xl">
              <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">
                O que esse serviço entrega
              </p>
              <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">
                Benefícios na rotina
              </h2>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {service.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="card-premium reveal flex items-start gap-3 p-4 font-medium sm:p-5"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" /> {benefit}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
          <div className="reveal relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0a2540] via-[#0b3a5c] to-cyan-600 p-6 text-center sm:p-8">
            <h2 className="mx-auto max-w-[calc(100%-4.5rem)] text-xl font-black tracking-tight sm:max-w-2xl sm:text-2xl">
              Fale agora com a equipe da AWP Systems
            </h2>
            <p className="mx-auto mt-3 max-w-[calc(100%-4.5rem)] text-sm leading-relaxed text-cyan-50 sm:max-w-2xl sm:text-base">
              Chame no WhatsApp, conte o seu segmento e receba o próximo passo para colocar esse
              serviço na sua operação.
            </p>
            <a
              href={whatsappLink(service.whatsappMessage)}
                  onClick={() => trackConversion("whatsapp", service.title)}
              target="_blank"
              rel="noreferrer"
              className="btn-glow shine relative mt-5 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-7 py-3 text-sm font-black text-[#050d1f] sm:w-auto sm:text-base"
            >
              <WhatsAppIcon className="h-6 w-6" /> {service.ctaLabel}
            </a>
          </div>
        </section>

        {service.steps && (
          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
            <div className="reveal max-w-3xl">
              <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">
                Como funciona
              </p>
              <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">
                Passo a passo, sem complicação
              </h2>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {service.steps.map((step) => (
                <article key={step.n} className="card-premium reveal overflow-hidden">
                  <div className="p-6">
                    <span className="text-gradient text-3xl font-black">{step.n}</span>
                    <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-slate-300">{step.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {service.extraCards && (
          <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16">
            <div className="reveal max-w-3xl">
              <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">
                Na prática
              </p>
              <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">
                {service.extraTitle ?? "Na prática"}
              </h2>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {service.extraCards.map((card) => (
                <article key={card.title} className="card-premium reveal p-4 sm:p-5">
                  <card.icon className="h-6 w-6 text-cyan-300" />
                  <h3 className="mt-3 text-base font-bold">{card.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{card.text}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {service.careItems && (
          <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16">
            <div className="reveal max-w-3xl">
              <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">
                Suporte de T.I
              </p>
              <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">
                {service.extraTitle ?? "O que a T.I cuida"}
              </h2>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {service.careItems.map((item) => (
                <div
                  key={item.label}
                  className="card-premium reveal flex items-center gap-3 p-4"
                >
                  <item.icon className="h-6 w-6 shrink-0 text-cyan-300" />
                  <span className="font-bold">{item.label}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {service.audiences && (
          <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16">
            <div className="reveal">
              <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">
                Para quem serve
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {service.audiences.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-bold text-cyan-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

        {service.figure && (
          <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16">
            <figure className="reveal relative overflow-hidden rounded-3xl border border-cyan-400/20">
              <img
                src={service.figure.image}
                alt={service.figure.alt}
                loading="lazy"
                decoding="async"
                className="h-52 w-full object-cover sm:h-64"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050d1f] via-[#050d1f]/70 to-transparent p-5 pt-12 text-base font-bold sm:text-xl">
                {service.figure.caption}
              </figcaption>
            </figure>
          </section>
        )}

        <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
          <div className="reveal text-center">
            <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">
              Dúvidas frequentes
            </p>
            <h2 className="mt-2 text-xl font-black tracking-tight sm:text-3xl">
              Perguntas sobre esse serviço
            </h2>
          </div>
          <div className="mt-6 space-y-2">
            {serviceFaqs.map((faq, index) => (
              <div key={faq.q} className="card-premium reveal overflow-hidden !rounded-2xl">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-3 p-4 text-left sm:p-5"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  aria-expanded={openFaq === index}
                  aria-controls={`faq-servico-${index}`}
                >
                  <span className="text-sm font-bold sm:text-base">{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-cyan-300 transition-transform duration-300 ${openFaq === index ? "rotate-180" : ""}`}
                  />
                </button>
                {openFaq === index && (
                  <p
                    id={`faq-servico-${index}`}
                    className="px-4 pb-5 text-sm leading-relaxed text-slate-300 sm:px-5"
                  >
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24">
          <div className="reveal relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0a2540] via-[#0b3a5c] to-cyan-600 p-6 text-center sm:p-10">
            <div className="animate-float-y mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#050d1f]">
              <WhatsAppIcon className="h-8 w-8" />
            </div>
            <h2 className="mx-auto mt-5 max-w-[calc(100%-4.5rem)] text-2xl font-black tracking-tight sm:max-w-2xl sm:text-3xl">
              Quer esse serviço na sua operação?
            </h2>
            <p className="mx-auto mt-4 max-w-[calc(100%-4.5rem)] text-sm leading-relaxed text-cyan-50 sm:max-w-2xl sm:text-base">
              Chame no WhatsApp, conte o seu segmento e o que mais trava hoje. A equipe da AWP
              Systems entende o seu fluxo e mostra o melhor caminho.
            </p>
            <a
              href={whatsappLink(service.whatsappMessage)}
                  onClick={() => trackConversion("whatsapp", service.title)}
              target="_blank"
              rel="noreferrer"
              className="btn-glow shine relative mt-6 inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-white px-7 py-3 text-sm font-black text-[#050d1f] sm:w-auto sm:text-base"
            >
              <WhatsAppIcon className="h-6 w-6" /> {WHATSAPP_LABEL}
            </a>
            <p className="mt-4 text-sm text-white">WhatsApp da AWP Systems: {WHATSAPP_LABEL}</p>
            <LeadForm defaultSegmento={service.title} />
          </div>
        </section>

        <section id="outros-servicos" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24">
          <div className="reveal max-w-3xl">
            <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">
              Outros serviços
            </p>
            <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">
              Conheça os outros serviços da AWP Systems
            </h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {others.map((other) => (
              <article
                key={other.slug}
                className="card-premium card-light reveal group overflow-hidden !bg-white"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={other.image}
                    alt={other.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-[#050d1f]/85 px-3 py-1.5 text-xs font-bold text-cyan-300 backdrop-blur">
                    AWP Systems
                  </span>
                </div>
                <div className="p-6">
                  <span className="inline-flex rounded-2xl bg-gradient-to-br from-[#0a2540] to-cyan-500 p-3 text-white">
                    <other.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-3 text-xl leading-tight font-black text-[#050d1f]">
                    {other.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{other.text}</p>
                  <Link
                    to="/servicos/$slug"
                    params={{ slug: other.slug }}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#050d1f] px-5 py-3 text-sm font-bold text-white transition hover:bg-cyan-600 sm:w-auto"
                  >
                    Ver detalhes <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
}
