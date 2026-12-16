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
  pain?: string;
  result?: string;
  benefits: string[];
  steps?: ServiceStep[];
  extraTitle?: string;
  extraCards?: ServiceExtraCard[];
  careItems?: ServiceCareItem[];
  audiences?: string[];
  figure?: { image: string; alt: string; caption: string };
  faqIndexes: number[];
  seoTitle: string;
  seoDescription: string;
  ctaLabel: string;
  whatsappMessage: string;
};

export const services: ServiceDetail[] = [
  {
    slug: "pdv",
    id: "pdv",
    icon: ShoppingCart,
    title: "PDV",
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
    detailTitle: "PDV que aguenta o movimento e não trava na hora da venda",
    intro: [
      "O PDV é o coração da venda. Se ele trava no fim de semana, a fila cresce, o cliente desiste e a loja perde venda na hora que mais vende. Sistema lento no caixa é prejuízo na certa.",
      "O PDV da AWP Systems foi feito para o movimento: simples para a equipe operar, firme no fim de semana e com o controle de vendas organizado no dia a dia. Venda registrada, pagamento no caixa e fechamento batendo, sem complicação.",
    ],
    pain: "PDV lento ou travado justo no movimento, fila crescendo no caixa e venda perdida na hora que a loja mais vende.",
    result:
      "Venda registrada sem travar, equipe operando com segurança e fechamento do dia batendo certinho.",
    benefits: [
      "Operação simples para a equipe",
      "Não trava no movimento de fim de semana",
      "Controle de vendas organizado",
      "Funciona em loja, mercado, restaurante e mais",
    ],
    steps: [
      {
        n: "01",
        title: "Venda registrada",
        text: "A venda é registrada no PDV, simples para a equipe operar, sem tela confusa.",
      },
      {
        n: "02",
        title: "Pagamento no caixa",
        text: "O pagamento entra no caixa junto com a venda, sem desencontro.",
      },
      {
        n: "03",
        title: "Fechamento do dia",
        text: "Venda e pagamento juntos no mesmo fluxo, e o caixa do fim do dia bate certinho.",
      },
    ],
    audiences: ["Padaria", "Restaurante", "Mercado", "Loja", "Lanchonete", "Self-service"],
    faqIndexes: [0, 11, 18, 25],
    ctaLabel: "Quero o PDV para o meu comércio",
    whatsappMessage: "Olá! Vi o site da AWP Systems e tenho interesse no PDV para o meu comércio.\n\nQuero entender como funciona a frente de caixa, o controle de estoque e o fechamento do dia, e como fica o investimento. Pode me passar mais informações?",
    seoTitle: "Sistema PDV para Comércio: Frente de Caixa Rápida | AWP Systems",
    seoDescription:
      "Sistema PDV para loja, mercado, restaurante e lanchonete: frente de caixa simples para a equipe, controle de vendas organizado e fechamento do dia sem erro. Fale no WhatsApp.",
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
    detailTitle: "A câmera enxerga, o sistema entende e você decide com informação, não no achismo",
    intro: [
      "Tem coisa na operação que o olho humano não dá conta: contar, conferir e acompanhar tudo na mão toma tempo, cansa e deixa passar o que a câmera veria na hora. E quando a informação chega atrasada, a decisão também atrasa.",
      "Os projetos com IA da AWP Systems usam as câmeras para transformar imagem em informação: detecção, contagem e leitura de cena, na hora. A equipe estuda a sua operação e desenvolve a automação para o que você precisa, sem prometer o que não dá para medir.",
    ],
    pain: "Contar e conferir tudo na mão, informação chegando atrasada e decisão tomada no achismo porque ninguém viu o que aconteceu.",
    result:
      "Imagem virando informação na hora, contagem e detecção automáticas e decisão tomada com o número certo.",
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
    faqIndexes: [9, 24, 16],
    ctaLabel: "Quero um projeto com IA",
    whatsappMessage: "Olá! Vi o site da AWP Systems e tenho interesse em um projeto com IA para a minha empresa.\n\nQuero entender o que dá para automatizar no meu caso, como funciona a implantação e como fica o investimento. Pode me passar mais informações?",
    seoTitle: "Projetos com IA e Visão Computacional para Empresas | AWP Systems",
    seoDescription:
      "Projetos com inteligência artificial e visão computacional sob medida: detecção, contagem e leitura de cena pelas câmeras da sua operação. Fale com a AWP Systems no WhatsApp.",
  },
  {
    slug: "redes",
    id: "redes",
    icon: Network,
    title: "Redes",
    shortTitle: "Redes",
    image: "/images/servico-redes.jpg",
    alt: "Rack de rede organizado com cabos e técnico conferindo as conexões",
    text: "Cabeamento, Wi-Fi e equipamentos no lugar, para a internet não cair no meio do movimento.",
    points: [
      "Wi-Fi estável em todo o salão",
      "Cabeamento organizado",
      "Internet sem cair no movimento",
    ],
    eyebrow: "Redes",
    detailTitle: "Wi-Fi forte no salão todo e internet que não cai na hora da venda",
    intro: [
      "Quando a rede cai, tudo para junto: o PDV não vende, o cartão não passa e a fila cresce no caixa. Wi-Fi fraco num canto do salão e cabo solto atrás do balcão são o tipo de problema que só aparece na hora que mais atrapalha.",
      "O serviço de redes da AWP Systems deixa o cabeamento, o Wi-Fi e os equipamentos no lugar certo. A equipe vê como está a rede hoje, organiza os cabos e ajusta o sinal, para a conexão alcançar o salão todo e a internet segurar o movimento do dia.",
    ],
    pain: "Internet caindo no meio do movimento, Wi-Fi que não alcança o salão, PDV parado e cartão sem passar na hora da venda.",
    result:
      "Internet estável no salão todo, PDV vendendo sem parar e rede pronta para o movimento de fim de semana.",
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
    faqIndexes: [8, 23, 16],
    ctaLabel: "Quero organizar a rede da minha empresa",
    whatsappMessage: "Olá! Vi o site da AWP Systems e tenho interesse no serviço de redes para a minha empresa.\n\nQuero organizar a rede e o wi-fi, deixar tudo estável e seguro, e entender como funciona o atendimento e o investimento. Pode me passar mais informações?",
    seoTitle: "Redes e Wi-Fi para Empresas: Cabeamento e Sinal Estável | AWP Systems",
    seoDescription:
      "Serviço de redes para empresas: cabeamento organizado, Wi-Fi alcançando o salão todo e equipamentos ajustados para a internet não cair no movimento. Peça uma avaliação.",
  },
  {
    slug: "sistema-para-bar-e-jantinha",
    id: "bar-e-jantinha",
    icon: UtensilsCrossed,
    title: "Sistema para Bar e Jantinha",
    shortTitle: "Bar e Jantinha",
    image: "/images/servico-bar-jantinha.jpg",
    alt: "Bar e jantinha com mesas, garçom servindo e balcão com bebidas",
    text: "Mesa, comanda, cozinha e caixa no mesmo fluxo, para o bar atender rápido no horário de pico sem pedido perdido.",
    points: [
      "Mesa e comanda organizadas",
      "Pedido vai direto para a cozinha",
      "Conta fechada certa no fim da noite",
    ],
    eyebrow: "Para bar e jantinha",
    detailTitle: "O bar cheio, a comanda em ordem e a conta fechando sem erro",
    intro: [
      "No bar e na jantinha, o movimento vem de uma vez: mesa cheia, pedido na boca do garçom, cozinha no limite. Quando a comanda é papel solto e o pedido passa de mão em mão, alguma coisa se perde no caminho, e o cliente sente na espera e na conta.",
      "O sistema da AWP Systems coloca mesa, comanda, cozinha e caixa no mesmo fluxo. O garçom anota na mesa, o pedido chega na cozinha na hora e a conta fecha no caixa sem erro. A casa atende mais gente, com menos correria e sem retrabalho.",
    ],
    pain: "Comanda em papel solto, pedido perdido entre a mesa e a cozinha, conta que não bate no fim da noite e cliente esperando enquanto a casa está cheia.",
    result:
      "Mesa atendida rápido, cozinha sem pedido perdido e conta fechada certa, noite após noite, mesmo com a casa lotada.",
    benefits: [
      "Mesa e comanda organizadas do início ao fim",
      "Pedido chega na cozinha na hora, sem papel perdido",
      "Conta fechada no caixa sem erro e sem discussão",
      "Atendimento rápido no horário de pico",
      "Fechamento da noite batendo com o que foi vendido",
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
        title: "Conta fechada",
        text: "A conta fecha na mesa e o pagamento entra no caixa, sem erro.",
      },
    ],
    audiences: ["Bar", "Jantinha", "Restaurante", "Espetinho"],
    faqIndexes: [1, 15, 25],
    ctaLabel: "Quero o sistema para o meu bar",
    whatsappMessage: "Olá! Vi o site da AWP Systems e tenho interesse no sistema para bar e jantinha.\n\nQuero entender como funcionam as comandas, o controle das mesas, a cozinha e o caixa, e como fica o investimento. Pode me passar mais informações?",
    seoTitle: "Sistema para Bar e Jantinha: Mesas, Comandas e Cozinha | AWP Systems",
    seoDescription:
      "Sistema para bar e jantinha com mesas e comandas organizadas: pedido direto para a cozinha, conta fechando no caixa sem erro e fila andando no horário de pico.",
  },
  {
    slug: "sistema-para-clinica",
    id: "clinica",
    icon: Stethoscope,
    title: "Sistema para Clínica",
    shortTitle: "Clínica",
    image: "/images/servico-clinica.jpg",
    alt: "TV indoor em sala de espera de clínica mostrando chamada de paciente",
    text: "Chamada de pacientes na TV da sala de espera, recepção organizada e atendimento sem confusão.",
    points: [
      "Chamada na TV da sala de espera",
      "Senha e nome bem visíveis",
      "Recepção organizada e sem confusão",
    ],
    eyebrow: "Para clínicas",
    detailTitle: "Paciente chamado na TV, sala calma e recepção sem confusão",
    intro: [
      "Na clínica, a sala de espera lotada vira confusão rápido: nome gritado no corredor, paciente sem saber a sua vez, recepção interrompida a toda hora. Quem espera fica nervoso, quem atende perde o ritmo.",
      "O sistema da AWP Systems chama o paciente na TV da sala de espera, com senha e nome bem visíveis. A recepção chama pelo sistema, sem sair do lugar e sem gritar. O paciente vê a sua vez na tela e vai direto ao consultório certo, na hora certa.",
    ],
    pain: "Paciente chamado no grito, ninguém sabendo a sua vez, recepção interrompida e sala de espera virando confusão.",
    result:
      "Sala de espera calma, paciente sabendo a sua vez e recepção trabalhando organizada, sem interrupção.",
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
    faqIndexes: [5, 21, 16],
    ctaLabel: "Quero o sistema para a minha clínica",
    whatsappMessage: "Olá! Vi o site da AWP Systems e tenho interesse no sistema para a minha clínica.\n\nQuero entender como funcionam a agenda, o cadastro de pacientes e os lembretes de consulta, e como fica o investimento. Pode me passar mais informações?",
    seoTitle: "Sistema para Clínica: Chamada de Pacientes na TV | AWP Systems",
    seoDescription:
      "Sistema para clínica com chamada de pacientes na TV da sala de espera, senha e nome bem visíveis. Recepção organizada, sem gritar nome no corredor. Fale no WhatsApp.",
  },
  {
    slug: "sistema-para-comercio",
    id: "comercio",
    icon: Store,
    title: "Sistema para Comércio",
    shortTitle: "Comércio",
    image: "/images/servico-comercio.jpg",
    alt: "Loja de variedades organizada com balcão de caixa e terminal de PDV",
    text: "PDV, controle de vendas e caixa organizados, para loja, mercado e variedades venderem sem travar.",
    points: [
      "PDV simples para a equipe",
      "Vendas organizadas no dia a dia",
      "Fechamento do dia sem desencontro",
    ],
    eyebrow: "Para o comércio",
    detailTitle: "Loja vendendo sem travar, com venda, caixa e controle no mesmo lugar",
    intro: [
      "Na loja, a venda não pode parar: cliente no balcão, sistema lento, caixa desencontrado. Quando o PDV trava no movimento ou a venda e o pagamento não se encontram, o fechamento do dia vira uma conta que não bate e o dono não sabe o que vendeu de verdade.",
      "O sistema da AWP Systems junta PDV, controle de vendas e caixa no mesmo lugar. A equipe vende sem complicação, o pagamento entra junto com a venda e o dono acompanha o dia com os números certos. Simples de operar, firme no movimento.",
    ],
    pain: "PDV travando no movimento, venda e pagamento desencontrados, caixa que não fecha e dono sem saber o que vendeu no dia.",
    result:
      "Venda registrada sem travar, pagamento junto com a venda e fechamento do dia batendo, com o controle do comércio na mão do dono.",
    benefits: [
      "Equipe vendendo sem complicação",
      "Firme no movimento de fim de semana",
      "Vendas organizadas, sem papel solto",
      "Funciona em loja, mercado e variedades",
      "Caixa do dia batendo com o que foi vendido",
    ],
    steps: [
      {
        n: "01",
        title: "Venda no balcão",
        text: "O cliente escolhe, a venda é registrada no PDV e o atendimento segue sem travar.",
      },
      {
        n: "02",
        title: "Pagamento e troco",
        text: "O pagamento entra no caixa junto com a venda e o troco sai certo, sem desencontro.",
      },
      {
        n: "03",
        title: "Dia fechado",
        text: "Vendas, pagamentos e caixa juntos no fim do dia, com o controle do comércio na mão do dono.",
      },
    ],
    audiences: ["Loja", "Mercado", "Variedades"],
    faqIndexes: [6, 18, 25],
    ctaLabel: "Quero o sistema para o meu comércio",
    whatsappMessage: "Olá! Vi o site da AWP Systems e tenho interesse no sistema para o meu comércio.\n\nQuero entender como funcionam as vendas, o controle de estoque e o financeiro, e como fica o investimento. Pode me passar mais informações?",
    seoTitle: "Sistema para Comércio: PDV, Vendas e Controle de Caixa | AWP Systems",
    seoDescription:
      "Sistema de gestão para comércio com PDV rápido, controle de vendas e caixa organizado para loja, mercado e variedades. Operação simples para a equipe. Peça informações.",
  },
  {
    slug: "sistema-para-lanchonete",
    id: "lanchonete",
    icon: Sandwich,
    title: "Sistema para Lanchonete",
    shortTitle: "Lanchonete",
    image: "/images/servico-lanchonete.jpg",
    alt: "Balcão de lanchonete com atendente servindo cliente e lanches na vitrine",
    text: "Pedido rápido no balcão, cozinha sem pedido perdido e caixa organizado, para a lanchonete vender mais no mesmo tempo.",
    points: [
      "Pedido rápido no balcão",
      "Cozinha sem pedido perdido",
      "Caixa e vendas organizados",
    ],
    eyebrow: "Para lanchonete",
    detailTitle: "Pedido rápido no balcão, lanche na mão do cliente sem espera",
    intro: [
      "Na lanchonete, quem pede tem pressa. Se o pedido demora para chegar na cozinha ou some no meio do caminho, a fila cresce, o cliente desiste e a venda se perde. Papel, grito e memória não seguram o movimento.",
      "O sistema da AWP Systems organiza o pedido do início ao fim: balcão, cozinha e caixa no mesmo fluxo. O pedido entra e já está na cozinha, o lanche sai rápido e o pagamento fecha sem erro. A equipe atende mais gente no mesmo tempo, sem correria.",
    ],
    pain: "Fila parada no balcão, pedido trocado ou perdido, cozinha sem saber o que preparar primeiro e cliente desistindo de esperar.",
    result:
      "Pedido entrando e saindo rápido, cozinha trabalhando na ordem certa e caixa organizado, com mais vendas no mesmo horário.",
    benefits: [
      "Pedido rápido no balcão, sem fila parada",
      "Cozinha recebe o pedido na hora, na ordem certa",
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
        text: "A cozinha recebe o pedido na hora, na ordem certa, sem papel perdido.",
      },
      {
        n: "03",
        title: "Entrega e caixa",
        text: "O lanche sai rápido e o pagamento fecha no caixa, sem erro.",
      },
    ],
    audiences: ["Lanchonete", "Hamburgueria", "Cafeteria"],
    faqIndexes: [2, 19, 25],
    ctaLabel: "Quero o sistema para a minha lanchonete",
    whatsappMessage: "Olá! Vi o site da AWP Systems e tenho interesse no sistema para a minha lanchonete.\n\nQuero entender como funcionam os pedidos no balcão e no delivery, a cozinha e o caixa, e como fica o investimento. Pode me passar mais informações?",
    seoTitle: "Sistema para Lanchonete: Pedidos, Cozinha e Caixa | AWP Systems",
    seoDescription:
      "Sistema para lanchonete que agiliza o balcão: pedido direto para a cozinha, lanche saindo rápido e caixa fechando certo, sem fila parada no horário de pico.",
  },
  {
    slug: "sistema-para-panificadora",
    id: "panificadora",
    icon: Croissant,
    title: "Sistema para Panificadora",
    shortTitle: "Panificadora",
    image: "/images/servico-padaria.jpg",
    alt: "Balança de panificadora pesando pães frescos em vitrine",
    text: "Pesagem precisa na balança, PDV rápido e caixa certo no alto giro da manhã e do fim da tarde.",
    points: [
      "Pesagem precisa na balança",
      "PDV rápido no alto giro",
      "Caixa fecha certinho",
    ],
    eyebrow: "Para panificadora",
    detailTitle: "Pesagem certa, fila andando e caixa fechando no alto giro",
    intro: [
      "Na panificadora, o dia começa cedo e o giro é alto: pão na balança, cliente com pressa, fila crescendo. Quando o peso é digitado na mão, o erro entra no preço, a fila trava e o fechamento do dia vira uma conta que não bate.",
      "O sistema da AWP Systems pesa, registra e cobra no mesmo fluxo. A balança manda o valor direto para o PDV, a venda é registrada na hora e o caixa recebe o valor certo. A manhã passa rápido, a fila anda e o fechamento bate.",
    ],
    pain: "Peso digitado na mão, valor cobrado diferente do valor pesado, fila travada no alto giro da manhã e caixa que não fecha no fim do dia.",
    result:
      "Pesagem precisa, atendimento rápido na fila e fechamento de caixa batendo certinho, todos os dias.",
    benefits: [
      "Pesagem precisa e automática, sem digitação",
      "PDV rápido no alto giro da manhã e da tarde",
      "Sem erro de preço no pão e no produto pesado",
      "Fila andando, sem cliente esperando",
      "Caixa do dia batendo com o que foi pesado e vendido",
    ],
    steps: [
      {
        n: "01",
        title: "Pesa no balcão",
        text: "O produto vai para a balança do balcão e o peso entra no sistema na hora, sem ninguém digitar nada.",
      },
      {
        n: "02",
        title: "Venda no PDV",
        text: "O valor pesado cai no PDV, a venda é registrada e o próximo cliente já é atendido.",
      },
      {
        n: "03",
        title: "Caixa do dia",
        text: "Peso, venda e pagamento juntos no mesmo fluxo, e o fechamento do dia bate certinho.",
      },
    ],
    extraTitle: "O que muda na padaria",
    extraCards: [
      {
        icon: ShieldCheck,
        title: "Peso certo",
        text: "Sem digitação manual, sem valor trocado no pão e sem retrabalho no fechamento do dia.",
      },
      {
        icon: Clock,
        title: "Giro da manhã",
        text: "Pesar e vender no mesmo fluxo tira a fila do balcão e deixa o cliente ir embora rápido.",
      },
      {
        icon: CheckCircle2,
        title: "Caixa confiável",
        text: "Peso, venda e pagamento juntos, e o caixa do fim do dia bate com o que foi vendido.",
      },
    ],
    audiences: ["Panificadora", "Padaria", "Confeitaria"],
    faqIndexes: [3, 20, 25],
    ctaLabel: "Quero o sistema para a minha panificadora",
    whatsappMessage: "Olá! Vi o site da AWP Systems e tenho interesse no sistema para a minha panificadora.\n\nQuero entender como funcionam a produção, o controle de estoque e o caixa, e como fica o investimento. Pode me passar mais informações?",
    seoTitle: "Sistema para Panificadora: Balança Integrada ao PDV | AWP Systems",
    seoDescription:
      "Sistema para panificadora e padaria com balança integrada ao PDV: pesagem precisa sem digitação manual, atendimento ágil no giro da manhã e caixa confiável.",
  },
  {
    slug: "sistema-para-restaurante",
    id: "restaurante",
    icon: ChefHat,
    title: "Sistema para Restaurante",
    shortTitle: "Restaurante",
    image: "/images/servico-balanca.jpg",
    alt: "Balança digital de restaurante pesando prato no self-service",
    text: "Pesagem no self-service, PDV e caixa no mesmo fluxo, para o almoço andar rápido e o fechamento bater certinho.",
    points: [
      "Pesagem precisa no self-service",
      "Fila do almoço mais rápida",
      "Fechamento de caixa confiável",
    ],
    eyebrow: "Para restaurante",
    detailTitle: "Self-service rápido, prato pesado certo e almoço sem fila parada",
    intro: [
      "No restaurante, o almoço não espera: prato na balança, fila crescendo, mesa esperando. Quando o peso é digitado na mão, o erro entra no preço, a fila trava e o cliente almoça com pressa ou vai embora.",
      "O sistema da AWP Systems foi desenhado para o horário de pico. A balança pesa, o PDV registra e o caixa recebe o valor certo, tudo no mesmo caminho. O almoço anda, a mesa gira e o fechamento do dia bate.",
    ],
    pain: "Fila parada no almoço, peso digitado errado, valor cobrado diferente do valor pesado e caixa que não fecha no fim do dia.",
    result:
      "Almoço andando rápido, pesagem certa em cada prato e fechamento de caixa batendo certinho, todos os dias.",
    benefits: [
      "Pesagem precisa e automática no self-service",
      "Menos erro de digitação no peso",
      "Fila do almoço andando, mesa girando",
      "Caixa do dia batendo com o que foi servido no almoço",
    ],
    steps: [
      {
        n: "01",
        title: "Prato na balança",
        text: "No self-service, o cliente pesa o prato e o valor aparece na hora, sem digitação e sem erro.",
      },
      {
        n: "02",
        title: "Do peso ao PDV",
        text: "O valor pesado chega direto no PDV, a venda é registrada e a fila do almoço anda.",
      },
      {
        n: "03",
        title: "Almoço fechado",
        text: "Venda, peso e pagamento juntos, e o caixa do fim do dia bate com o que foi servido.",
      },
    ],
    extraTitle: "O que muda no restaurante",
    extraCards: [
      {
        icon: ShieldCheck,
        title: "Menos erro",
        text: "Sem digitação manual do peso, sem valor trocado no prato e sem retrabalho no fechamento.",
      },
      {
        icon: Clock,
        title: "Fila do almoço",
        text: "Pesar e vender no mesmo fluxo tira a fila do lugar e deixa a mesa livre mais rápido.",
      },
      {
        icon: CheckCircle2,
        title: "Fechamento certo",
        text: "Venda, peso e pagamento juntos, e o caixa do fim do dia bate com o que foi servido.",
      },
    ],
    audiences: ["Restaurante", "Self-service", "Marmitex"],
    figure: {
      image: "/images/secao-fluxo.jpg",
      alt: "Balança, PDV e impressora de cupom em balcão de restaurante",
      caption:
        "Balança, PDV e caixa no mesmo fluxo: pesar, vender e fechar sem erro.",
    },
    faqIndexes: [4, 15, 25],
    ctaLabel: "Quero o sistema para o meu restaurante",
    whatsappMessage: "Olá! Vi o site da AWP Systems e tenho interesse no sistema para o meu restaurante.\n\nQuero entender como funcionam as mesas, as comandas, a cozinha e o delivery, e como fica o investimento. Pode me passar mais informações?",
    seoTitle: "Sistema para Restaurante Self-Service: Balança e PDV | AWP Systems",
    seoDescription:
      "Sistema para restaurante self-service com balança integrada: prato pesado e valor direto no PDV e no caixa, fila do almoço rápida e fechamento do dia batendo certo.",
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
    detailTitle: "Nada parado no meio do movimento: computador, rede e impressora funcionando",
    intro: [
      "No comércio, um computador parado ou uma impressora fora do ar para a venda na hora. E quando ninguém resolve rápido, o prejuízo cresce a cada minuto: fila no caixa, pedido sem imprimir, equipe parada.",
      "O suporte de T.I da AWP Systems mantém computadores, rede e impressoras sempre funcionando. Quando surge um imprevisto, o suporte responde rápido e resolve sem enrolação. E o trabalho é de prevenção, para o problema ser resolvido antes de parar a venda.",
    ],
    pain: "Computador, rede ou impressora parados no meio do movimento, sem ninguém para resolver na hora que precisa.",
    result:
      "Equipamentos funcionando todos os dias, imprevisto resolvido rápido e venda sem parar.",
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
    faqIndexes: [7, 22, 16],
    ctaLabel: "Preciso de suporte de T.I",
    whatsappMessage: "Olá! Vi o site da AWP Systems e tenho interesse no suporte de T.I para a minha empresa.\n\nQuero entender como funciona o atendimento, o que está incluso no suporte aos computadores e à rede, e como fica o investimento. Pode me passar mais informações?",
    seoTitle: "Suporte de T.I para Empresas: Computadores e Rede | AWP Systems",
    seoDescription:
      "Suporte de T.I para empresas: computadores, rede e impressoras cuidados para nada parar no meio do movimento, com resposta rápida quando surge imprevisto.",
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
  {
    q: "O sistema da AWP Systems atende quais segmentos?",
    a: "Bar e jantinha, lanchonete, panificadora, restaurante self-service, clínica, loja, mercado e variedades. Cada sistema é pensado para a rotina do segmento, do pedido na cozinha ao fechamento do caixa.",
  },
  {
    q: "Preciso trocar meus equipamentos para usar o sistema?",
    a: "A equipe avalia o que você já tem, como computadores, balança, impressoras e rede, e mostra o melhor caminho para a sua operação. Conte pelo WhatsApp como é o seu comércio hoje.",
  },
  {
    q: "O sistema funciona no horário de pico, com a casa cheia?",
    a: "Foi feito para isso. Os clientes relatam operação simples para a equipe e sistema que não trava no movimento de fim de semana, com a fila andando e o caixa fechando certo.",
  },
  {
    q: "Como peço uma demonstração ou mais informações?",
    a: "Pelo WhatsApp, no número (62) 99341-5011, ou pelo formulário no fim desta página. Conte o seu segmento e o que mais trava hoje na operação, que a equipe mostra o melhor caminho.",
  },
  {
    q: "A AWP Systems atende só a minha cidade?",
    a: "A AWP Systems atende comércios de todo o Brasil. Chame no WhatsApp, conte onde fica o seu negócio e como funciona a sua rotina, que a equipe avalia o atendimento para você.",
  },
  {
    q: "Qual a diferença entre PDV e sistema de gestão?",
    a: "O PDV é a frente de caixa, onde a venda é registrada e o pagamento entra. O sistema de gestão organiza a operação em volta dele, como pedidos, cozinha, comandas e controle de vendas, para o dia fechar sem desencontro.",
  },
  {
    q: "O sistema para lanchonete ajuda no delivery?",
    a: "Ele organiza os pedidos do balcão e da entrega no mesmo fluxo da cozinha, para nenhum pedido se perder no movimento e o caixa fechar certo no fim do dia.",
  },
  {
    q: "A balança da panificadora precisa ser trocada?",
    a: "A equipe avalia a balança que você já usa e como ela conversa com o PDV. A ideia é pesar e o valor cair direto no caixa, sem digitação manual e sem erro de pesagem.",
  },
  {
    q: "O sistema para clínica substitui a recepção?",
    a: "Não. Ele organiza a chamada: a recepção chama pelo sistema e o paciente vê a senha e o nome na TV da sala de espera, sem gritar nome no corredor e sem confusão de vez.",
  },
  {
    q: "O suporte de T.I atende empresa pequena?",
    a: "Sim. O suporte cuida de computadores, rede e impressoras de comércios e empresas que não podem parar no meio do movimento, com resposta rápida quando surge um imprevisto.",
  },
  {
    q: "Vocês fazem projeto de rede do zero ou organizam a que já existe?",
    a: "Os dois. A equipe vê como a rede está hoje, organiza o cabeamento, ajusta o Wi-Fi para alcançar o salão todo e deixa os equipamentos trabalhando juntos, sem a internet cair no movimento.",
  },
  {
    q: "Projeto com IA serve para o meu tipo de empresa?",
    a: "Se a sua operação tem câmeras e algo que precisa ser enxergado, contado ou acompanhado, vale conversar. A equipe estuda o seu caso e desenvolve a automação sob medida, sem prometer o que não dá para medir.",
  },
  {
    q: "Quanto custa o sistema da AWP Systems?",
    a: "Depende do segmento e do tamanho da operação. Chame no WhatsApp, conte como é o seu comércio, que a equipe entende o seu fluxo e passa o investimento certo para o seu caso, sem compromisso.",
  },
];
