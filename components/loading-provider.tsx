"use client"

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { Loader } from "./loader"

type LoadingContextValue = {
  /**
   * Mostra o loader e, opcionalmente, executa um callback no momento em
   * que a tela está completamente coberta (ideal pra disparar uma
   * navegação sem flicker entre as rotas).
   */
  triggerLoading: (onCovered?: () => void) => void
  isLoading: boolean
}

const LoadingContext = createContext<LoadingContextValue | null>(null)

export function LoadingProvider({ children }: { children: ReactNode }) {
  // Inicia em true pra que a primeira visita já abra com o loading.
  const [isLoading, setIsLoading] = useState(true)
  const callbackRef = useRef<(() => void) | null>(null)

  const triggerLoading = useCallback(
    (onCovered?: () => void) => {
      // Se já estiver carregando, ignoramos pra não atropelar o callback
      // anterior — só permite um disparo por vez.
      if (isLoading) return
      callbackRef.current = onCovered ?? null
      setIsLoading(true)
    },
    [isLoading],
  )

  const handleCovered = useCallback(() => {
    if (callbackRef.current) {
      callbackRef.current()
      callbackRef.current = null
    }
  }, [])

  const handleComplete = useCallback(() => {
    setIsLoading(false)
  }, [])

  const value = useMemo(
    () => ({ triggerLoading, isLoading }),
    [triggerLoading, isLoading],
  )

  return (
    <LoadingContext.Provider value={value}>
      {children}
      {isLoading && (
        <Loader onCovered={handleCovered} onComplete={handleComplete} />
      )}
    </LoadingContext.Provider>
  )
}

export function useLoading() {
  const ctx = useContext(LoadingContext)
  if (!ctx) {
    throw new Error("useLoading must be used within a LoadingProvider")
  }
  return ctx
}
