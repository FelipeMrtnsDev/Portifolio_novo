"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "motion/react"
import { TechMarquee } from "./tech-marquee"
import { useLanguage } from "./language-provider"
import { RotatingWord } from "./rotating-word"

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { t } = useLanguage()

  // Mapeia o progresso do scroll dentro da section (que tem 200vh).
  // Enquanto o usuário scrolla esses 200vh, o conteúdo fica sticky e dá zoom.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  })

  // A imagem encolhe (zoom out) ao longo do scroll, parando num tamanho
  // que mostra o retrato bem enquadrado — a base com o corpo + o rosto
  // visíveis dentro do frame decorativo, sem cortar nada importante.
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 0.45])
  // E sobe junto, indo pra um ponto centralizado verticalmente onde o
  // retrato fica visualmente enquadrado entre as duas faixas de
  // tecnologias.
  const imageY = useTransform(scrollYProgress, [0, 1], ["0vh", "-22vh"])
  // A foto permanece SEMPRE visível durante todo o scroll do Hero —
  // ela só dá zoom out e sobe, nunca some.
  const imageOpacity = useTransform(scrollYProgress, [0, 1], [1, 1])

  // A moldura ao redor da foto NÃO aparece quando o Hero está parado no
  // topo. Assim que o usuário começa a rolar, ela surge rapidamente e
  // permanece totalmente visível até o fim do scroll do Hero.
  const frameOpacity = useTransform(
    scrollYProgress,
    [0, 0.02, 0.18, 1],
    [0, 0, 1, 1],
  )

  // Os textos laterais DESAPARECEM rapidamente assim que o usuário
  // começa a rolar. Combinamos 3 efeitos pra dar uma animação rica
  // de "desintegração":
  //   1. Opacidade caindo até zero
  //   2. Leve subida (translateY pra cima)
  //   3. Blur aumentando, simulando perda de foco
  // Tudo acontece dentro de uma faixa curta do scroll (0 → 0.06).
  const textOpacity = useTransform(scrollYProgress, [0, 0.02, 0.06], [1, 1, 0])
  const textY = useTransform(scrollYProgress, [0, 0.06], [0, -32])
  const textBlur = useTransform(scrollYProgress, [0, 0.06], [0, 14])
  const textFilter = useTransform(textBlur, (v) => `blur(${v}px)`)
  // Além do fade, ESCONDEMOS de fato o elemento (visibility: hidden)
  // assim que a opacidade chega perto de zero. Isso garante que as
  // frases não fiquem com nenhum vestígio fantasma — somem 100%.
  const textVisibility = useTransform(textOpacity, (v) =>
    v < 0.02 ? "hidden" : "visible",
  )

  // As faixas de tecnologias começam invisíveis no topo e vão aparecendo
  // conforme o zoom out acontece, e PERMANECEM visíveis até o fim do
  // scroll do Hero (sem fade out no final).
  const marqueeOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.55, 1],
    [0, 0.4, 1, 1],
  )

  return (
    <section
      id="hero"
      ref={sectionRef}
      // Altura 200vh = 100vh de "espaço de scroll" pro zoom acontecer
      // antes do sticky desgrudar e o About entrar em cena.
      className="relative h-[200vh]"
    >
      {/* Container sticky: o conteúdo abaixo fica fixo na viewport durante o zoom */}
      <div className="sticky top-0 h-screen overflow-hidden">
        {/*
          Fundo decorativo do Hero — duas auras radiais bem suaves nos
          cantos opostos pra dar profundidade ao preto puro sem fugir
          do estilo clean. As faixas de tecnologias passam por cima.
        */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 top-1/3 h-[600px] w-[600px] rounded-full bg-foreground/[0.05] blur-3xl" />
          <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-foreground/[0.04] blur-3xl" />
        </div>

        {/* Faixas de tecnologias atrás do hero, aparecendo durante o zoom out */}
        <TechMarquee opacity={marqueeOpacity} />

        {/*
          IMAGEM CENTRAL — começa ancorada na base da viewport (bottom-0
          + origin-bottom). Conforme o scroll acontece, ela escala pra
          baixo (zoom out) e ao mesmo tempo sobe via translateY, indo
          pra cima das faixas de tecnologias.
        */}
        <motion.div
          style={{
            scale: imageScale,
            opacity: imageOpacity,
            y: imageY,
          }}
          className="absolute inset-x-0 bottom-0 z-10 flex origin-bottom justify-center will-change-transform"
        >
          <div className="relative aspect-[4/5] h-[62vh] max-h-[900px] w-auto md:h-[95vh]">
            {/*
              MOLDURA SIMPLES — uma borda única e bem presente ao redor
              da foto. Aparece somente quando o usuário começa a rolar
              (controlado por frameOpacity). Borda mais grossa e com
              boa opacidade pra ser claramente visível, mantendo o
              estilo clean — sem glow, sem ring duplo, sem backdrop.
            */}
            <motion.div
              aria-hidden
              style={{ opacity: frameOpacity }}
              className="pointer-events-none absolute inset-0 z-10 rounded-2xl border-2 border-foreground/80 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]"
            />
            <Image
              src="/felipe-portrat.png"
              alt={t.heroPortraitAlt}
              fill
              priority
              fetchPriority="high"
              quality={90}
              sizes="(min-width: 1280px) 900px, (min-width: 768px) 70vw, 90vw"
              className="object-contain object-bottom"
            />
          </div>
        </motion.div>

        {/*
          Camada de texto sobreposta — saudação à esquerda e role à direita.
          Ambas só fazem fade out (opacidade) durante o scroll. Não há
          translate horizontal: as frases simplesmente desaparecem.
        */}
        {/*
          Camada de texto — no MOBILE o conteúdo fica ancorado no topo
          (items-start + pt grande) pra não sobrepor o rosto da foto;
          no DESKTOP volta pro centro vertical clássico, com a foto
          entre a saudação (esq) e o role (dir).
        */}
        <div className="relative z-20 flex h-full w-full items-start justify-center px-6 pt-16 md:items-center md:px-12 md:pt-0">
          <div className="grid w-full max-w-[1600px] grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-12">
            {/* TEXTO ESQUERDA — saudação */}
            <motion.div
              style={{
                opacity: textOpacity,
                visibility: textVisibility,
                y: textY,
                filter: textFilter,
              }}
              className="flex flex-col items-center text-center will-change-transform md:items-end md:text-right"
            >
              <span className="text-xs font-medium uppercase tracking-[0.3em] text-foreground md:text-sm">
                {t.heroGreeting}
              </span>
              <h1 className="mt-2 text-balance text-3xl font-bold tracking-tighter md:mt-3 md:text-6xl lg:text-7xl">
                {t.heroName}
              </h1>
            </motion.div>

            {/* Espaçador central — reserva o lugar visual da foto no grid */}
            <div
              aria-hidden
              className="hidden md:block md:w-[40vw] md:max-w-[600px]"
            />

            {/* TEXTO DIREITA — role com palavra rotativa */}
            <motion.div
              style={{
                opacity: textOpacity,
                visibility: textVisibility,
                y: textY,
                filter: textFilter,
              }}
              className="flex flex-col items-center text-center will-change-transform md:items-start md:text-left"
            >
              <span className="text-xs font-medium uppercase tracking-[0.3em] text-foreground md:text-sm">
                {t.heroRolePrefix}
              </span>
              <h2 className="mt-2 text-balance text-3xl font-bold tracking-tighter md:mt-3 md:text-6xl lg:text-7xl">
                <RotatingWord words={t.heroRoles} className="text-primary" />
              </h2>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
