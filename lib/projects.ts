export type LocalizedText = {
  pt: string
  en: string
}

export type LocalizedList = {
  pt: string[]
  en: string[]
}

export type Project = {
  slug: string
  title: string
  year: string
  role: LocalizedText
  short: LocalizedText
  description: LocalizedText
  highlights: LocalizedList
  tags: string[]
  image: string
  liveUrl?: string
  githubUrl?: string
  // Aviso opcional exibido em destaque no card e na página do projeto
  // (ex.: indisponibilidade de backend). Localizado em PT/EN.
  notice?: LocalizedText
}

export const projects: Project[] = [
  {
    slug: "nxs-hub-landing",
    title: "NXS Hub",
    year: "2025",
    role: {
      pt: "Front-end",
      en: "Front-end",
    },
    short: {
      pt: "NXS Hub é uma landing page centralizada que conecta você a todo o ecossistema NXS de forma rápida e intuitiva.",
      en: "NXS Hub is a centralized landing page that connects you to the entire NXS ecosystem quickly and intuitively.",
    },
    description: {
      pt: "Landing page institucional do NXS Hub, ponto de entrada para todo o ecossistema de produtos NXS. Construída com foco em performance, navegação intuitiva e identidade visual coesa, conecta o usuário aos diferentes serviços e plataformas da marca em poucos cliques.",
      en: "Institutional landing page for NXS Hub, the gateway to the entire NXS product ecosystem. Built with focus on performance, intuitive navigation and a cohesive visual identity, connecting users to the different services and platforms of the brand in just a few clicks.",
    },
    highlights: {
      pt: [
        "Hub centralizado para todo o ecossistema NXS",
        "Design moderno com identidade visual consistente",
        "Animações fluidas e navegação intuitiva",
        "Otimizada para performance e SEO",
      ],
      en: [
        "Centralized hub for the entire NXS ecosystem",
        "Modern design with consistent visual identity",
        "Fluid animations and intuitive navigation",
        "Optimized for performance and SEO",
      ],
    },
    tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    image: "/projects/nxshub.png",
    liveUrl: "https://www.nxshub.com.br/",
  },
  {
    slug: "nexus-landing",
    title: "Nexus",
    year: "2025",
    role: {
      pt: "Front-end",
      en: "Front-end",
    },
    short: {
      pt: "Nexus Landing Page apresenta a plataforma de soft skills com design moderno para atrair novos usuários.",
      en: "Nexus Landing Page introduces the soft skills platform with a modern design to attract new users.",
    },
    description: {
      pt: "Landing page de divulgação do Nexus, plataforma focada no desenvolvimento de soft skills. O foco foi criar uma narrativa visual envolvente, com mockups do app, seções de problema/solução e chamadas claras para conversão de novos usuários.",
      en: "Marketing landing page for Nexus, a platform focused on soft skills development. The goal was to craft an engaging visual narrative with app mockups, problem/solution sections and clear calls-to-action to convert new users.",
    },
    highlights: {
      pt: [
        "Narrativa visual com mockups do app em destaque",
        "Seções de problema, solução e features bem definidas",
        "CTA claro de download e conversão",
        "Design moderno com paleta dark e detalhes em ciano",
      ],
      en: [
        "Visual storytelling with featured app mockups",
        "Well-defined problem, solution and features sections",
        "Clear download and conversion CTA",
        "Modern design with dark palette and cyan accents",
      ],
    },
    tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    image: "/projects/nexus-landing.png",
    liveUrl: "https://nexusskill.vercel.app/",
  },
  {
    slug: "third-war-news",
    title: "ThirdWarNews",
    year: "2025",
    role: {
      pt: "Full-stack",
      en: "Full-stack",
    },
    short: {
      pt: "ThirdWarNews é um portal de notícias de guerra filtradas e simplificadas por IA para você.",
      en: "ThirdWarNews is a war news portal with stories filtered and simplified by AI for you.",
    },
    description: {
      pt: "Portal de inteligência geopolítica que agrega, filtra e simplifica notícias de guerra usando IA. Conta com feed de inteligência, índice de tensão global em tempo real, linha do tempo de eventos e filtros por tags como Geopolítica, Militar, Economia e Diplomacia.",
      en: "Geopolitical intelligence portal that aggregates, filters and simplifies war news using AI. Features an intelligence feed, real-time global tension index, event timeline and tag filters like Geopolitics, Military, Economics and Diplomacy.",
    },
    highlights: {
      pt: [
        "Notícias filtradas e resumidas por IA",
        "Índice de Tensão Global atualizado em tempo real",
        "Linha do tempo cronológica dos eventos",
        "Filtros avançados por tags e categorias",
      ],
      en: [
        "News filtered and summarized by AI",
        "Real-time Global Tension Index",
        "Chronological event timeline",
        "Advanced filtering by tags and categories",
      ],
    },
    tags: ["Next.js", "TypeScript", "AI SDK", "Tailwind"],
    image: "/projects/thirdwarnews.png",
    liveUrl: "https://third-war-news.vercel.app/",
    notice: {
      pt: "Backend temporariamente fora do ar",
      en: "Backend temporarily offline",
    },
  },
  {
    slug: "the-drinker",
    title: "The Drinker",
    year: "2025",
    role: {
      pt: "Front-end",
      en: "Front-end",
    },
    short: {
      pt: "O The Drinker é um ecossistema completo de bebidas, conectando bares, clientes e entregadores para você.",
      en: "The Drinker is a complete drinks ecosystem, connecting bars, customers and delivery riders for you.",
    },
    description: {
      pt: "Marketplace que conecta marcas, bares, clientes e motoboys em segundos. A landing page apresenta a proposta de revolução na entrega de bebidas, com foco em diferenciais competitivos, mercado-alvo e oportunidades para investidores.",
      en: "Marketplace that connects brands, bars, customers and delivery riders in seconds. The landing page presents the proposal of revolutionizing drinks delivery, with focus on competitive differentials, target market and investor opportunities.",
    },
    highlights: {
      pt: [
        "Marketplace conectando marcas, bares, clientes e motoboys",
        "Pitch claro com seções de diferenciais e mercado",
        "Identidade visual vibrante em verde",
        "CTAs duplos: 'Como Funciona' e 'Quero Investir'",
      ],
      en: [
        "Marketplace connecting brands, bars, customers and riders",
        "Clear pitch with differentials and market sections",
        "Vibrant green visual identity",
        "Dual CTAs: 'How It Works' and 'I Want to Invest'",
      ],
    },
    tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    image: "/projects/the-drinker.png",
    liveUrl: "https://the-drinker.vercel.app/",
  },
  {
    slug: "fin-casal",
    title: "FinCasal",
    year: "2025",
    role: {
      pt: "Full-stack",
      en: "Full-stack",
    },
    short: {
      pt: "Plataforma de finanças para casais que separa o que é seu, do seu par e o que é do casal — controle de gastos, metas e orçamento, tudo em um só lugar.",
      en: "Finance platform for couples that separates what's yours, your partner's and what belongs to the couple — track expenses, goals and budgets, all in one place.",
    },
    description: {
      pt: "FinCasal é uma plataforma de gestão financeira pensada exclusivamente para casais. Ela resolve o velho problema de misturar contas pessoais com despesas compartilhadas: cada parceiro tem seu próprio painel individual, e o casal compartilha um painel conjunto onde aparecem apenas as despesas, metas e orçamentos comuns. Saldo do casal, evolução do patrimônio, despesas, economia e progresso de metas tudo visualizado de forma clara, rápida e sem complicação.",
      en: "FinCasal is a financial management platform designed exclusively for couples. It solves the classic problem of mixing personal accounts with shared expenses: each partner has their own individual dashboard, and the couple shares a joint dashboard with only common expenses, goals and budgets. Couple balance, net worth evolution, expenses, savings and goal progress — all visualized clearly, quickly and without complications.",
    },
    highlights: {
      pt: [
        "Painéis separados: individual de cada parceiro + painel do casal",
        "Saldo, gráfico de evolução, despesas e economia em tempo real",
        "Metas compartilhadas com barra de progresso (ex.: viagem)",
        "Dados criptografados e sincronização rápida entre os parceiros",
      ],
      en: [
        "Separate dashboards: individual for each partner + couple dashboard",
        "Balance, evolution chart, expenses and savings in real time",
        "Shared goals with progress bar (e.g., trip)",
        "Encrypted data and fast sync between partners",
      ],
    },
    tags: ["Next.js", "Express", "Node.js", "PostgreSQL", "Tailwind"],
    image: "/projects/fin-casal.png",
    liveUrl: "https://fin-casal-landing.vercel.app/",
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
