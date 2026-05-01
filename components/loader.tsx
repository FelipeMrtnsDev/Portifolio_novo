"use client"

import { useEffect, useState } from "react"
import { motion } from "motion/react"

type LoaderProps = {
  /**
   * Disparado assim que a tela está totalmente coberta e a animação de
   * entrada (iniciais) terminou. Bom momento pra disparar uma navegação,
   * já que a UI por trás do loader pode ser trocada sem flicker.
   */
  onCovered?: () => void
  /**
   * Disparado quando a animação de saída (split reveal) termina e o loader
   * pode ser desmontado.
   */
  onComplete?: () => void
}

const INTRO_DURATION = 1700
const COVERED_HOLD = 380

export function Loader({ onCovered, onComplete }: LoaderProps) {
  const [phase, setPhase] = useState<"intro" | "covered" | "exiting">("intro")

  useEffect(() => {
    if (phase === "intro") {
      const t = setTimeout(() => {
        setPhase("covered")
        onCovered?.()
      }, INTRO_DURATION)
      return () => clearTimeout(t)
    }
    if (phase === "covered") {
      const t = setTimeout(() => setPhase("exiting"), COVERED_HOLD)
      return () => clearTimeout(t)
    }
  }, [phase, onCovered])

  const splitting = phase === "exiting"

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[200]"
      aria-hidden="true"
    >
      {/* Metade superior — sobe na saída */}
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2 bg-background"
        initial={{ y: 0 }}
        animate={{ y: splitting ? "-100%" : 0 }}
        transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* Metade inferior — desce na saída.
          Anexamos o onAnimationComplete aqui (ambas têm a mesma duração) para
          notificar o pai apenas uma vez quando o reveal terminar. */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-background"
        initial={{ y: 0 }}
        animate={{ y: splitting ? "100%" : 0 }}
        transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] }}
        onAnimationComplete={() => {
          if (splitting) onComplete?.()
        }}
      />

      {/* Iniciais centralizadas. Ficam por cima de ambas as metades durante
          a fase de intro e desaparecem antes do split. */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="relative flex items-baseline"
          animate={
            splitting
              ? { opacity: 0, scale: 0.94, filter: "blur(12px)" }
              : { opacity: 1, scale: 1, filter: "blur(0px)" }
          }
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Letter delay={0.15}>F</Letter>
          <Letter delay={0.32}>M</Letter>

          {/* Ponto final, como assinatura */}
          <motion.span
            className="ml-2 inline-block h-3 w-3 rounded-full bg-foreground md:h-4 md:w-4"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.4,
              delay: 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </motion.div>

        {/* Linha decorativa abaixo das iniciais, cresce do centro pros lados */}
        <motion.div
          className="absolute top-[calc(50%+5rem)] h-px bg-foreground/60 md:top-[calc(50%+7rem)]"
          initial={{ width: 0 }}
          animate={splitting ? { width: 0, opacity: 0 } : { width: 96 }}
          transition={{
            duration: 0.7,
            delay: splitting ? 0 : 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      </div>
    </div>
  )
}

function Letter({
  children,
  delay = 0,
}: {
  children: React.ReactNode
  delay?: number
}) {
  // overflow-hidden no wrapper + translate Y dentro = efeito de máscara,
  // a letra "sobe" de baixo da linha, sem aparecer cortada por cima.
  return (
    <span className="inline-block overflow-hidden leading-none">
      <motion.span
        className="block text-[clamp(7rem,17vw,15rem)] font-bold leading-none tracking-[-0.06em] text-foreground"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.95, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  )
}
