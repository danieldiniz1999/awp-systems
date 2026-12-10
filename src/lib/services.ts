import type { LucideIcon } from "lucide-react";
import {
  CheckCircle2,
  ChefHat,
  Clock,
  Croissant,
  Eye,
  Laptop,
  Monitor,
  Network,
  Printer,
  Sandwich,
  Server,
  ShieldCheck,
  ShoppingCart,
  Stethoscope,
  Store,
  UtensilsCrossed,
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
    slug: "sistema-para-bar-e-jantinha",
    id: "bar-e-jantinha",
    icon: UtensilsCrossed,
    title: "Sistema para Bar e Jantinha",
    shortTitle: "Bar e Jantinha",
    image: "/images/servico-bar-jantinha.jpg",
    alt: "Bar e jantinha com mesas, garçom servindo e balcão com bebidas",
    text: "Sistema para bar e jantinha com mesa, comanda, cozinha e caixa no mesmo fluxo, para o atendimento não travar no horário de pico.",
    points: [
      "Mesa e comanda organizadas",
      "Pedido vai direto para a cozinha",
      "Caixa fecha certinho no fim do dia",
    ],
    eyebrow: "Para bar e jantinha",
    detailTitle: "Mesa, comanda e cozinha no mesmo fluxo",
    intro: [
      "O pedido da mesa vai direto para a cozinha, sem papel passando de mão em mão e sem pedido perdido no caminho. A comanda fica organizada do início ao fim, e o garçom atende sem precisar correr atrás de anotação.",
      "No horário de pico, quando a casa lota, o sistema segura o movimento: mesa aberta, pedido na cozinha e conta fechando no caixa, tudo no mesmo caminho.",
    ],
    benefits: [
      "Mesa e comanda organizadas do início ao fim",
      "Pedido vai direto para a cozinha, sem papel perdido",
      "Conta fechada no caixa sem erro",
      "Atendimento rápido no horário de pico",
      "Fechamento do dia batendo com o que foi vendido",
    ],
    steps: [
      {
        n: "01",
        title: "Mesa aberta",
        text: "O garçom abre a mesa e anota o pedido na comanda, sem papel solto.",
      },
      {
        n: "02",
        title: "Pedido na cozinha",
        text: "O pedido chega direto na cozinha e o preparo começa na hora.",
      },
      {
        n: "03",
        title: "Conta e caixa",
        text: "A conta fecha na mesa e o pagamento entra no caixa, sem erro.",
      },
    ],
    audiences: ["Bar", "Jantinha", "Restaurante", "Espetinho"],
    faqIndexes: [1],
    ctaLabel: "Quero o sistema para o meu bar",
  },
  {
    slug: "sistema-para-lanchonete",
    id: "lanchonete",
    icon: Sandwich,
    title: "Sistema para Lanchonete",
    shortTitle: "Lanchonete",
    image: "/images/servico-lanchonete.jpg",
    alt: "Balcão de lanchonete com atendente servindo cliente e lanches na vitrine",
    text: "Sistema para lanchonete com pedido rápido no balcão, cozinha organizada e caixa fechando certo, sem fila parada no lanche.",
    points: [
      "Pedido rápido no balcão",
      "Cozinha sem pedido perdido",
      "Caixa e vendas organizados",
    ],
    eyebrow: "Para lanchonete",
    detailTitle: "Pedido rápido no balcão, cozinha sem confusão",
    intro: [
      "Na lanchonete o cliente não quer esperar. O pedido entra no balcão, vai direto para a cozinha e sai rápido, sem fila parada e sem pedido trocado.",
      "O sistema organiza o pedido do início ao fim: balcão, cozinha e caixa no mesmo fluxo, para a equipe atender mais gente no mesmo tempo.",
    ],
    benefits: [
      "Pedido rápido no balcão, sem fila parada",
      "Cozinha recebe o pedido na hora, sem papel",
      "Sem pedido trocado e sem retrabalho",
      "Caixa organizado e fechamento confiável",
      "Atendimento ágil no horário de pico",
    ],
    steps: [
      {
        n: "01",
        title: "Pedido no balcão",
        text: "O cliente pede no balcão e o pedido já entra no sistema.",
      },
      {
        n: "02",
        title: "Preparo na cozinha",
        text: "A cozinha recebe o pedido na hora e prepara sem papel perdido.",
      },
      {
        n: "03",
        title: "Entrega e caixa",
        text: "O lanche sai rápido e o pagamento fecha no caixa, sem erro.",
      },
    ],
    audiences: ["Lanchonete", "Hamburgueria", "Cafeteria"],
    faqIndexes: [2],
    ctaLabel: "Quero o sistema para a minha lanchonete",
  },
  {
    slug: "sistema-para-panificadora",
    id: "panificadora",
    icon: Croissant,
    title: "Sistema para Panificadora",
    shortTitle: "Panificadora",
    image: "/images/servico-padaria.jpg",
    alt: "Balança de panificadora pesando pães frescos em vitrine",
    text: "Sistema para panificadora com pesagem precisa na balança, PDV rápido e caixa fechando certo no alto giro da manhã e do fim da tarde.",
    points: [
      "Pesagem precisa na balança",
      "PDV rápido no alto giro",
      "Caixa fecha certinho",
    ],
    eyebrow: "Para panificadora",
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
    audiences: ["Panificadora", "Padaria", "Confeitaria"],
    faqIndexes: [3],
    ctaLabel: "Quero o sistema para a minha panificadora",
  },
  {
    slug: "sistema-para-restaurante",
    id: "restaurante",
    icon: ChefHat,
    title: "Sistema para Restaurante",
    shortTitle: "Restaurante",
    image: "/images/servico-balanca.jpg",
    alt: "Balança digital de restaurante pesando prato no self-service",
    text: "Sistema para restaurante com pesagem no self-service, PDV e caixa no mesmo fluxo, para o almoço andar rápido e o fechamento bater certinho.",
    points: [
      "Pesagem precisa no self-service",
      "Fila do almoço mais rápida",
      "Fechamento de caixa confiável",
    ],
    eyebrow: "Para restaurante",
    detailTitle: "Almoço rápido, pesagem certa e caixa fechando",
    intro: [
      "O fluxo foi desenhado para o horário de pico, quando não dá para parar, conferir papel e digitar peso na mão. A balança pesa, o PDV registra e o caixa recebe o valor certo, tudo no mesmo caminho, sem papel passando de mão em mão.",
      "Quem opera não precisa decorar nada e nem fazer conta na cabeça. O sistema mostra o valor pesado na tela, a venda entra no PDV e o pagamento fecha no caixa, do jeito que o cliente espera.",
    ],
    benefits: [
      "Pesagem precisa e automática",
      "Menos erro de digitação",
      "Atendimento mais rápido na fila",
      "Fechamento de caixa confiável no fim do dia",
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
    audiences: ["Restaurante", "Self-service", "Marmitex"],
    figure: {
      image: "/images/secao-fluxo.jpg",
      alt: "Balança, PDV e impressora de cupom em balcão de restaurante",
      caption:
        "Balança, PDV e caixa no mesmo fluxo: pesar, vender e fechar sem erro.",
    },
    faqIndexes: [4],
    ctaLabel: "Quero o sistema para o meu restaurante",
  },
  {
    slug: "sistema-para-clinica",
    id: "clinica",
    icon: Stethoscope,
    title: "Sistema para Clínica",
    shortTitle: "Clínica",
    image: "/images/servico-clinica.jpg",
    alt: "TV indoor em sala de espera de clínica mostrando chamada de paciente",
    text: "Sistema para clínica com chamada de pacientes na TV da sala de espera, recepção organizada e atendimento sem confusão.",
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
    audiences: ["Clínica", "Consultório"],
    faqIndexes: [5],
    ctaLabel: "Quero o sistema para a minha clínica",
  },
  {
    slug: "sistema-para-comercio",
    id: "comercio",
    icon: Store,
    title: "Sistema para Comércio",
    shortTitle: "Comércio",
    image: "/images/servico-comercio.jpg",
    alt: "Loja de variedades organizada com balcão de caixa e terminal de PDV",
    text: "Sistema para comércio com PDV, controle de vendas e caixa organizados, para loja, mercado e variedades venderem sem travar.",
    points: [
      "PDV simples para a equipe",
      "Controle de vendas organizado",
      "Caixa fecha certinho no fim do dia",
    ],
    eyebrow: "Para o comércio",
    detailTitle: "Vender, controlar e fechar o caixa sem travar",
    intro: [
      "O PDV foi pensado para estabelecimento comercial de todos os segmentos, como loja, mercado e variedades. A operação é simples para a equipe e o controle de vendas fica organizado no dia a dia.",
      "Venda, pagamento e fechamento andam juntos no mesmo sistema. A equipe vende sem complicação e o dono sabe o que entrou, o que saiu e o que ficou no caixa.",
    ],
    benefits: [
      "Operação simples para a equipe",
      "Não trava no movimento de fim de semana",
      "Controle de vendas organizado",
      "Funciona em loja, mercado e variedades",
      "Fechamento de caixa confiável",
    ],
    steps: [
      {
        n: "01",
        title: "Venda no PDV",
        text: "A venda é registrada no PDV, simples para a equipe operar.",
      },
      {
        n: "02",
        title: "Pagamento no caixa",
        text: "O pagamento entra no caixa junto com a venda, sem desencontro.",
      },
      {
        n: "03",
        title: "Fechamento do dia",
        text: "Venda e pagamento juntos, e o caixa do fim do dia bate certinho.",
      },
    ],
    audiences: ["Loja", "Mercado", "Variedades"],
    faqIndexes: [6],
    ctaLabel: "Quero o sistema para o meu comércio",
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
    faqIndexes: [0, 11],
    ctaLabel: "Quero o PDV para o meu comércio",
  },
  {
    slug: "suporte-de-ti",
    id: "suporte-ti",
    icon: Wrench,
    title: "Suporte de T.I",
    shortTitle: "Suporte de T.I",
    image: "/images/servico-ti.jpg",
    alt: "Técnico de T.I. organizando rede e servidores",
    text: "Computadores, rede e impressoras sempre funcionando, com suporte que responde rápido quando surge um imprevisto.",
    points: [
      "Computadores, rede e impressoras",
      "Suporte rápido no dia a dia",
      "Prevenção para nada parar no movimento",
    ],
    eyebrow: "Suporte de T.I",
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
    faqIndexes: [7],
    ctaLabel: "Preciso de suporte de T.I",
  },
  {
    slug: "redes",
    id: "redes",
    icon: Network,
    title: "Redes",
    shortTitle: "Redes",
    image: "/images/servico-redes.jpg",
    alt: "Rack de rede organizado com cabos e técnico conferindo as conexões",
    text: "Redes organizadas para a sua empresa: cabeamento, Wi-Fi e equipamentos no lugar, para a internet não cair no meio do movimento.",
    points: [
      "Wi-Fi estável em todo o salão",
      "Cabeamento organizado",
      "Internet sem cair no movimento",
    ],
    eyebrow: "Redes",
    detailTitle: "Internet estável, sem cair no meio do movimento",
    intro: [
      "Quando a rede cai, o PDV para, o cartão não passa e a venda trava. O serviço de redes deixa o cabeamento, o Wi-Fi e os equipamentos no lugar certo, para a internet segurar o movimento do dia.",
      "A equipe vê como está a rede hoje, organiza os cabos e ajusta o sinal, para a conexão alcançar o salão todo e o sistema não parar na hora que mais precisa.",
    ],
    benefits: [
      "Wi-Fi que alcança o salão todo",
      "Cabeamento organizado, sem fio solto",
      "Equipamentos de rede no lugar certo",
      "Internet estável para o PDV não parar",
      "Rede pronta para o movimento de fim de semana",
    ],
    steps: [
      {
        n: "01",
        title: "Visita e levantamento",
        text: "A equipe vê como está a rede hoje e onde o sinal falha.",
      },
      {
        n: "02",
        title: "Organização",
        text: "Cabeamento, roteador e Wi-Fi no lugar certo, sem gambiarra.",
      },
      {
        n: "03",
        title: "Rede no ar",
        text: "Internet estável, PDV funcionando e venda sem parar.",
      },
    ],
    audiences: ["Loja", "Restaurante", "Clínica", "Escritório"],
    faqIndexes: [8],
    ctaLabel: "Quero organizar a rede da minha empresa",
  },
  {
    slug: "projetos-com-ia",
    id: "projetos-ia",
    icon: Eye,
    title: "Projetos com IA",
    shortTitle: "Projetos com IA",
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
    ctaLabel: "Quero um projeto com IA",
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
    q: "Como funciona o sistema para bar e jantinha?",
    a: "A mesa é aberta e o pedido vai direto para a cozinha, sem papel passando de mão em mão. A comanda fica organizada do início ao fim e a conta fecha no caixa sem erro, mesmo no horário de pico, quando a casa lota.",
  },
  {
    q: "Como funciona o sistema para lanchonete?",
    a: "O pedido entra no balcão e vai direto para a cozinha, sem papel perdido. O lanche sai rápido, o pagamento fecha no caixa e a fila não para, nem no horário de pico.",
  },
  {
    q: "Como funciona o sistema para panificadora?",
    a: "A balança pesa o produto e envia o valor direto para o PDV e para o caixa, sem digitação manual. Isso reduz erro de digitação, deixa a pesagem precisa e agiliza o atendimento, principalmente no alto giro da manhã e do fim da tarde.",
  },
  {
    q: "Como funciona o sistema para restaurante?",
    a: "No self-service, a balança pesa o prato e envia o valor direto para o PDV e para o caixa, sem digitação manual. A fila do almoço anda mais rápida e o fechamento de caixa no fim do dia bate certinho.",
  },
  {
    q: "Como funciona o sistema para clínica?",
    a: "O paciente é chamado na TV da sala de espera, com senha e nome bem visíveis. A recepção chama pelo sistema, sem gritar nome no corredor, e quem espera sabe a sua vez sem ficar perguntando.",
  },
  {
    q: "Como funciona o sistema para comércio?",
    a: "O PDV registra a venda, o pagamento entra no caixa e o controle de vendas fica organizado no dia a dia. Funciona para loja, mercado e variedades, com operação simples para a equipe.",
  },
  {
    q: "O que o suporte de T.I cobre?",
    a: "O suporte de T.I cuida de computadores, rede e impressoras, para que nada pare no meio do movimento. Quando surge um imprevisto no dia a dia, o suporte responde rápido e resolve sem enrolação.",
  },
  {
    q: "O que o serviço de redes cobre?",
    a: "O serviço de redes organiza o cabeamento, o Wi-Fi e os equipamentos de rede da empresa, para a internet não cair no meio do movimento. A equipe vê como está a rede hoje, organiza os cabos e ajusta o sinal, para a conexão alcançar o salão todo e o PDV não parar.",
  },
  {
    q: "O que os projetos com IA fazem na prática?",
    a: "Eles usam as câmeras para enxergar e transformar imagem em informação, como detecção, contagem e leitura de cena. A equipe da AWP Systems estuda a sua operação e desenvolve a automação para o que você precisa, sem prometer o que não dá para medir.",
  },
  {
    q: "Como é a implantação e o treino da equipe?",
    a: "A implantação acompanha a rotina do seu comércio e inclui o treino da equipe para operar o sistema com segurança. A ideia é que no primeiro dia de movimento a equipe já saiba pesar, vender e fechar o caixa sem travar.",
  },
  {
    q: "O PDV trava no movimento de fim de semana?",
    a: "Os clientes relatam o contrário. A Patrícia Oliveira, de loja de roupas e variedades, conta que o sistema é simples para a equipe operar, não trava no movimento de fim de semana e facilita o controle de vendas.",
  },
  {
    q: "Como falo com a AWP Systems para começar?",
    a: "Pelo WhatsApp, no número (62) 99341-5011. Conte o seu segmento, se é restaurante, padaria, loja ou outro comércio, e o que mais trava hoje na sua operação. A equipe entende o seu fluxo e mostra o melhor caminho.",
  },
];
