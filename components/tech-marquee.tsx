"use client"

import { memo } from "react"
import { motion, type MotionValue } from "motion/react"

const techsTop = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Node.js",
  "HTML5",
  "CSS3",
] as const

const techsBottom = [
  "PostgreSQL",
  "MongoDB",
  "Python",
  "Docker",
  "Git",
  "REST API",
  "GraphQL",
  "Vercel",
] as const

type Row = {
  items: readonly string[]
  direction: "left" | "right"
  duration?: number
}

/**
 * MarqueeRow — animação 100% CSS (GPU-accelerated), sem custo de
 * runtime no thread principal. Antes usávamos motion para animar o
 * `x`, o que faz o motion atualizar o transform a cada frame via JS.
 * Aqui, o navegador compõe direto na GPU e o JS pode ficar livre pra
 * tratar scroll, hover e demais interações.
 */
const MarqueeRow = memo(function MarqueeRow({
  items,
  direction,
  duration = 30,
}: Row) {
  // Duplica os itens para que o loop CSS seja contínuo
  const looped = [...items, ...items]
  const animationName =
    direction === "left" ? "marquee-left" : "marquee-right"

  return (
    <div className="overflow-hidden">
      <div
        className="flex w-max items-center gap-12 whitespace-nowrap py-4 will-change-transform"
        style={{
          animation: `${animationName} ${duration}s linear infinite`,
        }}
      >
        {looped.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="flex items-center gap-12 text-2xl font-semibold tracking-tight text-foreground md:text-4xl"
          >
            {tech}
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-foreground"
            />
          </span>
        ))}
      </div>
    </div>
  )
})

type Props = {
  /** MotionValue de 0 a 1 vindo do scroll do Hero — controla o fade-in das faixas */
  opacity: MotionValue<number>
}

export function TechMarquee({ opacity }: Props) {
  return (
    <motion.div
      style={{ opacity }}
      className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col gap-2 border-y border-border/60 bg-background/40 py-2 backdrop-blur-sm"
    >
      {/*
        Keyframes locais — colocar inline aqui (e não no globals.css)
        mantém o CSS escopado ao componente que efetivamente usa.
      */}
      <style jsx>{`
        @keyframes marquee-left {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }
        @keyframes marquee-right {
          from {
            transform: translate3d(-50%, 0, 0);
          }
          to {
            transform: translate3d(0, 0, 0);
          }
        }
      `}</style>
      <MarqueeRow items={techsTop} direction="right" duration={35} />
      <MarqueeRow items={techsBottom} direction="left" duration={30} />
    </motion.div>
  )
}
