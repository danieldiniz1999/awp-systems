import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  Laptop,
  Menu,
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
  Wifi,
  Wrench,
  X,
  Zap,
} from "lucide-react";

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

const WHATSAPP = "https://wa.me/5562993415011";
const WHATSAPP_LABEL = "(62) 99341-5011";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

const services = [
  {
    id: "software-house",
    icon: Building2,
    title: "Software house",
    image: "/images/servico-software-house.jpg",
    alt: "Equipe da AWP Systems trabalhando em software em escritório moderno",
    text: "Uma casa de software completa para o seu comércio, do primeiro desenho da ideia até o sistema rodando no dia a dia.",
    points: ["Equipe focada em software para comércio", "Sistema pensado para a sua rotina", "Acompanhamento depois da entrega"],
  },
  {
    id: "desenvolvimento",
    icon: Code2,
    title: "Desenvolvimento de software",
    image: "/images/servico-desenvolvimento.jpg",
    alt: "Desenvolvimento de software em laptop com dashboard moderno",
    text: "Software sob medida, enxuto e rápido, feito para o fluxo real da sua empresa, sem recurso que ninguém usa.",
    points: ["Ferramenta feita para o seu fluxo", "Sistema rápido e fácil de usar", "Evolução conforme a operação cresce"],
  },
  {
    id: "pdv",
    icon: ShoppingCart,
    title: "PDV para estabelecimento comercial, todos os segmentos",
    image: "/images/servico-pdv.jpg",
    alt: "PDV moderno em caixa de loja atendendo cliente",
    text: "PDV simples para a equipe operar, que não trava no movimento e deixa o controle de vendas muito mais fácil.",
    points: ["Operação simples para a equipe", "Controle de vendas organizado", "Funciona em loja, mercado, restaurante e mais"],
  },
  {
    id: "balanca",
    icon: Scale,
    title: "Sistema automatizado de balança para restaurante, padaria e afins",
    image: "/images/servico-balanca.jpg",
    alt: "Balança digital de restaurante pesando prato no self-service",
    text: "A balança fala com o PDV e com o caixa, sem digitação manual, sem erro de peso e sem fila parada no almoço.",
    points: ["Pesagem precisa e automática", "Menos erro de digitação", "Atendimento mais rápido na fila"],
  },
  {
    id: "ti",
    icon: Wrench,
    title: "Serviços de T.I",
    image: "/images/servico-ti.jpg",
    alt: "Técnico de T.I. organizando rede e servidores",
    text: "Computadores, rede e impressoras sempre funcionando, com suporte que responde rápido quando surge um imprevisto.",
    points: ["Computadores, rede e impressoras", "Suporte rápido no dia a dia", "Prevenção para nada parar no movimento"],
  },
  {
    id: "clinica",
    icon: Monitor,
    title: "Sistema de chamada de pacientes com TV indoor para clínica",
    image: "/images/servico-clinica.jpg",
    alt: "TV indoor em sala de espera de clínica mostrando chamada de paciente",
    text: "A chamada do paciente aparece na TV da sala de espera, com senha e nome, sem gritar nome no corredor e sem deixar ninguém perdido na fila.",
    points: ["Chamada na TV da sala de espera", "Senha e nome bem visíveis", "Recepção organizada e sem confusão"],
  },
  {
    id: "ia-visao",
    icon: Eye,
    title: "Desenvolvimento de I.A com visão computacional",
    image: "/images/servico-ia-visao.jpg",
    alt: "Sistema de inteligência artificial com visão computacional analisando imagens em monitor",
    text: "Inteligência artificial que enxerga pelas câmeras e transforma imagem em informação, para automatizar o que hoje depende só do olho humano.",
    points: ["Câmeras que viram dados", "Detecção e contagem automática", "Automação feita para a sua operação"],
  },
  {
    id: "totem-fila",
    icon: Ticket,
    title: "Totens e sistema de fila para hospitais e clínicas",
    image: "/images/servico-totem-fila.jpg",
    alt: "Totem de autoatendimento em recepção de hospital com sistema de fila",
    text: "O paciente retira a senha no totem de autoatendimento e acompanha a sua vez no painel, sem fila na recepção e sem confusão na sala de espera.",
    points: ["Totem de autoatendimento para retirar a senha", "Fila organizada por ordem de chegada", "Painel com a vez de cada paciente"],
  },
];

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

const faqs = [
  {
    q: "O PDV da AWP Systems serve para o meu segmento?",
    a: "Sim. O PDV foi pensado para estabelecimento comercial de todos os segmentos, como loja, mercado, restaurante, padaria, lanchonete e variedades. A operação é simples para a equipe e o controle de vendas fica organizado no dia a dia.",
  },
  {
    q: "Como funciona o sistema automatizado de balança?",
    a: "A balança pesa o prato ou o produto e envia o valor direto para o PDV e para o caixa, sem digitação manual. Isso reduz erro de digitação, deixa a pesagem precisa e agiliza o atendimento, principalmente na fila do almoço e no alto giro da padaria.",
  },
  {
    q: "A balança funciona junto com o PDV e com o caixa?",
    a: "Sim, a proposta é essa integração. Balança, PDV e caixa trabalham juntos, do peso até o pagamento. O fechamento de caixa no fim do dia fica mais confiável, porque o valor pesado é o mesmo valor cobrado.",
  },
  {
    q: "Vocês desenvolvem software sob medida?",
    a: "Sim, esse é o trabalho da software house. A equipe estuda o fluxo da sua empresa desde a primeira conversa e desenvolve uma ferramenta enxuta, rápida e fácil de usar, feita para a sua operação, e não um sistema genérico cheio de recurso que ninguém usa.",
  },
  {
    q: "Como é a implantação e o treino da equipe?",
    a: "A implantação acompanha a rotina do seu comércio e inclui o treino da equipe para operar o sistema com segurança. A ideia é que no primeiro dia de movimento a equipe já saiba pesar, vender e fechar o caixa sem travar.",
  },
  {
    q: "O que os serviços de T.I cobrem?",
    a: "Os serviços de T.I cuidam de computadores, rede e impressoras, para que nada pare no meio do movimento. Quando surge um imprevisto no dia a dia, o suporte responde rápido e resolve sem enrolação.",
  },
  {
    q: "O PDV trava no movimento de fim de semana?",
    a: "Os clientes relatam o contrário. A Patrícia Oliveira, de loja de roupas e variedades, conta que o sistema é simples para a equipe operar, não trava no movimento de fim de semana e facilita o controle de vendas.",
  },
  {
    q: "Como funciona o sistema de chamada de pacientes com TV indoor?",
    a: "O paciente é chamado na TV da sala de espera, com senha e nome bem visíveis. A recepção chama pelo sistema, sem gritar nome no corredor, e quem espera sabe a sua vez sem ficar perguntando.",
  },
  {
    q: "Como funciona o totem e o sistema de fila para hospitais e clínicas?",
    a: "O paciente retira a senha no totem de autoatendimento, sem passar pela recepção, e acompanha a sua vez no painel da sala de espera. A chamada segue a ordem da fila e a recepção trabalha sem confusão.",
  },
  {
    q: "O que a I.A com visão computacional faz na prática?",
    a: "Ela usa as câmeras para enxergar e transformar imagem em informação, como detecção, contagem e leitura de cena. A equipe da AWP Systems estuda a sua operação e desenvolve a automação para o que você precisa, sem prometer o que não dá para medir.",
  },
  {
    q: "Como falo com a AWP Systems para começar?",
    a: "Pelo WhatsApp, no número (62) 99341-5011. Conte o seu segmento, se é restaurante, padaria, loja ou outro comércio, e o que mais trava hoje na sua operação. A equipe entende o seu fluxo e mostra o melhor caminho.",
  },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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

  return (
    <div className="min-h-screen bg-[#050d1f] text-white antialiased">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-cyan-400/15 bg-[#050d1f]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-6">
          <a href="#topo" className="flex items-center gap-3">
            <img src="/logo-v2.png" alt="AWP Systems" className="h-9 w-auto sm:h-11" />
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 lg:flex">
            <a className="transition hover:text-cyan-300" href="#servicos">Serviços</a>
            <a className="transition hover:text-cyan-300" href="#como-funciona">Como funciona</a>
            <a className="transition hover:text-cyan-300" href="#depoimentos">Depoimentos</a>
            <a className="transition hover:text-cyan-300" href="#faq">Dúvidas</a>
            <a className="transition hover:text-cyan-300" href="#contato">Contato</a>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="btn-glow shine relative hidden overflow-hidden rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-5 py-2.5 text-sm font-bold text-[#050d1f] sm:inline-flex"
            >
              Falar no WhatsApp
            </a>
            <button
              className="rounded-lg border border-white/15 p-2 text-white lg:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Abrir menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-white/10 bg-[#050d1f] px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-3 text-base font-medium">
              <a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a>
              <a href="#como-funciona" onClick={() => setMenuOpen(false)}>Como funciona</a>
              <a href="#depoimentos" onClick={() => setMenuOpen(false)}>Depoimentos</a>
              <a href="#faq" onClick={() => setMenuOpen(false)}>Dúvidas</a>
              <a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="mt-2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-5 py-3 text-center font-bold text-[#050d1f]">
                Falar no WhatsApp
              </a>
            </div>
          </nav>
        )}
      </header>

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
                    <a href={WHATSAPP} target="_blank" rel="noreferrer" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#050d1f] px-5 py-3 text-sm font-bold text-white transition hover:bg-cyan-600 sm:w-auto">
                      Quero esse serviço <ArrowRight className="h-4 w-4" />
                    </a>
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
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Quem opera não precisa decorar nada e nem fazer conta na cabeça. O sistema mostra o valor pesado na tela, a venda entra no PDV e o pagamento fecha no caixa, do jeito que o cliente espera.
            </p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              { n: "01", title: "Pesa na balança", text: "O cliente coloca o prato ou o produto na balança e o peso é registrado na hora, com precisão, sem digitação manual.", video: "/videos/balanca.mp4", poster: "/videos/balanca-poster.jpg", alt: "Balança digital pesando prato em restaurante" },
              { n: "02", title: "Vai direto para o PDV", text: "O valor pesado chega direto no PDV, a venda é registrada e o atendimento segue rápido, sem fila parada.", video: "/videos/pdv.mp4", poster: "/videos/pdv-poster.jpg", alt: "PDV moderno registrando venda no caixa" },
              { n: "03", title: "Caixa fecha certinho", text: "Venda, peso e pagamento ficam juntos no mesmo fluxo, e o fechamento de caixa no fim do dia bate certinho.", video: null, poster: null, alt: "" },
            ].map((step) => (
              <article key={step.n} className="card-premium reveal overflow-hidden">
                {step.video ? (
                  <video className="h-40 w-full object-cover" src={step.video} poster={step.poster ?? undefined} autoPlay muted loop playsInline preload="metadata" />
                ) : (
                  <img src="/images/secao-fluxo.jpg" alt="Balança, PDV e impressora de cupom em balcão de restaurante" loading="lazy" className="h-40 w-full object-cover" />
                )}
                <div className="p-6">
                  <span className="text-gradient text-3xl font-black">{step.n}</span>
                  <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-300">{step.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { icon: ShieldCheck, title: "Menos erro", text: "Sem digitação manual do peso, sem valor trocado e sem retrabalho no fechamento do dia." },
              { icon: Clock, title: "Fila mais rápida", text: "Pesar e vender no mesmo fluxo tira a fila do lugar e deixa a mesa livre mais rápido." },
              { icon: CheckCircle2, title: "Fechamento confiável", text: "Venda, peso e pagamento juntos, e o caixa do fim do dia bate com o que foi vendido." },
            ].map((item) => (
              <article key={item.title} className="card-premium reveal p-4 sm:p-5">
                <item.icon className="h-6 w-6 text-cyan-300" />
                <h3 className="mt-3 text-base font-bold">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{item.text}</p>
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
          <figure className="reveal relative mt-10 overflow-hidden rounded-3xl border border-cyan-400/20">
            <img src="/images/servico-padaria.jpg" alt="Balança de padaria pesando pães frescos em vitrine" loading="lazy" className="h-52 w-full object-cover sm:h-64" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050d1f] via-[#050d1f]/70 to-transparent p-5 pt-12 text-base font-bold sm:text-xl">
              Padaria, restaurante, mercado ou loja, o fluxo é o mesmo: pesar, vender e fechar o caixa sem erro.
            </figcaption>
          </figure>
        </section>

        <section className="bg-[#071633] py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div className="reveal overflow-hidden rounded-3xl border border-cyan-400/20 shadow-2xl">
              <img src="/images/secao-sob-medida.jpg" alt="Dashboard de software sob medida com gráficos azuis e ciano" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="reveal">
              <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">Software sob medida</p>
              <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">Feito para o seu fluxo, e não o contrário</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                A equipe entende a sua operação desde a primeira conversa e entrega uma ferramenta enxuta, rápida e fácil de usar. Sem recurso que ninguém usa, sem tela confusa, sem complicação para a equipe.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Nada de sistema genérico que tenta servir todo mundo e não serve ninguém direito. O software nasce do seu fluxo, com as telas que a sua equipe usa de verdade, e muda junto quando a operação cresce.
              </p>
              <ul className="mt-6 space-y-3">
                {["Entendimento do fluxo desde a primeira conversa", "Sistema enxuto, rápido e fácil de usar", "Ferramenta que acompanha o crescimento da operação", "Telas simples, que a equipe aprende rápido", "Só o que você usa, sem recurso parado", "Acompanhamento depois da entrega"].map((item) => (
                  <li key={item} className="flex items-start gap-3 font-medium">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" /> {item}
                  </li>
                ))}
              </ul>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-glow mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3 font-bold text-[#050d1f] sm:w-auto">
                Quero um software sob medida <ArrowRight className="h-5 w-5" />
              </a>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  { n: "01", title: "Conversa", text: "A equipe entende como a sua operação funciona hoje." },
                  { n: "02", title: "Desenho", text: "O fluxo é desenhado para o seu jeito de trabalhar." },
                  { n: "03", title: "Entrega", text: "O sistema entra no ar e a equipe aprende a usar." },
                  { n: "04", title: "Acompanhamento", text: "O software acompanha o crescimento da operação." },
                ].map((item) => (
                  <div key={item.n} className="card-premium p-4">
                    <span className="text-gradient text-xl font-black">{item.n}</span>
                    <h3 className="mt-1 text-sm font-bold">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="reveal order-2 lg:order-1">
              <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">Serviços de T.I</p>
              <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">Nada parado no meio do movimento</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Computadores, rede e impressoras sempre funcionando. Quando surge qualquer imprevisto no dia a dia, o suporte responde rápido e resolve sem enrolação.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                O trabalho é de prevenção, não só de apagar incêndio. A equipe acompanha os equipamentos, organiza a rede e deixa o backup em dia, para o problema ser resolvido antes de parar a venda.
              </p>
              <ul className="mt-6 space-y-3">
                {["Resposta rápida quando surge um imprevisto", "Prevenção para nada parar no movimento", "Backup e segurança dos dados da empresa", "Organização da rede e dos equipamentos"].map((item) => (
                  <li key={item} className="flex items-start gap-3 font-medium">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" /> {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  { icon: Laptop, label: "Computadores" },
                  { icon: Wifi, label: "Rede" },
                  { icon: Printer, label: "Impressoras" },
                  { icon: Server, label: "Servidores" },
                  { icon: ShieldCheck, label: "Backup e segurança" },
                  { icon: Wrench, label: "Suporte remoto" },
                ].map((item) => (
                  <div key={item.label} className="card-premium flex items-center gap-3 p-4">
                    <item.icon className="h-6 w-6 shrink-0 text-cyan-300" />
                    <span className="font-bold">{item.label}</span>
                  </div>
                ))}
              </div>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-glow mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3 font-bold text-[#050d1f] sm:w-auto">
                Preciso de suporte de T.I <ArrowRight className="h-5 w-5" />
              </a>
            </div>
            <div className="reveal order-1 overflow-hidden rounded-3xl border border-cyan-400/20 shadow-2xl lg:order-2">
              <img src="/images/servico-ti.jpg" alt="Técnico de T.I. organizando rede e servidores" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>
        </section>

        <section id="clinica" className="bg-[#071633] py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div className="reveal overflow-hidden rounded-3xl border border-cyan-400/20 shadow-2xl">
              <img src="/images/servico-clinica.jpg" alt="TV indoor em sala de espera de clínica mostrando chamada de paciente" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="reveal">
              <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">Para clínicas</p>
              <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">A chamada na TV, sem grito e sem confusão na sala de espera</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                O paciente é chamado na TV da sala de espera, com senha e nome bem visíveis. A recepção chama pelo sistema, sem gritar nome no corredor, e quem espera sabe a sua vez sem ficar perguntando.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                A sala fica mais calma, a recepção trabalha organizada e o paciente chega no consultório certo, na hora certa, sem erro de chamada.
              </p>
              <ul className="mt-6 space-y-3">
                {["Chamada na TV da sala de espera, com senha e nome", "Sem grito no corredor e sem paciente perdido", "Recepção organizada, com a fila sob controle", "Tela clara, que todo mundo na sala consegue ler"].map((item) => (
                  <li key={item} className="flex items-start gap-3 font-medium">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" /> {item}
                  </li>
                ))}
              </ul>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-glow mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3 font-bold text-[#050d1f] sm:w-auto">
                Quero a chamada na TV para a minha clínica <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div className="mx-auto mt-10 grid max-w-7xl gap-4 px-4 sm:grid-cols-3 sm:px-6">
            {[
              { n: "01", title: "Recepção chama", text: "A recepção chama o paciente pelo sistema, sem sair do lugar e sem gritar." },
              { n: "02", title: "TV mostra a vez", text: "A TV da sala de espera mostra a senha, o nome e o consultório, bem visível para todo mundo." },
              { n: "03", title: "Paciente vai ao consultório", text: "O paciente vê a sua vez na tela e vai direto ao consultório certo, sem confusão." },
            ].map((item) => (
              <article key={item.n} className="card-premium reveal p-4 sm:p-5">
                <span className="text-gradient text-2xl font-black">{item.n}</span>
                <h3 className="mt-2 text-base font-bold">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="ia-visao" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="reveal order-2 lg:order-1">
              <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">Inteligência artificial</p>
              <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">I.A que enxerga e transforma imagem em informação</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                A inteligência artificial usa as câmeras para enxergar e transformar imagem em informação, como detecção, contagem e leitura de cena. O que hoje depende só do olho humano passa a ser feito pelo sistema, na hora, sem cansaço e sem distração.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                A equipe da AWP Systems estuda a sua operação e desenvolve a automação para o que você precisa, sem prometer o que não dá para medir. Cada projeto nasce do problema real da empresa, e não de uma ferramenta pronta que não cabe na sua rotina.
              </p>
              <ul className="mt-6 space-y-3">
                {["Câmeras que viram dados para a decisão", "Detecção e contagem automática, na hora", "Automação feita para a sua operação, e não genérica"].map((item) => (
                  <li key={item} className="flex items-start gap-3 font-medium">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" /> {item}
                  </li>
                ))}
              </ul>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-glow mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3 font-bold text-[#050d1f] sm:w-auto">
                Quero I.A com visão computacional <ArrowRight className="h-5 w-5" />
              </a>
            </div>
            <div className="reveal order-1 overflow-hidden rounded-3xl border border-cyan-400/20 shadow-2xl lg:order-2">
              <img src="/images/servico-ia-visao.jpg" alt="Sistema de inteligência artificial com visão computacional analisando imagens em monitor" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { icon: Eye, title: "Detecção", text: "O sistema detecta o que aparece na câmera e avisa na hora, sem depender de alguém olhando a tela o tempo todo." },
              { icon: CheckCircle2, title: "Contagem", text: "Contagem automática de pessoas, veículos e objetos, com o número certo para a decisão." },
              { icon: Monitor, title: "Leitura de cena", text: "A imagem vira informação organizada, para a equipe saber o que está acontecendo sem ir até o lugar." },
            ].map((item) => (
              <article key={item.title} className="card-premium reveal p-4 sm:p-5">
                <item.icon className="h-6 w-6 text-cyan-300" />
                <h3 className="mt-3 text-base font-bold">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="totem-fila" className="bg-[#071633] py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div className="reveal overflow-hidden rounded-3xl border border-cyan-400/20 shadow-2xl">
              <img src="/images/servico-totem-fila.jpg" alt="Totem de autoatendimento em recepção de hospital com sistema de fila" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="reveal">
              <p className="text-sm font-bold tracking-widest text-cyan-300 uppercase">Para hospitais e clínicas</p>
              <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">Totem na entrada e fila andando sem confusão</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                O paciente chega, retira a senha no totem de autoatendimento e espera a sua vez com calma. A recepção não precisa anotar nada na mão e a fila anda na ordem certa, sem fura-fila e sem reclamação.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                O painel mostra a senha chamada e o consultório, e o sistema organiza a fila por ordem de chegada e por prioridade. O hospital e a clínica atendem mais gente no dia, com a recepção tranquila e o paciente sabendo a sua vez.
              </p>
              <ul className="mt-6 space-y-3">
                {["Totem de autoatendimento para retirar a senha", "Fila por ordem de chegada e por prioridade", "Painel com a senha chamada e o consultório", "Recepção sem papel e sem confusão"].map((item) => (
                  <li key={item} className="flex items-start gap-3 font-medium">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" /> {item}
                  </li>
                ))}
              </ul>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-glow mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3 font-bold text-[#050d1f] sm:w-auto">
                Quero totem e sistema de fila para a minha clínica <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div className="mx-auto mt-10 grid max-w-7xl gap-4 px-4 sm:grid-cols-3 sm:px-6">
            {[
              { n: "01", title: "Paciente retira a senha", text: "No totem de autoatendimento, sem passar pela recepção e sem fila no balcão." },
              { n: "02", title: "Painel mostra a vez", text: "A senha chamada aparece no painel, com o consultório e a ordem da fila." },
              { n: "03", title: "Atendimento na hora certa", text: "O paciente vai ao consultório na sua vez, sem confusão e sem espera sem fim." },
            ].map((item) => (
              <article key={item.n} className="card-premium reveal p-4 sm:p-5">
                <span className="text-gradient text-2xl font-black">{item.n}</span>
                <h3 className="mt-2 text-base font-bold">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{item.text}</p>
              </article>
            ))}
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
            {faqs.map((faq, index) => (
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

      <footer className="border-t border-white/10 bg-[#03081a]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
          <div>
            <img src="/logo-v2.png" alt="AWP Systems" className="h-12 w-auto" />
            <p className="mt-4 max-w-sm leading-relaxed text-slate-400">
              Software house com PDV para todos os segmentos, sistema automatizado de balança, chamada de pacientes com TV indoor, totens e sistema de fila para hospitais e clínicas, software sob medida, I.A com visão computacional e serviços de T.I.
            </p>
          </div>
          <div>
            <h3 className="font-black">Serviços</h3>
            <ul className="mt-4 space-y-2 text-slate-400">
              <li>Software house</li>
              <li>Desenvolvimento de software</li>
              <li>PDV para estabelecimento comercial</li>
              <li>Sistema automatizado de balança</li>
              <li>Serviços de T.I</li>
              <li>Sistema de chamada de pacientes com TV indoor</li>
              <li>Totens e sistema de fila para hospitais e clínicas</li>
              <li>Desenvolvimento de I.A com visão computacional</li>
            </ul>
          </div>
          <div>
            <h3 className="font-black">Contato</h3>
            <p className="mt-4 text-slate-400">WhatsApp</p>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="mt-1 inline-block text-base font-bold text-cyan-300 hover:text-cyan-200">
              {WHATSAPP_LABEL}
            </a>
            <p className="mt-4 text-sm text-slate-500">Fale direto com a equipe e conte o que mais trava na sua operação.</p>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-sm text-slate-500">
          © 2026 AWP Systems. Todos os direitos reservados.
        </div>
      </footer>

      <a
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar com a AWP Systems no WhatsApp"
        className="animate-pulse-ring fixed right-4 bottom-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-2xl transition hover:scale-110 sm:right-6 sm:bottom-6 sm:h-16 sm:w-16"
      >
        <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />
      </a>
    </div>
  );
}
