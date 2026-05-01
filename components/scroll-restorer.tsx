"use client"

import { useEffect } from "react"
import { useLenis } from "./smooth-scroll"

const SCROLL_KEY = "landing-return-scroll-y"

/**
 * Restaura o scroll exatamente onde o usuário estava na landing antes
 * de abrir um projeto. A flag é gravada em sessionStorage pelo carrossel
 * de projetos no momento do clique em "ver mais".
 *
 * Usa o `scrollTo` do contexto Lenis (que acessa a ref no momento da
 * chamada, contornando o fato de o context value ser fechado em render
 * antes do Lenis estar instanciado).
 */
export function ScrollRestorer() {
  const { scrollTo } = useLenis()

  useEffect(() => {
    if (typeof window === "undefined") return
    const stored = sessionStorage.getItem(SCROLL_KEY)
    if (!stored) return

    const y = Number(stored)
    if (Number.isNaN(y)) {
      sessionStorage.removeItem(SCROLL_KEY)
      return
    }

    sessionStorage.removeItem(SCROLL_KEY)

    // 2 RAFs: o primeiro garante que o Lenis foi instanciado (useEffect
    // do SmoothScroll já rodou); o segundo garante que o layout das
    // sections grandes (Hero/About/Roadmap em vh) foi medido e o
    // documento atingiu o tamanho final.
    let raf2 = 0
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        scrollTo(y, { duration: 0 })
      })
    })

    return () => {
      cancelAnimationFrame(raf1)
      cancelAnimationFrame(raf2)
    }
    // scrollTo é estável (definido inline no provider) mas pode mudar
    // de identidade entre renders; usamos eslint-disable pra garantir
    // que o efeito só roda uma vez.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return null
}
