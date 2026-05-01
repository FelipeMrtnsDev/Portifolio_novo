import dynamic from "next/dynamic"
import { SmoothScroll } from "@/components/smooth-scroll"
import { SideNav } from "@/components/side-nav"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { ScrollRestorer } from "@/components/scroll-restorer"

// === CODE-SPLITTING ===
// Hero e About ficam no bundle inicial (são "above the fold" depois do
// loader sair). As sections seguintes são carregadas em chunks separados,
// reduzindo o JS inicial que precisa baixar/parsear/executar pra ver a
// landing já interativa. ssr: true (default) mantém o SSR/SEO intactos.
const Roadmap = dynamic(() =>
  import("@/components/roadmap").then((m) => ({ default: m.Roadmap })),
)
const Skills = dynamic(() =>
  import("@/components/skills").then((m) => ({ default: m.Skills })),
)
const Projects = dynamic(() =>
  import("@/components/projects").then((m) => ({ default: m.Projects })),
)
const Contact = dynamic(() =>
  import("@/components/contact").then((m) => ({ default: m.Contact })),
)
const Footer = dynamic(() =>
  import("@/components/footer").then((m) => ({ default: m.Footer })),
)

export default function Page() {
  return (
    <SmoothScroll>
      <ScrollRestorer />
      <SideNav />
      <main>
        <Hero />
        <About />
        <Roadmap />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  )
}
