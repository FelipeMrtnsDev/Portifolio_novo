"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "motion/react"
import { useLanguage } from "./language-provider"

// Onde a animação de entrada (foto + texto) termina, em progresso de scroll.
// Reduzido pra 0.18 — antes era 0.4 e o texto só atingia opacidade 100
// quando o usuário já estava praticamente entrando no Roadmap. Agora
// ele aparece bem cedo, no começo da section.
const ANIM_END = 0.18

export function About() {
  const ref = useRef<HTMLElement>(null)
  const { t } = useLanguage()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  })

  // Felipe entra pela DIREITA, ancorado embaixo à direita da tela.
  // Já começa praticamente posicionado e durante o scroll é só
  // "empurrado" um pouquinho mais pro meio (até 30%).
  const felipeX = useTransform(scrollYProgress, [0, ANIM_END], ["50%", "30%"])
  const felipeOpacity = useTransform(scrollYProgress, [0, 0.05], [0.85, 1])

  // Robô entra pela ESQUERDA, ancorado embaixo à esquerda. Já começa
  // visível (-60%) e é empurrado um pouco mais pro centro (até -40%).
  const robotX = useTransform(scrollYProgress, [0, ANIM_END], ["-60%", "-40%"])
  const robotOpacity = useTransform(scrollYProgress, [0, 0.05], [0.85, 1])

  // Texto central — fade + leve zoom. Termina bem cedo (em ANIM_END = 0.18)
  // pra que ao chegar na section o usuário já veja o texto completo,
  // sem ter que rolar até quase o Roadmap.
  const textOpacity = useTransform(scrollYProgress, [0.02, ANIM_END], [0, 1])
  const textScale = useTransform(scrollYProgress, [0.02, ANIM_END], [0.94, 1])

  return (
    <section id="about" ref={ref} className="relative h-[300vh] bg-background">
      {/*
        Fundo decorativo — grid sutil de pontos com fade radial.
        Mantém o visual clean mas dá uma textura interessante por trás
        das fotos, evitando que o fundo pareça vazio.
      */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        style={{
          backgroundImage:
            "radial-gradient(circle, color-mix(in oklab, var(--foreground) 12%, transparent) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {/* Robô — encostado no fim da tela embaixo, à esquerda.
            NÃO é priority: a imagem só aparece DEPOIS dos 200vh do Hero,
            então não compete com o LCP. Também é puramente decorativa. */}
        <motion.div
          style={{ x: robotX, opacity: robotOpacity }}
          className="pointer-events-none absolute bottom-0 left-0 h-screen w-[85vw] max-w-[1200px]"
          aria-hidden="true"
        >
          <Image
            src="/robot-side.png"
            alt=""
            fill
            loading="lazy"
            sizes="(min-width: 1200px) 1200px, 85vw"
            className="object-contain object-bottom"
          />
        </motion.div>

        {/* Felipe — encostado no fim da tela embaixo, à direita.
            Também não é priority pelo mesmo motivo (fica abaixo do fold). */}
        <motion.div
          style={{ x: felipeX, opacity: felipeOpacity }}
          className="pointer-events-none absolute bottom-0 right-0 h-screen w-[85vw] max-w-[1200px]"
        >
          <Image
            src="/felipe-side.png"
            alt="Felipe de perfil"
            fill
            loading="lazy"
            sizes="(min-width: 1200px) 1200px, 85vw"
            className="object-contain object-bottom"
          />
        </motion.div>

        {/* Texto central — sem label "Sobre" em cima, e o corpo do texto
            agora vem em branco (foreground) em vez do tom muted. */}
        <motion.div
          style={{ opacity: textOpacity, scale: textScale }}
          className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center"
        >
          <h2 className="text-balance text-4xl font-bold tracking-tighter text-foreground md:text-6xl">
            {t.aboutTitle}
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-foreground">
            {t.aboutPara1}
          </p>
          <p className="text-pretty text-base leading-relaxed text-foreground">
            {t.aboutPara2}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
