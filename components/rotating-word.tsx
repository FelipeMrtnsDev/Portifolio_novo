"use client"

import { useEffect, useRef, useState } from "react"

type RotatingWordProps = {
  words: string[]
  /** ms entre cada caractere ao digitar */
  typingSpeed?: number
  /** ms entre cada caractere ao apagar (geralmente mais rápido) */
  deletingSpeed?: number
  /** ms de pausa quando a palavra completa fica visível */
  pauseAfterTyping?: number
  /** ms de pausa após apagar tudo, antes da próxima palavra */
  pauseAfterDeleting?: number
  className?: string
}

/**
 * Efeito de "typewriter" que cicla por uma lista de palavras: digita uma,
 * pausa, apaga e digita a próxima. Pensado para destacar variações de
 * skill ("frontend" -> "backend" -> "mobile" -> "full stack").
 *
 * Implementação otimizada: roda como um state machine isolado em refs,
 * sem que a lista de deps do useEffect inclua os parâmetros numéricos
 * (que são primitivos passados pelos pais e raramente mudam). Isso
 * evita reagendar timers a cada re-render do pai.
 */
export function RotatingWord({
  words,
  typingSpeed = 90,
  deletingSpeed = 50,
  pauseAfterTyping = 1600,
  pauseAfterDeleting = 250,
  className,
}: RotatingWordProps) {
  const [displayed, setDisplayed] = useState("")

  // Mantemos os parâmetros em refs pra que o useEffect só dependa do
  // array `words` — o ciclo do typewriter sempre lê os valores mais
  // recentes, mas não precisa ser recriado a cada render.
  const speedsRef = useRef({
    typingSpeed,
    deletingSpeed,
    pauseAfterTyping,
    pauseAfterDeleting,
  })
  speedsRef.current = {
    typingSpeed,
    deletingSpeed,
    pauseAfterTyping,
    pauseAfterDeleting,
  }

  useEffect(() => {
    // State machine local: roda em um único loop encadeado de timeouts,
    // sem disparar re-renders em cascata pelo useEffect.
    let cancelled = false
    let timeoutId: ReturnType<typeof setTimeout> | null = null
    let wordIndex = 0
    let phase: "typing" | "deleting" = "typing"
    let current = ""

    const tick = () => {
      if (cancelled) return
      const target = words[wordIndex] ?? ""
      const s = speedsRef.current

      if (phase === "typing") {
        if (current.length < target.length) {
          current = target.slice(0, current.length + 1)
          setDisplayed(current)
          timeoutId = setTimeout(tick, s.typingSpeed)
        } else {
          phase = "deleting"
          timeoutId = setTimeout(tick, s.pauseAfterTyping)
        }
        return
      }

      // phase === "deleting"
      if (current.length > 0) {
        current = target.slice(0, current.length - 1)
        setDisplayed(current)
        timeoutId = setTimeout(tick, s.deletingSpeed)
      } else {
        wordIndex = (wordIndex + 1) % words.length
        phase = "typing"
        timeoutId = setTimeout(tick, s.pauseAfterDeleting)
      }
    }

    tick()

    return () => {
      cancelled = true
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [words])

  return (
    <span className={className}>
      <span aria-live="polite">{displayed}</span>
      {/* Cursor piscante. Usa cor herdada (currentColor) pra acompanhar o tema. */}
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[0.9em] w-[2px] translate-y-[0.05em] animate-pulse bg-current align-middle"
      />
    </span>
  )
}
