"use client"

import { Github, Instagram, Linkedin } from "lucide-react"
import { useLanguage } from "./language-provider"

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/felipe-martins-3250462a1/",
    Icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/FelipeMrtnsDev",
    Icon: Github,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/felipesza._/",
    Icon: Instagram,
  },
] as const

// Computado uma vez no module scope — não muda durante a sessão.
const currentYear = new Date().getFullYear()

export function Footer() {
  const { t } = useLanguage()
  const year = currentYear

  return (
    <footer
      aria-label="Footer"
      className="relative border-t border-border/60 bg-background px-6 py-10 md:px-10"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 md:flex-row md:items-center">
        <div className="flex flex-col items-center gap-1 text-center md:items-start md:text-left">
          <span className="text-sm font-semibold tracking-tight text-foreground">
            Felipe Martins
          </span>
          <span className="text-xs text-foreground">
            {t.footerTagline}
          </span>
        </div>

        <ul className="flex items-center gap-2">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-all duration-300 hover:border-foreground/60"
              >
                <Icon className="h-4 w-4" aria-hidden />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-center gap-1 text-center md:items-end md:text-right">
          <span className="text-xs text-foreground">
            © {year} Felipe Martins. {t.footerRights}
          </span>
          <span className="text-xs text-foreground">
            {t.footerBuiltWith}
          </span>
        </div>
      </div>
    </footer>
  )
}
