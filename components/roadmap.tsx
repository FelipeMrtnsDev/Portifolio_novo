"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react"
import { useLanguage } from "./language-provider"

export function Roadmap() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const [activeIndex, setActiveIndex] = useState(0)
  const { t } = useLanguage()
  const milestones = t.milestones

  // Mede o quanto o track horizontal precisa se deslocar pra mostrar tudo.
  // Usa ResizeObserver no track + debounce no resize de window pra evitar
  // medições repetidas durante o arrasto da janela. Mais barato e robusto
  // que escutar window.resize cru.
  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return
      const trackWidth = trackRef.current.scrollWidth
      const viewportWidth = window.innerWidth
      setDistance(Math.max(0, trackWidth - viewportWidth))
    }
    measure()

    let timeoutId: ReturnType<typeof setTimeout> | null = null
    const debouncedMeasure = () => {
      if (timeoutId) clearTimeout(timeoutId)
      timeoutId = setTimeout(measure, 120)
    }

    // ResizeObserver dispara quando o conteúdo do track muda de tamanho
    // (mais preciso que window.resize, que não pega mudanças internas).
    const ro =
      typeof ResizeObserver !== "undefined" && trackRef.current
        ? new ResizeObserver(debouncedMeasure)
        : null
    if (ro && trackRef.current) ro.observe(trackRef.current)

    window.addEventListener("resize", debouncedMeasure)
    return () => {
      if (timeoutId) clearTimeout(timeoutId)
      ro?.disconnect()
      window.removeEventListener("resize", debouncedMeasure)
    }
    // Re-mede também quando o idioma muda, pois os textos dos cards
    // podem alterar a largura total do track horizontal.
  }, [milestones])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  })

  // Translação horizontal proporcional ao scroll vertical: cards entram
  // da direita pra esquerda de forma totalmente fluída.
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])

  // Mapeia o progresso do scroll pra um índice de milestone "ativo".
  // Como o primeiro card já entra centralizado em progress 0 e o último
  // termina centralizado em progress 1, distribuímos uniformemente
  // os marcos ao longo do intervalo. Atualiza um state pra que o card
  // ativo seja destacado visualmente.
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const total = milestones.length
    if (total === 0) return
    const clamped = Math.max(0, Math.min(1, latest))
    const index = Math.min(total - 1, Math.round(clamped * (total - 1)))
    setActiveIndex(index)
  })

  return (
    <section
      id="roadmap"
      ref={sectionRef}
      // -mt-[100vh] faz a section sobrepor os últimos 100vh do About: enquanto
      // o About ainda está sticky-pinned, esta section sobe vinda de baixo,
      // cobrindo a tela de baixo pra cima. z-10 garante que ela seja pintada
      // por cima do About durante a transição. Depois que cobre tudo, o sticky
      // interno trava e o scroll vertical vira translação horizontal dos cards.
      className="relative z-10 -mt-[100vh] h-[500vh] bg-background"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden bg-background">
        {/*
          Fundo decorativo — grid de linhas finas que dá uma textura
          de "blueprint", combinando com a ideia de roadmap/trajetória.
        */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, color-mix(in oklab, var(--foreground) 7%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--foreground) 7%, transparent) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative mb-16 px-6 md:px-24">
          <span className="text-sm font-medium uppercase tracking-[0.3em] text-foreground">
            {t.roadmapLabel}
          </span>
          <h2 className="mt-2 text-balance text-4xl font-bold tracking-tighter text-foreground md:text-6xl">
            {t.roadmapTitle}
          </h2>
        </div>

        <div className="relative">
          {/* Linha horizontal contínua atrás dos cards (o "trilho" do roadmap) */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-border"
          />

          <motion.div
            ref={trackRef}
            style={{ x }}
            className="relative flex items-center gap-12 pl-[10vw] pr-[10vw] will-change-transform md:gap-20"
          >
            {milestones.map((m, i) => {
              const isTop = i % 2 === 0
              const isActive = i === activeIndex
              return (
                <div
                  key={i}
                  className="relative flex h-[60vh] w-[80vw] shrink-0 flex-col items-center justify-center sm:w-[55vw] md:w-[34vw] lg:w-[26vw]"
                >
                  {/*
                    Card alternando topo / base. Quando ativo (o card mais
                    próximo do centro da viewport conforme o scroll), ganha
                    borda destacada, sombra e leve scale up pra deixar claro
                    em qual marco do roadmap o usuário está.
                  */}
                  <div
                    className={[
                      isTop
                        ? "absolute left-0 right-0 top-0"
                        : "absolute bottom-0 left-0 right-0",
                      "flex flex-col gap-2 rounded-lg border bg-card p-6 transition-all duration-300 ease-out",
                      isActive
                        ? "border-primary shadow-xl scale-[1.04] bg-card"
                        : "border-border shadow-sm scale-100 opacity-70",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "text-xs font-semibold uppercase tracking-[0.3em] text-foreground transition-opacity duration-300",
                        isActive ? "opacity-100" : "opacity-60",
                      ].join(" ")}
                    >
                      {m.year}
                    </span>
                    <h3 className="text-balance text-xl font-bold tracking-tight text-foreground md:text-2xl">
                      {m.title}
                    </h3>
                    <p className="text-pretty text-sm leading-relaxed text-foreground">
                      {m.description}
                    </p>
                  </div>

                  {/* Conector vertical do card até o ponto na linha */}
                  <div
                    aria-hidden
                    className={[
                      isTop
                        ? "absolute left-1/2 top-[28%] h-[22%] w-px -translate-x-1/2"
                        : "absolute bottom-[28%] left-1/2 h-[22%] w-px -translate-x-1/2",
                      "transition-colors duration-300",
                      isActive ? "bg-primary" : "bg-border",
                    ].join(" ")}
                  />

                  {/* Ponto sobre a linha — também destaca quando ativo */}
                  <div
                    aria-hidden
                    className={[
                      "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-background transition-all duration-300",
                      isActive
                        ? "h-4 w-4 bg-primary"
                        : "h-3 w-3 bg-foreground",
                    ].join(" ")}
                  />
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
