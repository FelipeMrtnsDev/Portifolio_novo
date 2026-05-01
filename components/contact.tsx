"use client"

import { motion } from "motion/react"
import { ArrowUpRight, Github, Instagram, Linkedin } from "lucide-react"
import { useLanguage } from "./language-provider"
import { cn } from "@/lib/utils"

type Channel = {
  id: string
  label: string
  href: string
  Icon: typeof Github
  /** classes aplicadas ao halo de cor do hover */
  glow: string
}

const channels: Channel[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/felipe-martins-3250462a1/",
    Icon: Linkedin,
    glow: "from-[#0a66c2]/30 to-transparent",
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/FelipeMrtnsDev",
    Icon: Github,
    glow: "from-foreground/20 to-transparent",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/felipesza._/",
    Icon: Instagram,
    glow: "from-[#e1306c]/30 to-transparent",
  },
]

export function Contact() {
  const { t } = useLanguage()

  const handles: Record<string, string> = {
    linkedin: t.contactLinkedinHandle,
    github: t.contactGithubHandle,
    instagram: t.contactInstagramHandle,
  }

  return (
    <section
      id="contact"
      aria-label={t.contactLabel}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 py-24 md:px-10"
    >
      {/*
        Fundo decorativo — combinação de halo central + grid sutil de
        pontos pra dar profundidade no preto sem perder o clean.
      */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
        style={{
          backgroundImage:
            "radial-gradient(circle, color-mix(in oklab, var(--foreground) 10%, transparent) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]"
      >
        <div className="absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/[0.06] blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-14">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-4 text-center"
        >
          <span className="text-sm font-medium uppercase tracking-[0.3em] text-foreground">
            {t.contactLabel}
          </span>
          <h2 className="text-balance text-4xl font-bold tracking-tighter text-foreground md:text-6xl">
            {t.contactTitle}
          </h2>
          <p className="max-w-2xl text-pretty text-base leading-relaxed text-foreground md:text-lg">
            {t.contactSubtitle}
          </p>
        </motion.div>

        <ul className="grid w-full grid-cols-1 gap-5 md:grid-cols-3">
          {channels.map(({ id, label, href, Icon, glow }, i) => (
            <motion.li
              key={id}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{
                duration: 0.7,
                delay: 0.15 + i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <a
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${t.contactCtaLabel} ${label}`}
                className="group relative flex h-full flex-col gap-6 overflow-hidden rounded-2xl border border-border bg-card p-6 backdrop-blur-sm transition-all duration-500 hover:border-foreground/40 hover:bg-card"
              >
                {/* halo de cor por canal, aparece no hover */}
                <div
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100",
                    glow,
                  )}
                />

                <div className="relative flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-background transition-transform duration-500 group-hover:scale-110 group-hover:border-foreground/40">
                    <Icon className="h-5 w-5 text-foreground" aria-hidden />
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 text-foreground transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </div>

                <div className="relative flex flex-col gap-1">
                  <span className="text-xs font-medium uppercase tracking-[0.25em] text-foreground">
                    {label}
                  </span>
                  <span className="text-lg font-semibold text-foreground">
                    {handles[id]}
                  </span>
                </div>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
