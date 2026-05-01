"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { AlertTriangle, ArrowLeft, ArrowUpRight, Github } from "lucide-react"
import { motion } from "motion/react"
import { useLanguage } from "./language-provider"
import { useLoading } from "./loading-provider"
import type { Project } from "@/lib/projects"

export function ProjectDetail({ project }: { project: Project }) {
  const { t, language } = useLanguage()
  const { triggerLoading } = useLoading()
  const router = useRouter()

  const handleBack = () => {
    triggerLoading(() => {
      router.push("/")
    })
  }

  return (
    <main className="relative min-h-screen bg-background">
      {/* Botão voltar — flutuante no topo esquerdo, fora do header central */}
      <div className="fixed left-6 top-6 z-40 md:left-10 md:top-8">
        <button
          type="button"
          onClick={handleBack}
          className="group inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-2 text-sm font-medium text-foreground backdrop-blur-md transition-all duration-300 hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          {t.ctaBack}
        </button>
      </div>

      <article className="mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-24 pt-32 md:gap-20 md:px-12 md:pt-40">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            <span>{project.year}</span>
            <span aria-hidden="true">/</span>
            <span>{project.role[language]}</span>
          </div>

          <h1 className="text-balance text-5xl font-bold tracking-tighter md:text-7xl">
            {project.title}
          </h1>

          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            {project.short[language]}
          </p>

          {/*
            Aviso opcional em destaque — aparece logo abaixo da descrição
            curta pra ser a primeira coisa que o visitante vê antes de
            clicar em "Acessar projeto".
          */}
          {project.notice && (
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-sm font-medium text-amber-300">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>{project.notice[language]}</span>
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {t.ctaVisit}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors duration-300 hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                {t.ctaGithub}
              </a>
            )}
          </div>
        </motion.header>

        {/* Imagem principal */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-card"
        >
          <Image
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            fill
            priority
            sizes="(min-width: 1024px) 64rem, 100vw"
            className="object-cover"
          />
        </motion.div>

        {/* Detalhes */}
        <motion.section
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-12 md:grid-cols-[1fr_2fr] md:gap-16"
        >
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                {t.projectStack}
              </h2>
              <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/80"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                {t.projectHighlights}
              </h2>
              <ul className="flex flex-col gap-3">
                {project.highlights[language].map((h, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-sm leading-relaxed text-foreground/80"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 inline-block h-1 w-4 shrink-0 bg-foreground"
                    />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              {t.projectOverview}
            </h2>
            <p className="text-pretty text-lg leading-relaxed text-foreground/90 md:text-xl">
              {project.description[language]}
            </p>
          </div>
        </motion.section>
      </article>
    </main>
  )
}
