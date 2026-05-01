"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useLenis } from "./smooth-scroll"
import { useLanguage } from "./language-provider"
import { cn } from "@/lib/utils"

export function SideNav() {
  const { scrollTo } = useLenis()
  const { t } = useLanguage()
  const [activeId, setActiveId] = useState<string>("hero")
  // Por padrão a navegação lateral começa ABERTA — todos os links das
  // sections já aparecem na lateral. O usuário pode clicar no botão
  // de chevron pra recolher e ter mais espaço visual quando quiser.
  const [expanded, setExpanded] = useState(true)

  // useMemo evita recriar o array de sections a cada render (e a cada
  // mudança de idioma, só quando os labels mudarem de fato).
  const sections = useMemo(
    () => [
      { id: "hero", label: t.navHero },
      { id: "about", label: t.navAbout },
      { id: "roadmap", label: t.navRoadmap },
      { id: "skills", label: t.navSkills },
      { id: "projects", label: t.navProjects },
      { id: "contact", label: t.navContact },
    ],
    [t],
  )

  // Cache dos elementos das sections — evita um getElementById por
  // frame de scroll. É preenchido uma vez no mount e revalidado em
  // resize (quando layouts grandes podem mudar de altura).
  const sectionElsRef = useRef<Array<{ id: string; el: HTMLElement }>>([])

  useEffect(() => {
    // Detecta qual section está ativa pegando aquela cujo topo já passou
    // do meio da viewport. Usa uma única passada pelo cache de elementos
    // (sem getElementById a cada scroll) e roda em rAF — o handler
    // do scroll só agenda; a leitura de layout acontece no próximo
    // frame, evitando layout thrashing com o Lenis (que dispara muitos
    // eventos por segundo em telas de alta taxa de atualização).
    const refreshCache = () => {
      const cache: Array<{ id: string; el: HTMLElement }> = []
      for (const { id } of sections) {
        const el = document.getElementById(id)
        if (el) cache.push({ id, el })
      }
      sectionElsRef.current = cache
    }
    refreshCache()

    let rafId = 0
    let lastActive = activeId

    const computeActive = () => {
      rafId = 0
      const viewportMid = window.innerHeight / 2
      const cache = sectionElsRef.current
      let current = cache[0]?.id ?? "hero"
      // O primeiro cujo topo já passou do meio da viewport é o ativo.
      // Iterar do final pro início permite parar no primeiro match.
      for (let i = cache.length - 1; i >= 0; i--) {
        const top = cache[i].el.getBoundingClientRect().top
        if (top - viewportMid <= 0) {
          current = cache[i].id
          break
        }
      }
      if (current !== lastActive) {
        lastActive = current
        setActiveId(current)
      }
    }

    const onScroll = () => {
      if (rafId !== 0) return
      rafId = requestAnimationFrame(computeActive)
    }

    const onResize = () => {
      refreshCache()
      onScroll()
    }

    computeActive()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize)
    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sections])

  const handleNavigate = (id: string) => {
    // Para "about", queremos parar exatamente onde a animação termina,
    // não no início da section. A section About tem 300vh e a animação
    // de entrada (foto + texto) finaliza em scrollYProgress = 0.18.
    // Resolvendo pra scrollY:
    //   scrollY = sectionTop + 0.18 * (300vh - 100vh) = sectionTop + 36vh
    if (id === "about") {
      const el = document.getElementById("about")
      if (!el) return
      const sectionTop = el.getBoundingClientRect().top + window.scrollY
      const offset = window.innerHeight * 0.36 // 36vh = onde a animação completa
      scrollTo(sectionTop + offset)
      return
    }

    scrollTo(`#${id}`)
  }

  return (
    <nav
      aria-label="Navegação principal"
      className="fixed left-6 top-1/2 z-50 -translate-y-1/2 md:left-10"
    >
      <div className="flex items-center gap-3">
        {/*
          Botão de expandir/recolher — sempre visível. Quando recolhido,
          aparece um chevron pra direita; quando expandido, vira um
          chevron pra esquerda indicando "fechar".
        */}
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-controls="side-nav-list"
          aria-label={expanded ? "Recolher navegação" : "Expandir navegação"}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-full border border-foreground/20 bg-background/60 text-foreground backdrop-blur-md transition-all duration-300",
            "hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          )}
        >
          {expanded ? (
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        {/*
          Lista de itens — só renderiza/anima quando expanded === true.
          Animação suave de slide + fade pra dar fluidez ao recolher.
        */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.ul
              id="side-nav-list"
              key="side-nav-list"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-4"
            >
              {sections.map(({ id, label }) => {
                const isActive = activeId === id
                return (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => handleNavigate(id)}
                      className={cn(
                        // Tudo em foreground (branco no dark, preto no light).
                        // Diferenciamos ativo/inativo só pelo peso e por uma
                        // bolinha indicadora — sem virar cinza.
                        "flex items-center gap-3 text-left text-sm uppercase tracking-[0.2em] text-foreground transition-all duration-300",
                        isActive
                          ? "font-bold"
                          : "font-medium hover:font-semibold",
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "inline-block rounded-full bg-foreground transition-all duration-300",
                          isActive ? "h-2 w-6" : "h-1.5 w-1.5",
                        )}
                      />
                      <span>{label}</span>
                    </button>
                  </li>
                )
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}
