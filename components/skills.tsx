"use client"

import { memo } from "react"
import { motion } from "motion/react"
import { Code2, Database, Server, Sparkles, type LucideIcon } from "lucide-react"
import { useLanguage, type Skill } from "./language-provider"
import { cn } from "@/lib/utils"

type SkillCardProps = {
  skill: Skill
  icon: LucideIcon
  className?: string
  delay?: number
  /** Which side the card slides in from */
  side?: "left" | "right"
}

const SkillCard = memo(function SkillCard({ skill, icon: Icon, className, delay = 0, side = "left" }: SkillCardProps) {
  const xOffset = side === "left" ? -80 : 80

  return (
    <motion.article
      initial={{ opacity: 0, x: xOffset }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        // Card base — borda sutil, fundo escuro, hover suave
        "group relative flex h-full flex-col gap-5 overflow-hidden rounded-2xl border border-border bg-card p-8 backdrop-blur-sm transition-colors hover:border-foreground/40 md:p-10",
        className,
      )}
    >
      {/* Brilho sutil de destaque no canto */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-foreground/10 blur-3xl"
      />

      <div className="relative flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-foreground">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          {skill.title}
        </h3>
      </div>

      <p className="relative text-pretty text-base leading-relaxed text-foreground md:text-lg">
        {skill.description}
      </p>
    </motion.article>
  )
})

export function Skills() {
  const { t } = useLanguage()

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative overflow-hidden bg-background py-24 md:py-32"
    >
      <div className="relative mx-auto w-full max-w-[1400px] px-6 md:px-12">
        {/* Cabeçalho da section */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto mb-14 flex max-w-3xl flex-col items-center gap-4 text-center md:mb-20"
        >
          <span className="text-sm font-medium uppercase tracking-[0.3em] text-foreground">
            {t.skillsLabel}
          </span>
          <h2
            id="skills-title"
            className="text-balance text-4xl font-bold tracking-tighter text-foreground md:text-6xl"
          >
            {t.skillsTitle}
          </h2>
        </motion.header>

        {/*
          GRID DAS HABILIDADES
          Linha 1: Frontend 65% (esquerda) + UX 35% (direita)
          Linha 2: Banco de Dados 35% (esquerda) + Backend 65% (direita)

          Em telas pequenas vira coluna única.
        */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[65fr_35fr] md:gap-8">
          <SkillCard skill={t.skillsFrontend} icon={Code2} delay={0} side="left" />
          <SkillCard skill={t.skillsUx} icon={Sparkles} delay={0.15} side="right" />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:mt-8 md:grid-cols-[35fr_65fr] md:gap-8">
          <SkillCard skill={t.skillsDatabase} icon={Database} delay={0} side="left" />
          <SkillCard skill={t.skillsBackend} icon={Server} delay={0.15} side="right" />
        </div>
      </div>
    </section>
  )
}
