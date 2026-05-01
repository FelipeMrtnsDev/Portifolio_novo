"use client"

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react"

export type Language = "pt" | "en"

export type Milestone = {
  year: string
  title: string
  description: string
}

export type Skill = {
  title: string
  description: string
}

export type Translations = {
  // SideNav
  navHero: string
  navAbout: string
  navRoadmap: string
  navSkills: string
  navProjects: string
  navContact: string
  // Hero
  heroGreeting: string
  heroName: string
  heroRolePrefix: string
  heroRoles: string[]
  heroPortraitAlt: string
  // About
  aboutLabel: string
  aboutTitle: string
  aboutPara1: string
  aboutPara2: string
  // Roadmap
  roadmapLabel: string
  roadmapTitle: string
  milestones: Milestone[]
  // Skills
  skillsLabel: string
  skillsTitle: string
  skillsFrontend: Skill
  skillsBackend: Skill
  skillsDatabase: Skill
  skillsUx: Skill
  // Projects
  projectsLabel: string
  projectsTitle: string
  projectsSubtitle: string
  carouselPrev: string
  carouselNext: string
  ctaSeeMore: string
  ctaVisit: string
  ctaGithub: string
  ctaBack: string
  projectStack: string
  projectHighlights: string
  projectOverview: string
  // Contact
  contactLabel: string
  contactTitle: string
  contactSubtitle: string
  contactLinkedinHandle: string
  contactGithubHandle: string
  contactInstagramHandle: string
  contactCtaLabel: string
  // Footer
  footerTagline: string
  footerRights: string
  footerBuiltWith: string
  // Floating header
  toggleLanguage: string
  toggleTheme: string
}

const translations: Record<Language, Translations> = {
  pt: {
    navHero: "Início",
    navAbout: "Sobre",
    navRoadmap: "Trajetória",
    navSkills: "Habilidades",
    navProjects: "Projetos",
    navContact: "Contato",
    heroGreeting: "Olá, meu nome é",
    heroName: "Felipe Martins",
    heroRolePrefix: "Sou desenvolvedor",
    heroRoles: ["Full Stack", "Frontend", "Backend", "Mobile"],
    heroPortraitAlt: "Retrato de Felipe Martins",
    aboutLabel: "",
    aboutTitle: "Sobre mim",
    aboutPara1:
      "Desenvolvedor full stack focado no ecossistema JS (Next.js, React, TypeScript e React Native) e também construindo bases fortes em Java. Já fiz muita API com Node.js, mas tenho curtido o desafio de criar back-ends robustos com Java, usando Spring, JPA/Hibernate, MySQL e arquitetura SOLID.",
    aboutPara2:
      "Não sou de ficar só na teoria, aprendo mesmo é colocando a mão na massa e entendendo como o código roda por trás dos panos. Curto tech porque todo dia aparece um negócio novo pra testar. Ah, e sou estudante de Engenharia de Software na FAMETRO.",
    roadmapLabel: "Trajetória",
    roadmapTitle: "Roadmap",
    milestones: [
      {
        year: "2023",
        title: "Primeiras Linhas de Código",
        description: "Iniciei meus estudos com HTML/CSS",
      },
      {
        year: "2024",
        title: "Entrei pra faculdade de Engenharia de Software",
        description: "Me apaixonei por programação",
      },
      {
        year: "2024",
        title: "Especialização em Desenvolvimento Web",
        description: "Backend e Frontend",
      },
      {
        year: "2025",
        title: "Trainee",
        description: "Meu primeiro trabalho como programador",
      },
      {
        year: "Hoje",
        title: "Full-stack Developer",
        description: "Me especializando cada vez mais!",
      },
    ],
    skillsLabel: "Habilidades",
    skillsTitle: "O que eu faço",
    skillsFrontend: {
      title: "Front-end",
      description:
        "Desenvolvo interfaces dinâmicas, responsivas e otimizadas para a web, com foco em usabilidade e acessibilidade. Consumo APIs e garanto a melhor experiência visual utilizando tecnologias modernas.",
    },
    skillsBackend: {
      title: "Back-end",
      description:
        "Construo sistemas robustos e eficientes com segurança e integração com bancos. Gerencio rotas, regras de negócio e arquitetura limpa garantindo escalabilidade e alta performance.",
    },
    skillsDatabase: {
      title: "Banco de Dados",
      description:
        "Projeto e administro bancos de dados relacionais e não relacionais com segurança. Foco em modelagem estruturada, otimização de consultas e integridade para sistemas escaláveis.",
    },
    skillsUx: {
      title: "Design UI/UX",
      description:
        "Projeto interfaces modernas com foco na melhor jornada do usuário. Aplico conceitos de design minimalista, arquitetura de informação e prototipagem interativa para criar soluções extremamente funcionais e visualmente muito atraentes.",
    },
    projectsLabel: "Projetos",
    projectsTitle: "Trabalhos selecionados",
    projectsSubtitle:
      "Uma seleção de projetos que combinam design fluido, lógica robusta e atenção aos detalhes. Passe o mouse para ver as tecnologias e abrir cada estudo de caso.",
    carouselPrev: "Anterior",
    carouselNext: "Próximo",
    ctaSeeMore: "Ver mais",
    ctaVisit: "Acessar projeto",
    ctaGithub: "Ver no GitHub",
    ctaBack: "Voltar",
    projectStack: "Stack",
    projectHighlights: "Destaques",
    projectOverview: "Sobre o projeto",
    contactLabel: "Contato",
    contactTitle: "Vamos conversar",
    contactSubtitle:
      "Aberto a novas oportunidades, parcerias e projetos. Me chama em qualquer um dos canais abaixo — respondo rápido.",
    contactLinkedinHandle: "Felipe Martins",
    contactGithubHandle: "@FelipeMrtnsDev",
    contactInstagramHandle: "@felipesza._",
    contactCtaLabel: "Abrir",
    footerTagline: "Construindo experiências digitais com cuidado e intenção.",
    footerRights: "Todos os direitos reservados.",
    footerBuiltWith: "Feito com Next.js e muito café.",
    toggleLanguage: "Mudar idioma",
    toggleTheme: "Mudar tema",
  },
  en: {
    navHero: "Home",
    navAbout: "About",
    navRoadmap: "Journey",
    navSkills: "Skills",
    navProjects: "Projects",
    navContact: "Contact",
    heroGreeting: "Hi, my name is",
    heroName: "Felipe Martins",
    heroRolePrefix: "I'm a",
    heroRoles: ["Full Stack", "Frontend", "Backend", "Mobile"],
    heroPortraitAlt: "Portrait of Felipe Martins",
    aboutLabel: "",
    aboutTitle: "About me",
    aboutPara1:
      "Full stack developer focused on the JS ecosystem (Next.js, React, TypeScript and React Native) while also building strong foundations in Java. I've shipped a lot of APIs with Node.js, but I've been enjoying the challenge of building robust back-ends with Java, using Spring, JPA/Hibernate, MySQL and SOLID architecture.",
    aboutPara2:
      "I'm not the kind that stays only in theory — I really learn by getting my hands dirty and understanding how the code runs behind the scenes. I love tech because every day there's something new to try. Oh, and I'm a Software Engineering student at FAMETRO.",
    roadmapLabel: "Journey",
    roadmapTitle: "Roadmap",
    milestones: [
      {
        year: "2023",
        title: "First Lines of Code",
        description: "Started studying HTML/CSS",
      },
      {
        year: "2024",
        title: "Software Engineering College",
        description: "Fell in love with programming",
      },
      {
        year: "2024",
        title: "Web Development Specialization",
        description: "Backend and Frontend",
      },
      {
        year: "2025",
        title: "Trainee",
        description: "My first job as a developer",
      },
      {
        year: "Today",
        title: "Full-stack Developer",
        description: "Specializing more and more!",
      },
    ],
    skillsLabel: "Skills",
    skillsTitle: "What I do",
    skillsFrontend: {
      title: "Front-end",
      description:
        "I build dynamic, responsive and optimized web interfaces with a focus on usability and accessibility. I consume APIs and ensure the best visual experience using modern technologies.",
    },
    skillsBackend: {
      title: "Back-end",
      description:
        "I build robust and efficient systems with security and database integration. I manage routes, business rules and clean architecture to guarantee scalability and high performance.",
    },
    skillsDatabase: {
      title: "Database",
      description:
        "I design and manage relational and non-relational databases with security. Focused on structured modeling, query optimization and integrity for scalable systems.",
    },
    skillsUx: {
      title: "UI/UX Design",
      description:
        "I design modern interfaces with a focus on the best user journey. I apply minimalist design concepts, information architecture and interactive prototyping to create extremely functional and visually attractive solutions.",
    },
    projectsLabel: "Projects",
    projectsTitle: "Selected work",
    projectsSubtitle:
      "A selection of projects that combine fluid design, robust logic and attention to detail. Hover to see technologies and open each case study.",
    carouselPrev: "Previous",
    carouselNext: "Next",
    ctaSeeMore: "See more",
    ctaVisit: "Visit project",
    ctaGithub: "View on GitHub",
    ctaBack: "Back",
    projectStack: "Stack",
    projectHighlights: "Highlights",
    projectOverview: "About the project",
    contactLabel: "Contact",
    contactTitle: "Let's talk",
    contactSubtitle:
      "Open to new opportunities, partnerships and projects. Reach me on any of the channels below — I reply fast.",
    contactLinkedinHandle: "Felipe Martins",
    contactGithubHandle: "@FelipeMrtnsDev",
    contactInstagramHandle: "@felipesza._",
    contactCtaLabel: "Open",
    footerTagline: "Crafting digital experiences with care and intent.",
    footerRights: "All rights reserved.",
    footerBuiltWith: "Built with Next.js and lots of coffee.",
    toggleLanguage: "Change language",
    toggleTheme: "Toggle theme",
  },
}

type LanguageContextValue = {
  language: Language
  setLanguage: (lang: Language) => void
  toggleLanguage: () => void
  t: Translations
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("pt")

  // Estabilizamos o toggle para que sua identidade não mude por render.
  const toggleLanguage = useCallback(
    () => setLanguage((prev) => (prev === "pt" ? "en" : "pt")),
    [],
  )

  // Memoiza o value pra evitar re-render em cascata de todos os
  // consumers do contexto quando o pai re-renderiza por outro motivo.
  // Como `t` é só uma referência ao objeto de translations[language],
  // ele só muda de identidade quando `language` muda.
  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t: translations[language],
    }),
    [language, toggleLanguage],
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return ctx
}
