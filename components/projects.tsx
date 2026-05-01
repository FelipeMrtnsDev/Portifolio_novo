"use client"

import { motion } from "motion/react"

import { memo, useCallback, useEffect, useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import useEmblaCarousel from "embla-carousel-react"
import { AlertTriangle, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { useLanguage } from "./language-provider"
import { useLoading } from "./loading-provider"
import { projects } from "@/lib/projects"
import { cn } from "@/lib/utils"

const SCROLL_KEY = "landing-return-scroll-y"

export function Projects() {
  const { t, language } = useLanguage()
  const { triggerLoading } = useLoading()
  const router = useRouter()

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: false,
    loop: false,
  })

  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setCanPrev(emblaApi.canScrollPrev())
    setCanNext(emblaApi.canScrollNext())
    setActiveIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on("select", onSelect)
    emblaApi.on("reInit", onSelect)
    return () => {
      emblaApi.off("select", onSelect)
      emblaApi.off("reInit", onSelect)
    }
  }, [emblaApi, onSelect])

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  const handleOpenProject = (slug: string) => {
    // Guarda exatamente o ponto da landing pra restaurar quando voltar.
    if (typeof window !== "undefined") {
      sessionStorage.setItem(SCROLL_KEY, String(window.scrollY))
    }
    triggerLoading(() => {
      router.push(`/projects/${slug}`)
    })
  }

  return (
    <section
      id="projects"
      // Section regular sem -mt: começa logo após o Roadmap terminar de
      // soltar o sticky. Mantém o ritmo da página sem sobrepor o anterior.
      className="relative z-0 overflow-hidden bg-background py-24 md:py-32"
    >
      {/*
        Fundo decorativo — linhas verticais sutis (estilo "trilho")
        com fade nas laterais. Dá uma textura editorial sem bagunçar
        o visual clean dos cards de projeto.
      */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in oklab, var(--foreground) 6%, transparent) 1px, transparent 1px)",
          backgroundSize: "120px 100%",
        }}
      />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-3"
        >
          <span className="text-sm font-medium uppercase tracking-[0.3em] text-foreground">
            {t.projectsLabel}
          </span>
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <h2 className="text-balance text-4xl font-bold tracking-tighter text-foreground md:text-6xl">
              {t.projectsTitle}
            </h2>
            <p className="max-w-md text-pretty text-sm leading-relaxed text-foreground md:text-base">
              {t.projectsSubtitle}
            </p>
          </div>
        </motion.div>

        {/* Carrossel */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex gap-6 md:gap-8">
              {projects.map((project, i) => (
                <article
                  key={project.slug}
                  className="relative flex shrink-0 grow-0 basis-[88%] flex-col gap-3 sm:basis-[70%] md:basis-[58%] lg:basis-[48%] xl:basis-[42%]"
                  aria-current={activeIndex === i ? "true" : undefined}
                >
                  <ProjectCard
                    project={project}
                    language={language}
                    seeMoreLabel={t.ctaSeeMore}
                    onOpen={() => handleOpenProject(project.slug)}
                  />

                  <div className="flex items-baseline justify-between gap-4 px-1">
                    <h3 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                      {project.title}
                    </h3>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-foreground">
                      {project.year} — {project.role[language]}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Controles */}
          <div className="mt-10 flex items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <CarouselButton
                disabled={!canPrev}
                onClick={scrollPrev}
                ariaLabel={t.carouselPrev}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </CarouselButton>
              <CarouselButton
                disabled={!canNext}
                onClick={scrollNext}
                ariaLabel={t.carouselNext}
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </CarouselButton>
            </div>

            <div className="flex items-center gap-2" aria-hidden="true">
              {projects.map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "h-1 rounded-full transition-all duration-300",
                    activeIndex === i
                      ? "w-8 bg-foreground"
                      : "w-4 bg-foreground/20",
                  )}
                />
              ))}
            </div>

            <span className="font-mono text-xs uppercase tracking-[0.3em] text-foreground">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

const CarouselButton = memo(function CarouselButton({
  children,
  onClick,
  disabled,
  ariaLabel,
}: {
  children: React.ReactNode
  onClick: () => void
  disabled?: boolean
  ariaLabel: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn(
        "flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-all duration-300",
        "hover:bg-foreground hover:text-background",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        "disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-foreground",
      )}
    >
      {children}
    </button>
  )
})

const ProjectCard = memo(function ProjectCard({
  project,
  language,
  seeMoreLabel,
  onOpen,
}: {
  project: (typeof projects)[number]
  language: "pt" | "en"
  seeMoreLabel: string
  onOpen: () => void
}) {
  return (
    <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-card md:aspect-[16/10]">
      <Image
        src={project.image || "/placeholder.svg"}
        alt={project.title}
        fill
        sizes="(min-width: 1280px) 42vw, (min-width: 1024px) 48vw, (min-width: 768px) 58vw, (min-width: 640px) 70vw, 88vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        priority={false}
      />

      {/* Gradiente que aparece no hover pra dar contraste pro overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Overlay de descrição + tags + CTA — div nativa: a animação
          é via classes Tailwind (transition-opacity), sem custo de motion. */}
      <div
        className="pointer-events-none absolute inset-0 flex flex-col justify-end gap-4 p-6 opacity-0 transition-opacity duration-500 group-hover:pointer-events-auto group-hover:opacity-100 md:p-8"
      >
        <p className="max-w-md text-pretty text-sm leading-relaxed text-foreground md:text-base">
          {project.short[language]}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-foreground/30 bg-background/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground backdrop-blur-md"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {seeMoreLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Indicador discreto no canto, sempre visível */}
      <div className="pointer-events-none absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-background/70 text-foreground backdrop-blur-md transition-all duration-500 group-hover:opacity-0">
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </div>

      {/*
        Aviso opcional do projeto (ex.: backend fora do ar). Fica
        ancorado no canto inferior esquerdo do card pra ser visto sem
        precisar de hover, com tom amarelado pra puxar atenção sem
        agredir o visual clean.
      */}
      {project.notice && (
        <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.15em] text-amber-200 backdrop-blur-md">
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{project.notice[language]}</span>
        </div>
      )}
    </div>
  )
})
