import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Montserrat } from "next/font/google"
import { Providers } from "./providers"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-playfair",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-montserrat",
})

export const metadata: Metadata = {
  title: "Roberto D'Annunzio Barberia | Barbiere a Bologna",
  description: "Il tuo barbiere di fiducia a Bologna. Servizi professionali per capelli e barba con stile unico.",
  viewport: "width=device-width, initial-scale=1.0, maximum-scale=1.0",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="it" className="overflow-x-hidden">
      <body className={`${playfair.variable} ${montserrat.variable} overflow-x-hidden w-full`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
