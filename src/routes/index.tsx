import { createFileRoute, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Eye,
  Server,
  ShoppingCart,
  Sparkles,
  Star,
  Store,
  Wrench,
} from "lucide-react";
import { homeFaqs, services } from "../lib/services";
import { faqJsonLd, organizationJsonLd, websiteJsonLd } from "../lib/seo";
import { trackConversion, useReveal, WHATSAPP, WHATSAPP_LABEL } from "../lib/site";
import { LeadForm } from "../components/LeadForm";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { FloatingWhatsApp } from "../components/FloatingWhatsApp";
import { WhatsAppIcon } from "../components/WhatsAppIcon";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Sistema para Restaurante, Lanchonete, Panificadora e Comércio | AWP Systems" },
      {
        name: "description",
        content:
          "AWP Systems: sistema para restaurante, lanchonete, bar, panificadora, clínica e comércio, com PDV rápido, suporte de T.I, redes e projetos com IA. Peça informações no WhatsApp.",
      },
      { property: "og:title", content: "Sistema para Restaurante, Lanchonete, Panificadora e Comércio | AWP Systems" },
      {
        property: "og:description",
        content:
          "AWP Systems: sistema para restaurante, lanchonete, bar, panificadora, clínica e comércio, com PDV rápido, suporte de T.I, redes e projetos com IA. Peça informações no WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://awpsistemas.com.br/" },
      { property: "og:image", content: "https://awpsistemas.com.br/videos/hero-poster.jpg" },
      { name: "twitter:image", content: "https://awpsistemas.com.br/videos/hero-poster.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://awpsistemas.com.br/" }],
    scripts: [
      organizationJsonLd(),
      websiteJsonLd(),
      faqJsonLd([0, 1, 2, 4, 13, 15, 25, 12].map((index) => homeFaqs[index])),
    ],
  }),
});

const testimonials = [
  {
    name: "Carlos Eduardo Mendes",
    tag: "Restaurante",
    text: "A AWP Systems resolveu um gargalo antigo do nosso restaurante com o sistema automatizado de balança. O atendimento na balança ficou muito mais rápido nas filas do almoço e o fechamento de caixa no fim do dia passou a bater certinho.",
  },
  {
    name: "Patrícia Oliveira",
    tag: "Loja de roupas e variedades",
    text: "Migramos o PDV da nossa loja de roupas e variedades para a AWP Systems e a diferença foi imediata. O sistema é simples para a equipe operar, não trava no movimento de fim de semana e facilita demais o controle de vendas.",
  },
  {
    name: "Marcos Vinícius Rocha",
    tag: "Padaria",
    text: "Como padaria com alto giro pela manhã e no fim da tarde, precisávamos de precisão na pesagem e agilidade no caixa. A integração da balança com o PDV da AWP Systems reduziu erros de digitação e agilizou o atendimento.",
  },
  {
    name: "Renata Alves",
    tag: "Software sob medida",
    text: "Contratamos a AWP Systems como software house para desenvolver uma ferramenta sob medida para a operação da nossa empresa. Eles entenderam o nosso fluxo desde a primeira conversa e entregaram um sistema enxuto, rápido e fácil de usar.",
  },
  {
    name: "Diego Fernandes",
    tag: "Serviços de T.I",
    text: "Além do software comercial, os serviços de T.I da AWP Systems mantêm nossos computadores, rede e impressoras sempre funcionando. Quando surge qualquer imprevisto no dia a dia, o suporte responde rápido e resolve sem enrolação.",
  },
  {
    name: "Camila Nogueira",
    tag: "Comércio",
    text: "Ter o PDV, o controle de balança e o suporte de T.I concentrados na AWP Systems trouxe muita tranquilidade para o nosso comércio. A operação ficou mais organizada e a equipe ganhou confiança para atender melhor os clientes.",
  },
];

// Só as dúvidas gerais ficam na principal. As dúvidas de cada serviço
// estão na página do serviço, pelos índices do homeFaqs em lib/services.
const faqs = [0, 1, 2, 4, 13, 15, 25, 12]
  .map((index) => homeFaqs[index])
  .filter((faq): faq is (typeof homeFaqs)[number] => faq !== undefined);

function Index() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const location = useLocation();
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  useReveal();

  // Quem pede menos movimento no aparelho vê só a imagem da hero, sem o vídeo rodando.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      heroVideoRef.current?.pause();
    }
  }, []);

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-[#050d1f] text-white antialiased">
      <SiteHeader />

      <main id="topo">
        <section
          className="relative overflow-hidden bg-cover bg-center pt-32 pb-12 sm:pt-36 sm:pb-16 lg:pt-28"
          style={{ backgroundImage: "url(/videos/hero-poster.jpg)" }}
        >
          <video
            ref={heroVideoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src="/videos/hero.mp4"
            poster="/videos/hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050d1f]/95 via-[#050d1f]/75 to-[#050d1f]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050d1f] via-transparent to-[#050d1f]/40" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold tracking-wide text-cyan-200 uppercase sm:text-sm">
                <Sparkles className="h-4 w-4" /> Software house para o comércio
              </p>
              <h1 className="mt-6 text-3xl leading-[1.08] font-black tracking-tight sm:text-5xl lg:text-6xl">
                Software que faz o seu comércio <span className="text-gradient">andar sem travar</span>
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                Sistemas para bar e jantinha, lanchonete, panificadora, restaurante, clínica e comércio, com PDV para todos os segmentos, suporte de T.I, redes e projetos com IA.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={WHATSAPP}
                  onClick={() => trackConversion("whatsapp")}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glow shine relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3 text-sm font-bold sm:text-base text-[#050d1f] sm:w-auto"
                >
                  <WhatsAppIcon className="h-5 w-5" /> Falar no WhatsApp
                </a>
                <a
                  href="#empresa"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold sm:text-base backdrop-blur transition hover:border-cyan-300 hover:bg-white/20 sm:w-auto"
                >
                  Conhecer a empresa <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-cyan-400/15 bg-[#071633]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 sm:px-6 lg:grid-cols-4">
            {[
              { icon: ShoppingCart, title: "PDV", text: "Para todos os segmentos" },
              { icon: Store, title: "Sistemas por segmento", text: "Bar, lanchonete, restaurante e mais" },
              { icon: Wrench, title: "Suporte de T.I", text: "Computador, rede e impressora" },
              { icon: Eye, title: "Projetos com IA", text: "Visão computacional" },
            ].map((item) => (
              <div key={item.title} className="reveal flex items-start gap-3">
                <span className="rounded-xl bg-cyan-400/15 p-2.5 text-cyan-300"><item.icon className="h-5 w-5" /></span>
                <span>
                  <span className="block font-bold">{item.title}</span>
                  <span className="block text-sm text-slate-400">{item.text}</span>
                </span>
              </div>
            ))}
          </div>
        </section>

        <section id="empresa" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="reveal max-w-3xl">
            <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">A empresa</p>
            <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">Software house que entende de comércio</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              A AWP Systems é uma software house que cria sistemas para o comércio e para a saúde. A equipe desenvolve o software, implanta na operação e acompanha no dia a dia, para o cliente vender, atender e se organizar sem travar.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Do balcão da lanchonete à sala de espera da clínica, tudo é feito para a rotina de quem usa, sem sistema genérico e sem complicação.
            </p>
          </div>
          <div className="reveal mt-10">
            <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">O que a AWP fornece</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {services.map((service) => (
                <li key={service.slug} className="flex items-start gap-3 font-medium">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" /> {service.title}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-slate-400">
              Os detalhes de cada serviço estão no menu superior, em Serviços.
            </p>
          </div>
        </section>

        <section id="cases" className="bg-white py-12 text-[#050d1f] sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="reveal max-w-3xl">
              <p className="text-sm font-bold tracking-widest text-cyan-700 uppercase">Cases</p>
              <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">Quem usa, conta como ficou a rotina</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Restaurante, padaria, loja e comércio. Estes são alguns dos clientes que usam a AWP Systems todos os dias.
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((item) => (
                <figure key={item.name} className="card-premium card-light reveal flex flex-col !bg-white p-4 sm:p-5">
                  <div className="flex gap-1 text-amber-400" role="img" aria-label="Avaliação com 5 estrelas">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">“{item.text}”</blockquote>
                  <figcaption className="mt-4 border-t border-slate-100 pt-3">
                    <span className="block text-sm font-black">{item.name}</span>
                    <span className="block text-xs font-medium text-cyan-700">{item.tag}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
          <div className="reveal text-center">
            <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">Dúvidas frequentes</p>
            <h2 className="mt-2 text-xl font-black tracking-tight sm:text-3xl">Perguntas de quem vive de comércio</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              As dúvidas mais comuns, respondidas de forma direta.
            </p>
          </div>
          <div className="mt-6 space-y-2">
            {faqs.map((faq, index) => (
              <div key={faq.q} className="card-premium reveal overflow-hidden !rounded-2xl">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-3 p-4 text-left sm:p-5"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  aria-expanded={openFaq === index}
                  aria-controls={`faq-home-${index}`}
                >
                  <span className="text-sm font-bold sm:text-base">{faq.q}</span>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-cyan-300 transition-transform duration-300 ${openFaq === index ? "rotate-180" : ""}`} />
                </button>
                {openFaq === index && (
                  <p id={`faq-home-${index}`} className="px-4 pb-5 text-sm leading-relaxed text-slate-300 sm:px-5">{faq.a}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section id="contato" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24">
          <div className="reveal relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0a2540] via-[#0b3a5c] to-cyan-600 p-6 text-center sm:p-10">
            <div className="animate-float-y mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#050d1f]">
              <WhatsAppIcon className="h-8 w-8" />
            </div>
            <h2 className="mx-auto mt-5 max-w-[calc(100%-4.5rem)] text-2xl font-black tracking-tight sm:max-w-2xl sm:text-3xl">Vamos destravar a sua operação?</h2>
            <p className="mx-auto mt-4 max-w-[calc(100%-4.5rem)] text-sm leading-relaxed text-cyan-50 sm:max-w-2xl sm:text-base">
              Chame no WhatsApp, conte o seu segmento e o que mais trava hoje. A equipe da AWP Systems entende o seu fluxo e mostra o melhor caminho.
            </p>
            <a
              href={WHATSAPP}
              onClick={() => trackConversion("whatsapp")}
              target="_blank"
              rel="noreferrer"
              className="btn-glow shine relative mt-6 inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-white px-7 py-3 text-sm font-black text-[#050d1f] sm:w-auto sm:text-base"
            >
              <WhatsAppIcon className="h-6 w-6" /> {WHATSAPP_LABEL}
            </a>
            <p className="mt-4 text-sm text-white">WhatsApp da AWP Systems: {WHATSAPP_LABEL}</p>
            <LeadForm />
            <div className="mx-auto mt-8 grid max-w-2xl gap-3 text-left sm:grid-cols-3">
              {[
                { icon: Server, label: "PDV" },
                { icon: Store, label: "Sistemas por segmento" },
                { icon: Wrench, label: "Suporte de T.I" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-4 py-3 font-bold">
                  <item.icon className="h-5 w-5" /> {item.label}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
}
