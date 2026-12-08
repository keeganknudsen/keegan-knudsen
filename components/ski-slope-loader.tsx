"use client"

import dynamic from "next/dynamic"

// ssr: false must live in a client component; the canvas code loads in its own chunk after first paint.
export const SkiSlopeLoader = dynamic(
  () => import("./ski-slope").then((m) => m.SkiSlope),
  { ssr: false }
)
