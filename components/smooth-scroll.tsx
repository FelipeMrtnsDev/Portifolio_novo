"use client"

import { createContext, useContext, useEffect, useRef, type ReactNode } from "react"
import Lenis from "lenis"

type LenisContextValue = {
  lenis: Lenis | null
  scrollTo: (target: string | number | HTMLElement, options?: { offset?: number; duration?: number }) => void
}

const LenisContext = createContext<LenisContextValue>({
  lenis: null,
  scrollTo: () => {},
})

export function useLenis() {
  return useContext(LenisContext)
}

// Easing exponencial out — definido fora do componente pra evitar
// recriação a cada render. É a mesma função usada pelo Lenis tanto na
// inicialização quanto nos `scrollTo` programáticos.
const easeOutExpo = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t))

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    // Inicializa Lenis para um scroll extremamente fluído (sensação de 240hz)
    const lenis = new Lenis({
      // duração curta + easing exponencial = scroll super responsivo e fluído
      duration: 1.1,
      easing: easeOutExpo,
      // multiplicadores ajustados pra um feel "high refresh rate"
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      smoothWheel: true,
      // sincroniza com o requestAnimationFrame nativo
      syncTouch: false,
    })

    lenisRef.current = lenis

    let rafId: number
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const scrollTo: LenisContextValue["scrollTo"] = (target, options) => {
    lenisRef.current?.scrollTo(target, {
      offset: options?.offset ?? 0,
      duration: options?.duration ?? 1.4,
      easing: easeOutExpo,
    })
  }

  return <LenisContext.Provider value={{ lenis: lenisRef.current, scrollTo }}>{children}</LenisContext.Provider>
}
