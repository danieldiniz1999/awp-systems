import type { LucideIcon } from "lucide-react";
import {
  Building2,
  CheckCircle2,
  Clock,
  Code2,
  Eye,
  Laptop,
  Monitor,
  Printer,
  Scale,
  Server,
  ShieldCheck,
  ShoppingCart,
  Ticket,
  Wifi,
  Wrench,
} from "lucide-react";

export type ServiceStep = {
  n: string;
  title: string;
  text: string;
  video?: string;
  poster?: string;
  image?: string;
  imageAlt?: string;
};

export type ServiceExtraCard = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export type ServiceCareItem = {
  icon: LucideIcon;
  label: string;
};

export type ServiceDetail = {
  slug: string;
  id: string;
  icon: LucideIcon;
  title: string;
  shortTitle: string;
  image: string;
  alt: string;
  text: string;
  points: string[];
  eyebrow: string;
  detailTitle: string;
  intro: string[];
  benefits: string[];
  steps?: ServiceStep[];
  extraTitle?: string;
  extraCards?: ServiceExtraCard[];
  careItems?: ServiceCareItem[];
  audiences?: string[];
  figure?: { image: string; alt: string; caption: string };
  faqIndexes: number[];
  ctaLabel: string;
};

export const services: ServiceDetail[] = [
  {
    slug: "software-house",
    id: "software-house",
    icon: Building2,
    title: "Software house",
    shortTitle: "Software house",
    image: "/images/servico-software-house.jpg",
    alt: "Equipe da AWP Systems trabalhando em software em escritório moderno",
    text: "Uma casa de software completa para o seu comércio, do primeiro desenho da ideia até o sistema rodando no dia a dia.",
    points: [
      "Equipe focada em software para comércio",
      "Sistema pensado para a sua rotina",
      "Acompanhamento depois da entrega",
    ],
    eyebrow: "Software house",
    detailTitle: "Uma casa de software para o seu comércio",
    intro: [
      "A equipe entende a sua operação desde a primeira conversa e entrega uma ferramenta enxuta, rápida e fácil de usar. Sem recurso que ninguém usa, sem tela confusa, sem complicação para a equipe.",
      "Nada de sistema genérico que tenta servir todo mundo e não serve ninguém direito. O software nasce do seu fluxo, com as telas que a sua equipe usa de verdade, e muda junto quando a operação cresce.",
    ],
    benefits: [
      "Entendimento do fluxo desde a primeira conversa",
      "Sistema enxuto, rápido e fácil de usar",
      "Ferramenta que acompanha o crescimento da operação",
      "Telas simples, que a equipe aprende rápido",
      "Só o que você usa, sem recurso parado",
      "Acompanhamento depois da entrega",
    ],
    steps: [
      { n: "01", title: "Conversa", text: "A equipe entende como a sua operação funciona hoje." },
      { n: "02", title: "Desenho", text: "O fluxo é desenhado para o seu jeito de trabalhar." },
      { n: "03", title: "Entrega", text: "O sistema entra no ar e a equipe aprende a usar." },
      { n: "04", title: "Acompanhamento", text: "O software acompanha o crescimento da operação." },
    ],
    faqIndexes: [3, 4],
    ctaLabel: "Quero um software sob medida",
  },
  {
    slug: "desenvolvimento-de-software",
    id: "desenvolvimento",
    icon: Code2,
    title: "Desenvolvimento de software",
    shortTitle: "Desenvolvimento de software",
    image: "/images/servico-desenvolvimento.jpg",
    alt: "Desenvolvimento de software em laptop com dashboard moderno",
    text: "Software sob medida, enxuto e rápido, feito para o fluxo real da sua empresa, sem recurso que ninguém usa.",
    points: [
      "Ferramenta feita para o seu fluxo",
      "Sistema rápido e fácil de usar",
      "Evolução conforme a operação cresce",
    ],
    eyebrow: "Software sob medida",
    detailTitle: "Feito para o seu fluxo, e não o contrário",
    intro: [
      "Software sob medida, enxuto e rápido, feito para o fluxo real da sua empresa, sem recurso que ninguém usa.",
      "A equipe entende a sua operação desde a primeira conversa e entrega uma ferramenta enxuta, rápida e fácil de usar. Sem recurso que ninguém usa, sem tela confusa, sem complicação para a equipe.",
      "Nada de sistema genérico que tenta servir todo mundo e não serve ninguém direito. O software nasce do seu fluxo, com as telas que a sua equipe usa de verdade, e muda junto quando a operação cresce.",
    ],
    benefits: [
      "Entendimento do fluxo desde a primeira conversa",
      "Sistema enxuto, rápido e fácil de usar",
      "Ferramenta que acompanha o crescimento da operação",
      "Telas simples, que a equipe aprende rápido",
      "Só o que você usa, sem recurso parado",
      "Acompanhamento depois da entrega",
    ],
    steps: [
      { n: "01", title: "Conversa", text: "A equipe entende como a sua operação funciona hoje." },
      { n: "02", title: "Desenho", text: "O fluxo é desenhado para o seu jeito de trabalhar." },
      { n: "03", title: "Entrega", text: "O sistema entra no ar e a equipe aprende a usar." },
      { n: "04", title: "Acompanhamento", text: "O software acompanha o crescimento da operação." },
    ],
    faqIndexes: [3, 4],
    ctaLabel: "Quero um software sob medida",
  },
  {
    slug: "pdv",
    id: "pdv",
    icon: ShoppingCart,
    title: "PDV para estabelecimento comercial, todos os segmentos",
    shortTitle: "PDV",
    image: "/images/servico-pdv.jpg",
    alt: "PDV moderno em caixa de loja atendendo cliente",
    text: "PDV simples para a equipe operar, que não trava no movimento e deixa o controle de vendas muito mais fácil.",
    points: [
      "Operação simples para a equipe",
      "Controle de vendas organizado",
      "Funciona em loja, mercado, restaurante e mais",
    ],
    eyebrow: "PDV",
    detailTitle: "PDV que não trava no movimento",
    intro: [
      "PDV simples para a equipe operar, que não trava no movimento e deixa o controle de vendas muito mais fácil.",
      "O PDV foi pensado para estabelecimento comercial de todos os segmentos, como loja, mercado, restaurante, padaria, lanchonete e variedades. A operação é simples para a equipe e o controle de vendas fica organizado no dia a dia.",
    ],
    benefits: [
      "Operação simples para a equipe",
      "Não trava no movimento de fim de semana",
      "Controle de vendas organizado",
      "Funciona em loja, mercado, restaurante e mais",
    ],
    steps: [
      {
        n: "01",
        title: "Vai direto para o PDV",
        text: "O valor pesado chega direto no PDV, a venda é registrada e o atendimento segue rápido, sem fila parada.",
        video: "/videos/pdv.mp4",
        poster: "/videos/pdv-poster.jpg",
      },
      {
        n: "02",
        title: "Caixa fecha certinho",
        text: "Venda, peso e pagamento ficam juntos no mesmo fluxo, e o fechamento de caixa no fim do dia bate certinho.",
        image: "/images/secao-fluxo.jpg",
        imageAlt: "Balança, PDV e impressora de cupom em balcão de restaurante",
      },
    ],
    audiences: ["Padaria", "Restaurante", "Mercado", "Loja", "Lanchonete", "Self-service"],
    faqIndexes: [0, 6],
    ctaLabel: "Quero o PDV para o meu comércio",
  },
  {
    slug: "balanca-automatizada",
    id: "balanca",
    icon: Scale,
    title: "Sistema automatizado de balança para restaurante, padaria e afins",
    shortTitle: "Balança automática",
    image: "/images/servico-balanca.jpg",
    alt: "Balança digital de restaurante pesando prato no self-service",
    text: "A balança fala com o PDV e com o caixa, sem digitação manual, sem erro de peso e sem fila parada no almoço.",
    points: [
      "Pesagem precisa e automática",
      "Menos erro de digitação",
      "Atendimento mais rápido na fila",
    ],
    eyebrow: "Balança automática",
    detailTitle: "Da balança até o caixa, sem digitação e sem erro",
    intro: [
      "O fluxo foi desenhado para o horário de pico, quando não dá para parar, conferir papel e digitar peso na mão. A balança pesa, o PDV registra e o caixa recebe o valor certo, tudo no mesmo caminho, sem papel passando de mão em mão.",
      "Quem opera não precisa decorar nada e nem fazer conta na cabeça. O sistema mostra o valor pesado na tela, a venda entra no PDV e o pagamento fecha no caixa, do jeito que o cliente espera.",
    ],
    benefits: [
      "Pesagem precisa e automática",
      "Menos erro de digitação",
      "Atendimento mais rápido na fila",
    ],
    steps: [
      {
        n: "01",
        title: "Pesa na balança",
        text: "O cliente coloca o prato ou o produto na balança e o peso é registrado na hora, com precisão, sem digitação manual.",
        video: "/videos/balanca.mp4",
        poster: "/videos/balanca-poster.jpg",
      },
      {
        n: "02",
        title: "Vai direto para o PDV",
        text: "O valor pesado chega direto no PDV, a venda é registrada e o atendimento segue rápido, sem fila parada.",
        video: "/videos/pdv.mp4",
        poster: "/videos/pdv-poster.jpg",
      },
      {
        n: "03",
        title: "Caixa fecha certinho",
        text: "Venda, peso e pagamento ficam juntos no mesmo fluxo, e o fechamento de caixa no fim do dia bate certinho.",
        image: "/images/secao-fluxo.jpg",
        imageAlt: "Balança, PDV e impressora de cupom em balcão de restaurante",
      },
    ],
    extraTitle: "O que muda no dia a dia",
    extraCards: [
      {
        icon: ShieldCheck,
        title: "Menos erro",
        text: "Sem digitação manual do peso, sem valor trocado e sem retrabalho no fechamento do dia.",
      },
      {
        icon: Clock,
        title: "Fila mais rápida",
        text: "Pesar e vender no mesmo fluxo tira a fila do lugar e deixa a mesa livre mais rápido.",
      },
      {
        icon: CheckCircle2,
        title: "Fechamento confiável",
        text: "Venda, peso e pagamento juntos, e o caixa do fim do dia bate com o que foi vendido.",
      },
    ],
    audiences: ["Padaria", "Restaurante", "Mercado", "Loja", "Lanchonete", "Self-service"],
    figure: {
      image: "/images/servico-padaria.jpg",
      alt: "Balança de padaria pesando pães frescos em vitrine",
      caption:
        "Padaria, restaurante, mercado ou loja, o fluxo é o mesmo: pesar, vender e fechar o caixa sem erro.",
    },
    faqIndexes: [1, 2],
    ctaLabel: "Quero a balança automatizada",
  },
  {
    slug: "servicos-de-ti",
    id: "ti",
    icon: Wrench,
    title: "Serviços de T.I",
    shortTitle: "Serviços de T.I",
    image: "/images/servico-ti.jpg",
    alt: "Técnico de T.I. organizando rede e servidores",
    text: "Computadores, rede e impressoras sempre funcionando, com suporte que responde rápido quando surge um imprevisto.",
    points: [
      "Computadores, rede e impressoras",
      "Suporte rápido no dia a dia",
      "Prevenção para nada parar no movimento",
    ],
    eyebrow: "Serviços de T.I",
    detailTitle: "Nada parado no meio do movimento",
    intro: [
      "Computadores, rede e impressoras sempre funcionando. Quando surge qualquer imprevisto no dia a dia, o suporte responde rápido e resolve sem enrolação.",
      "O trabalho é de prevenção, não só de apagar incêndio. A equipe acompanha os equipamentos, organiza a rede e deixa o backup em dia, para o problema ser resolvido antes de parar a venda.",
    ],
    benefits: [
      "Resposta rápida quando surge um imprevisto",
      "Prevenção para nada parar no movimento",
      "Backup e segurança dos dados da empresa",
      "Organização da rede e dos equipamentos",
    ],
    extraTitle: "O que a T.I cuida",
    careItems: [
      { icon: Laptop, label: "Computadores" },
      { icon: Wifi, label: "Rede" },
      { icon: Printer, label: "Impressoras" },
      { icon: Server, label: "Servidores" },
      { icon: ShieldCheck, label: "Backup e segurança" },
      { icon: Wrench, label: "Suporte remoto" },
    ],
    faqIndexes: [5],
    ctaLabel: "Preciso de suporte de T.I",
  },
  {
    slug: "chamada-de-pacientes",
    id: "clinica",
    icon: Monitor,
    title: "Sistema de chamada de pacientes com TV indoor para clínica",
    shortTitle: "Chamada de pacientes",
    image: "/images/servico-clinica.jpg",
    alt: "TV indoor em sala de espera de clínica mostrando chamada de paciente",
    text: "A chamada do paciente aparece na TV da sala de espera, com senha e nome, sem gritar nome no corredor e sem deixar ninguém perdido na fila.",
    points: [
      "Chamada na TV da sala de espera",
      "Senha e nome bem visíveis",
      "Recepção organizada e sem confusão",
    ],
    eyebrow: "Para clínicas",
    detailTitle: "A chamada na TV, sem grito e sem confusão na sala de espera",
    intro: [
      "O paciente é chamado na TV da sala de espera, com senha e nome bem visíveis. A recepção chama pelo sistema, sem gritar nome no corredor, e quem espera sabe a sua vez sem ficar perguntando.",
      "A sala fica mais calma, a recepção trabalha organizada e o paciente chega no consultório certo, na hora certa, sem erro de chamada.",
    ],
    benefits: [
      "Chamada na TV da sala de espera, com senha e nome",
      "Sem grito no corredor e sem paciente perdido",
      "Recepção organizada, com a fila sob controle",
      "Tela clara, que todo mundo na sala consegue ler",
    ],
    steps: [
      {
        n: "01",
        title: "Recepção chama",
        text: "A recepção chama o paciente pelo sistema, sem sair do lugar e sem gritar.",
      },
      {
        n: "02",
        title: "TV mostra a vez",
        text: "A TV da sala de espera mostra a senha, o nome e o consultório, bem visível para todo mundo.",
      },
      {
        n: "03",
        title: "Paciente vai ao consultório",
        text: "O paciente vê a sua vez na tela e vai direto ao consultório certo, sem confusão.",
      },
    ],
    faqIndexes: [7],
    ctaLabel: "Quero a chamada na TV para a minha clínica",
  },
  {
    slug: "ia-visao-computacional",
    id: "ia-visao",
    icon: Eye,
    title: "Desenvolvimento de I.A com visão computacional",
    shortTitle: "I.A com visão computacional",
    image: "/images/servico-ia-visao.jpg",
    alt: "Sistema de inteligência artificial com visão computacional analisando imagens em monitor",
    text: "Inteligência artificial que enxerga pelas câmeras e transforma imagem em informação, para automatizar o que hoje depende só do olho humano.",
    points: [
      "Câmeras que viram dados",
      "Detecção e contagem automática",
      "Automação feita para a sua operação",
    ],
    eyebrow: "Inteligência artificial",
    detailTitle: "I.A que enxerga e transforma imagem em informação",
    intro: [
      "A inteligência artificial usa as câmeras para enxergar e transformar imagem em informação, como detecção, contagem e leitura de cena. O que hoje depende só do olho humano passa a ser feito pelo sistema, na hora, sem cansaço e sem distração.",
      "A equipe da AWP Systems estuda a sua operação e desenvolve a automação para o que você precisa, sem prometer o que não dá para medir. Cada projeto nasce do problema real da empresa, e não de uma ferramenta pronta que não cabe na sua rotina.",
    ],
    benefits: [
      "Câmeras que viram dados para a decisão",
      "Detecção e contagem automática, na hora",
      "Automação feita para a sua operação, e não genérica",
    ],
    extraTitle: "O que a I.A faz",
    extraCards: [
      {
        icon: Eye,
        title: "Detecção",
        text: "O sistema detecta o que aparece na câmera e avisa na hora, sem depender de alguém olhando a tela o tempo todo.",
      },
      {
        icon: CheckCircle2,
        title: "Contagem",
        text: "Contagem automática de pessoas, veículos e objetos, com o número certo para a decisão.",
      },
      {
        icon: Monitor,
        title: "Leitura de cena",
        text: "A imagem vira informação organizada, para a equipe saber o que está acontecendo sem ir até o lugar.",
      },
    ],
    faqIndexes: [9],
    ctaLabel: "Quero I.A com visão computacional",
  },
  {
    slug: "totem-e-fila",
    id: "totem-fila",
    icon: Ticket,
    title: "Totens e sistema de fila para hospitais e clínicas",
    shortTitle: "Totem e fila",
    image: "/images/servico-totem-fila.jpg",
    alt: "Totem de autoatendimento em recepção de hospital com sistema de fila",
    text: "O paciente retira a senha no totem de autoatendimento e acompanha a sua vez no painel, sem fila na recepção e sem confusão na sala de espera.",
    points: [
      "Totem de autoatendimento para retirar a senha",
      "Fila organizada por ordem de chegada",
      "Painel com a vez de cada paciente",
    ],
    eyebrow: "Para hospitais e clínicas",
    detailTitle: "Totem na entrada e fila andando sem confusão",
    intro: [
      "O paciente chega, retira a senha no totem de autoatendimento e espera a sua vez com calma. A recepção não precisa anotar nada na mão e a fila anda na ordem certa, sem fura-fila e sem reclamação.",
      "O painel mostra a senha chamada e o consultório, e o sistema organiza a fila por ordem de chegada e por prioridade. O hospital e a clínica atendem mais gente no dia, com a recepção tranquila e o paciente sabendo a sua vez.",
    ],
    benefits: [
      "Totem de autoatendimento para retirar a senha",
      "Fila por ordem de chegada e por prioridade",
      "Painel com a senha chamada e o consultório",
      "Recepção sem papel e sem confusão",
    ],
    steps: [
      {
        n: "01",
        title: "Paciente retira a senha",
        text: "No totem de autoatendimento, sem passar pela recepção e sem fila no balcão.",
      },
      {
        n: "02",
        title: "Painel mostra a vez",
        text: "A senha chamada aparece no painel, com o consultório e a ordem da fila.",
      },
      {
        n: "03",
        title: "Atendimento na hora certa",
        text: "O paciente vai ao consultório na sua vez, sem confusão e sem espera sem fim.",
      },
    ],
    faqIndexes: [8],
    ctaLabel: "Quero totem e sistema de fila para a minha clínica",
  },
];

export function getService(slug: string): ServiceDetail | undefined {
  return services.find((service) => service.slug === slug);
}

export const homeFaqs = [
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
