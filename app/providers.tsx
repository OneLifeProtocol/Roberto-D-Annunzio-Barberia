"use client"

import type { ReactNode } from "react"
import { MobileFix } from "@/components/mobile-fix"

export function Providers({ children }: { children: ReactNode }) {
  return (
    <>
      <MobileFix />
      {children}
    </>
  )
}
