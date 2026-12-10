import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  Eye,
  Monitor,
  Printer,
  Scale,
  Server,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Star,
  Ticket,
  Wrench,
  Zap,
} from "lucide-react";
import { homeFaqs, services } from "../lib/services";
import { useReveal, WHATSAPP, WHATSAPP_LABEL } from "../lib/site";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { FloatingWhatsApp } from "../components/FloatingWhatsApp";
import { WhatsAppIcon } from "../components/WhatsAppIcon";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "AWP Systems, software, PDV e T.I para o seu comércio" },
      {
        name: "description",
        content:
          "AWP Systems, software house com PDV para todos os segmentos, sistema automatizado de balança para restaurante e padaria, software sob medida e serviços de T.I.",
      },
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

function Index() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const location = useLocation();
  useReveal();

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
        <section className="relative overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/videos/hero.mp4"
            poster="/videos/hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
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
                PDV para todos os segmentos, sistema automatizado de balança, chamada de pacientes na TV para clínica, totens e sistema de fila para hospitais e clínicas, software sob medida, I.A com visão computacional e T.I que mantém tudo funcionando.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glow shine relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3 text-sm font-bold sm:text-base text-[#050d1f] sm:w-auto"
                >
                  <WhatsAppIcon className="h-5 w-5" /> Falar no WhatsApp
                </a>
                <a
                  href="#servicos"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold sm:text-base backdrop-blur transition hover:border-cyan-300 hover:bg-white/20 sm:w-auto"
                >
                  Ver os serviços <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-cyan-400/15 bg-[#071633]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 sm:px-6 lg:grid-cols-4">
            {[
              { icon: ShoppingCart, title: "PDV", text: "Para todos os segmentos" },
              { icon: Scale, title: "Balança automática", text: "Restaurante e padaria" },
              { icon: Code2, title: "Software sob medida", text: "Feito para o seu fluxo" },
              { icon: Wrench, title: "T.I", text: "Computador, rede e impressora" },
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

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="reveal max-w-3xl">
            <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">O problema</p>
            <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">Se alguma coisa aí trava, o prejuízo aparece no mesmo dia</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Fila parada no almoço, peso digitado errado, caixa que não fecha, PDV que trava no fim de semana, computador e impressora parados. Quem vive de comércio conhece cada um desses problemas de perto.
            </p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Clock, title: "Fila no almoço", text: "Atendimento lento na balança, cliente esperando e mesa vazia enquanto a fila não anda." },
              { icon: Scale, title: "Erro na pesagem", text: "Peso digitado na mão, erro de digitação e valor cobrado diferente do valor pesado." },
              { icon: ShoppingCart, title: "Caixa que não fecha", text: "Venda, peso e pagamento desencontrados, e o fechamento do dia vira uma conta que não bate." },
              { icon: Zap, title: "PDV que trava", text: "Sistema lento ou travado justo no movimento de fim de semana, quando a loja mais vende." },
              { icon: Printer, title: "Equipamento parado", text: "Computador, rede ou impressora fora do ar, e ninguém para resolver na hora que precisa." },
              { icon: Monitor, title: "Fila desorganizada na clínica", text: "Paciente chamado no grito, ninguém sabe a sua vez e a recepção vira confusão na sala de espera." },
              { icon: Eye, title: "Olho humano não dá conta", text: "Contar, conferir e acompanhar tudo na mão toma tempo e deixa passar o que a câmera veria na hora." },
              { icon: Ticket, title: "Recepção lotada e fila sem ordem", text: "Paciente sem saber a sua vez, recepção lotada e a fila andando sem controle no hospital e na clínica." },
              { icon: ShieldCheck, title: "A solução AWP", text: "Balança, PDV, caixa, chamada na TV, totem e fila, I.A com visão, software sob medida e T.I no mesmo lugar, trabalhando juntos todos os dias." },
            ].map((item) => (
              <article key={item.title} className="card-premium reveal p-4 sm:p-5">
                <span className="inline-flex rounded-xl bg-gradient-to-br from-sky-500 to-cyan-400 p-2.5 text-[#050d1f] shadow-lg shadow-cyan-500/30 ring-1 ring-white/20"><item.icon className="h-5 w-5" /></span>
                <h3 className="mt-3 text-base font-bold sm:text-lg">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="servicos" className="bg-white py-12 text-[#050d1f] sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="reveal max-w-3xl">
              <p className="text-sm font-bold tracking-widest text-cyan-600 uppercase">Serviços</p>
              <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">Tudo o que a sua operação precisa, em um só lugar</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Oito serviços que se completam, do software ao suporte, para a operação andar organizada do início ao fim do dia.
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <article key={service.id} className="card-premium card-light reveal group overflow-hidden !bg-white">
                  <div className="relative h-44 overflow-hidden">
                    <img src={service.image} alt={service.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                    <span className="absolute top-4 left-4 rounded-full bg-[#050d1f]/85 px-3 py-1.5 text-xs font-bold text-cyan-300 backdrop-blur">
                      AWP Systems
                    </span>
                  </div>
                  <div className="p-6">
                    <span className="inline-flex rounded-2xl bg-gradient-to-br from-[#0a2540] to-cyan-500 p-3 text-white"><service.icon className="h-6 w-6" /></span>
                    <h3 className="mt-3 text-xl leading-tight font-black">{service.title}</h3>
                    <p className="mt-3 leading-relaxed text-slate-600">{service.text}</p>
                    <ul className="mt-4 space-y-2">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-sm font-medium text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600" /> {point}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/servicos/$slug"
                      params={{ slug: service.slug }}
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#050d1f] px-5 py-3 text-sm font-bold text-white transition hover:bg-cyan-600 sm:w-auto"
                    >
                      Ver detalhes <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
              <article className="reveal card-cta flex flex-col justify-between p-6 text-white sm:p-8">
                <div>
                  <Sparkles className="h-8 w-8 text-cyan-300" />
                  <h3 className="mt-3 text-xl leading-tight font-black sm:text-2xl">Não sabe por onde começar?</h3>
                  <p className="mt-3 leading-relaxed text-cyan-50">
                    Conte o seu segmento e o que mais trava hoje, fila, pesagem, caixa ou equipamento. A equipe entende o seu fluxo e mostra o melhor caminho.
                  </p>
                </div>
                <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-glow mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-[#050d1f] sm:w-auto">
                  <WhatsAppIcon className="h-5 w-5" /> Chamar no WhatsApp
                </a>
              </article>
            </div>
          </div>
        </section>

        <section id="como-funciona" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="reveal max-w-3xl">
            <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">Como funciona</p>
            <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">Da balança até o caixa, sem digitação e sem erro</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              O fluxo foi desenhado para o horário de pico, quando não dá para parar, conferir papel e digitar peso na mão. A balança pesa, o PDV registra e o caixa recebe o valor certo, tudo no mesmo caminho, sem papel passando de mão em mão.
            </p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              { n: "01", title: "Pesa na balança", text: "O cliente coloca o prato ou o produto na balança e o peso é registrado na hora, com precisão, sem digitação manual." },
              { n: "02", title: "Vai direto para o PDV", text: "O valor pesado chega direto no PDV, a venda é registrada e o atendimento segue rápido, sem fila parada." },
              { n: "03", title: "Caixa fecha certinho", text: "Venda, peso e pagamento ficam juntos no mesmo fluxo, e o fechamento de caixa no fim do dia bate certinho." },
            ].map((step) => (
              <article key={step.n} className="card-premium reveal p-6">
                <span className="text-gradient text-3xl font-black">{step.n}</span>
                <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-300">{step.text}</p>
              </article>
            ))}
          </div>
          <div className="reveal mt-8">
            <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">Para quem serve</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Padaria", "Restaurante", "Mercado", "Loja", "Lanchonete", "Self-service"].map((item) => (
                <span key={item} className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-bold text-cyan-200">{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="depoimentos" className="bg-white py-12 text-[#050d1f] sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="reveal max-w-3xl">
              <p className="text-sm font-bold tracking-widest text-cyan-600 uppercase">Depoimentos</p>
              <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">Quem usa, conta como ficou a rotina</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Restaurante, padaria, loja e comércio, com o PDV, a balança e o suporte de T.I trabalhando juntos.
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((item) => (
                <figure key={item.name} className="card-premium card-light reveal flex flex-col !bg-white p-4 sm:p-5">
                  <div className="flex gap-1 text-amber-400" aria-label="Avaliação com 5 estrelas">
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
              As dúvidas mais comuns sobre PDV, balança, software sob medida e suporte de T.I, respondidas de forma direta.
            </p>
          </div>
          <div className="mt-6 space-y-2">
            {homeFaqs.map((faq, index) => (
              <div key={faq.q} className="card-premium reveal overflow-hidden !rounded-2xl">
                <button
                  className="flex w-full items-center justify-between gap-3 p-4 text-left sm:p-5"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  aria-expanded={openFaq === index}
                >
                  <span className="text-sm font-bold sm:text-base">{faq.q}</span>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-cyan-300 transition-transform duration-300 ${openFaq === index ? "rotate-180" : ""}`} />
                </button>
                {openFaq === index && (
                  <p className="px-4 pb-5 text-sm leading-relaxed text-slate-300 sm:px-5">{faq.a}</p>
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
            <h2 className="mx-auto mt-5 max-w-2xl text-2xl font-black tracking-tight sm:text-3xl">Vamos destravar a sua operação?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-cyan-50 sm:text-base">
              Chame no WhatsApp, conte o seu segmento e o que mais trava hoje. A equipe da AWP Systems entende o seu fluxo e mostra o melhor caminho.
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="btn-glow shine relative mt-6 inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-white px-7 py-3 text-sm font-black text-[#050d1f] sm:w-auto sm:text-base"
            >
              <WhatsAppIcon className="h-6 w-6" /> {WHATSAPP_LABEL}
            </a>
            <p className="mt-4 text-sm text-cyan-100">WhatsApp da AWP Systems: {WHATSAPP_LABEL}</p>
            <div className="mx-auto mt-8 grid max-w-2xl gap-3 text-left sm:grid-cols-3">
              {[
                { icon: Server, label: "PDV e balança" },
                { icon: Code2, label: "Software sob medida" },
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
