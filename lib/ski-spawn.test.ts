import { describe, expect, it } from "vitest"

import { spawnPoint, type Rect } from "./ski-spawn"

// Deterministic PRNG so the test doesn't flake.
const seeded = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296
  return seed / 4294967296
}

// A 390px phone hero: text columns span nearly the full width, so there is no lane beside any of them.
const w = 390
const h = 760
const phoneText: Rect[] = [
  { l: 16, t: 200, r: 374, b: 260 }, // h1
  { l: 16, t: 280, r: 374, b: 380 }, // tagline
  { l: 16, t: 400, r: 170, b: 444 }, // button
  { l: 16, t: 460, r: 140, b: 500 }, // social icons
]

describe("spawnPoint on a phone-sized hero", () => {
  it("spreads the initial figures over both halves, including behind the text", () => {
    const rand = seeded(1)
    const count = 3
    const ys = Array.from(
      { length: count },
      (_, slot) =>
        spawnPoint({ w, h, obstacles: phoneText, rand, band: { slot, count } })
          .y
    )
    expect(ys.some((y) => y < h / 2)).toBe(true)
    expect(ys.some((y) => y >= h / 2)).toBe(true)
  })

  it("does not keep points out of text it has no lane around", () => {
    const rand = seeded(2)
    const inText = Array.from({ length: 300 }, () =>
      spawnPoint({
        w,
        h,
        obstacles: phoneText,
        rand,
        band: { slot: 1, count: 3 },
      })
    ).filter((p) => p.y > 280 && p.y < 380)
    expect(inText.length).toBeGreaterThan(0)
  })

  it("still keeps points out of text with a lane beside it", () => {
    const rand = seeded(3)
    const narrow: Rect[] = [{ l: 150, t: 300, r: 250, b: 400 }]
    for (let i = 0; i < 300; i++) {
      const p = spawnPoint({
        w,
        h,
        obstacles: narrow,
        rand,
        band: { slot: 1, count: 3 },
      })
      const inside = p.x > 134 && p.x < 266 && p.y > 284 && p.y < 416
      // 10 tries each; the odds of ten straight misses are negligible.
      expect(inside).toBe(false)
    }
  })

  it("enters new figures from just above the top edge", () => {
    expect(spawnPoint({ w, h, obstacles: phoneText, rand: seeded(4) }).y).toBe(
      -20
    )
  })
})
