"use client"

import { useEffect, useState } from "react"
import { motion, useScroll, useTransform, useMotionTemplate } from "motion/react"
import { Languages, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useLanguage } from "./language-provider"

/**
 * Mini-header flutuante centralizado no topo da página.
 *
 * Comportamento:
 * - No topo (scrollY = 0): apenas os botões aparecem, sem fundo nem borda.
 * - Conforme o usuário scrolla, os botões dão um leve zoom in e o
 *   container ganha um fundo "liquid glass" (blur + saturação + leve
 *   transparência) com bordas arredondadas, criando um efeito de
 *   vidro fosco flutuando sobre o conteúdo.
 *
 * A animação é totalmente scroll-driven (sem snap) usando MotionValues
 * derivadas do scrollY do window.
 */
export function FloatingHeader() {
  const { scrollY } = useScroll()
  const { setTheme, resolvedTheme } = useTheme()
  const { language, toggleLanguage, t } = useLanguage()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  // Faixa de transição: 0 -> 80px de scroll é onde o efeito acontece.
  const SCROLL_END = 80

  // Container ganha fundo translúcido + borda + sombra.
  // Usamos progresso 0→100 e useMotionTemplate (compõe strings sem
  // alocar funções de transform por frame — mais eficiente que
  // useTransform com callback string).
  const progress = useTransform(scrollY, [0, SCROLL_END], [0, 100])
  const bgPct = useTransform(progress, (v) => Math.round(v * 0.55))
  const borderPct = useTransform(progress, (v) => Math.round(v * 0.8))
  const shadowPct = useTransform(progress, (v) => Math.round(v))
  const insetPct = useTransform(progress, (v) => Math.round(v * 0.6))
  const blurAmount = useTransform(scrollY, [0, SCROLL_END], [0, 20])

  // Botões dão um leve zoom in conforme o fundo aparece
  const buttonsScale = useTransform(scrollY, [0, SCROLL_END], [1, 1.08])

  // useMotionTemplate é otimizado: só recompõe a string quando algum
  // dos valores muda, e evita criar closures novas por frame.
  const backgroundColor = useMotionTemplate`color-mix(in oklab, var(--background) ${bgPct}%, transparent)`
  const borderColor = useMotionTemplate`color-mix(in oklab, var(--border) ${borderPct}%, transparent)`
  const boxShadow = useMotionTemplate`0 8px 32px -8px color-mix(in oklab, var(--foreground) ${shadowPct}%, transparent), 0 1px 0 0 color-mix(in oklab, var(--background) ${insetPct}%, transparent) inset`
  const backdropFilter = useMotionTemplate`blur(${blurAmount}px) saturate(1.6)`

  const isDark = mounted ? resolvedTheme === "dark" : false

  return (
    <div
      role="toolbar"
      aria-label="Header flutuante"
      className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center"
    >
      <motion.div
        style={{
          backgroundColor,
          borderColor,
          boxShadow,
          backdropFilter,
          WebkitBackdropFilter: backdropFilter,
        }}
        className="pointer-events-auto flex items-center gap-1 rounded-full border p-1"
      >
        {/* Botão de idioma */}
        <motion.button
          type="button"
          onClick={toggleLanguage}
          style={{ scale: buttonsScale }}
          aria-label={t.toggleLanguage}
          className="flex h-9 items-center gap-2 rounded-full px-3 text-sm font-medium text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Languages className="h-4 w-4" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-wider">
            {language}
          </span>
        </motion.button>

        {/* Separador discreto */}
        <span
          aria-hidden="true"
          className="mx-0.5 h-5 w-px bg-foreground/10"
        />

        {/* Botão de tema */}
        <motion.button
          type="button"
          onClick={() => setTheme(isDark ? "light" : "dark")}
          style={{ scale: buttonsScale }}
          aria-label={t.toggleTheme}
          className="relative flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {/* Evita flash com SSR: usa Sun por padrão até montar */}
          <Sun
            className={`h-4 w-4 transition-all duration-300 ${
              mounted && isDark
                ? "scale-0 -rotate-90 opacity-0"
                : "scale-100 rotate-0 opacity-100"
            }`}
            aria-hidden="true"
          />
          <Moon
            className={`absolute h-4 w-4 transition-all duration-300 ${
              mounted && isDark
                ? "scale-100 rotate-0 opacity-100"
                : "scale-0 rotate-90 opacity-0"
            }`}
            aria-hidden="true"
          />
        </motion.button>
      </motion.div>
    </div>
  )
}
