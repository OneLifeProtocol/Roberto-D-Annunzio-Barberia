"use client"

import { useEffect } from "react"

export function MobileFix() {
  useEffect(() => {
    // Funzione per correggere l'overflow su mobile
    const fixViewport = () => {
      // Imposta la larghezza del viewport alla larghezza della finestra
      document.documentElement.style.width = `${window.innerWidth}px`

      // Forza il ricalcolo del layout
      window.requestAnimationFrame(() => {
        document.documentElement.style.width = ""
      })
    }

    // Esegui al caricamento e al ridimensionamento
    window.addEventListener("resize", fixViewport)
    fixViewport()

    // Cleanup
    return () => window.removeEventListener("resize", fixViewport)
  }, [])

  return null
}
