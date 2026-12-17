"use client"

// eslint-disable-next-line no-restricted-syntax -- the canvas animation loop and its observers are browser subscriptions with no render-time equivalent
import { useEffect, useRef } from "react"

type Point = { x: number; y: number; t: number }
type Figure = {
  x: number
  y: number
  vx: number
  vy: number
  speed: number
  phase: number
  lean: number
  ghost: boolean // passing behind text that has no lane beside it
  vis: number // eased opacity for ghost fades
  tilt: number // snowboard angle from horizontal, eased
  armTilt: number
  board: boolean
  blue: boolean
  trail: Point[]
}
type Rect = { l: number; t: number; r: number; b: number }

const COUNT = 6
const COUNT_NARROW = 3 // below 640px the text fills most of the width, so fewer figures
const LANE = 28 // room a whole figure (poles included) needs to pass beside an obstacle
const FADE_TOP = 48
const FADE_BOTTOM = 96
const TRAIL_MS = 3000
const CURSOR_R = 110
const PAD = 16
const LOOKAHEAD = 160
const MAX_VX = 140

// Decorative skiers behind the intro. The canvas's parent <section> supplies size, pointer, and obstacles.
export function SkiSlope() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const section = canvas.parentElement!
    const ctx = canvas.getContext("2d")!
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
    const colors = { blue: "", grey: "", track: "" }
    let w = 0
    let h = 0
    let obstacles: Rect[] = []
    let cursor: { x: number; y: number } | null = null
    let figures: Figure[] = []
    let now = 0
    let raf = 0
    let last = 0
    let visible = true

    const readColors = () => {
      const s = getComputedStyle(document.documentElement)
      colors.blue = s.getPropertyValue("--primary").trim()
      colors.grey = s.getPropertyValue("--muted-foreground").trim()
      colors.track = s.getPropertyValue("--input").trim()
    }

    const blocked = (x: number, y: number) =>
      obstacles.some(
        (o) => x > o.l - PAD && x < o.r + PAD && y > o.t - PAD && y < o.b + PAD
      )

    const place = (f: Figure, anywhere: boolean) => {
      for (let i = 0; i < 10; i++) {
        f.x = Math.random() * w
        f.y = anywhere ? Math.random() * h : -20
        if (!blocked(f.x, f.y)) break
      }
      f.vx = 0
      f.trail = []
    }

    const reset = () => {
      // shortcut: the count is picked on first layout; resizing across 640px keeps it until reload.
      figures = Array.from(
        { length: w < 640 ? COUNT_NARROW : COUNT },
        (_, i) => {
          const f: Figure = {
            x: 0,
            y: 0,
            vx: 0,
            vy: 0,
            speed: 40 + Math.random() * 30,
            phase: Math.random() * 6,
            lean: 0,
            ghost: false,
            vis: 1,
            tilt: 0,
            armTilt: 0,
            board: i % 2 === 1,
            blue: i === 0 || i === 3, // accent used sparingly: one skier and one snowboarder
            trail: [],
          }
          place(f, true)
          return f
        }
      )
    }

    // Ease a line angle toward a target the short way round; lines repeat every π.
    const ease = (from: number, to: number, k: number) => {
      const d = to - from
      return from + (d - Math.PI * Math.round(d / Math.PI)) * k
    }

    const step = (dt: number) => {
      now += dt * 1000
      for (const f of figures) {
        f.phase += dt * 1.6
        let ax = Math.sin(f.phase) * 70
        let slow = 1
        if (cursor) {
          const dx = f.x - cursor.x
          const dy = f.y - cursor.y
          const d = Math.hypot(dx, dy)
          if (d < CURSOR_R) {
            // Dead ahead gives no sideways push, so pick the side it's already carving toward; brake while close.
            const side = Math.abs(dx) > 2 ? Math.sign(dx) : Math.sign(f.vx) || 1
            ax += side * (1 - d / CURSOR_R) * 2400
            if (dy < 0) slow = Math.min(slow, 0.25 + (0.75 * d) / CURSOR_R)
          }
        }
        const zones = obstacles.filter(
          (o) =>
            f.x > o.l - PAD * 2 &&
            f.x < o.r + PAD * 2 &&
            f.y > o.t - LOOKAHEAD &&
            f.y < o.b + PAD
        )
        const lanes = (o: Rect) => [o.l - PAD >= LANE, w - o.r - PAD >= LANE]
        // Text with no lane beside it (narrow screens): fade out above it and back in below, as if skiing behind it.
        f.ghost = zones.some((o) => !lanes(o).some(Boolean))
        f.vis += ((f.ghost ? 0 : 1) - f.vis) * Math.min(1, dt * 6)
        if (!f.ghost)
          for (const o of zones) {
            // Steer toward the nearer side that has room to pass; harder the closer it gets.
            const [left, right] = lanes(o)
            const dir =
              left && right ? (f.x < (o.l + o.r) / 2 ? -1 : 1) : left ? -1 : 1
            const near = 1 - Math.max(0, o.t - PAD - f.y) / LOOKAHEAD
            ax += dir * 500 * near
            // Brake only while still above the text, so a figure that has cleared it sideways skis on at speed.
            if (f.y > o.t - PAD * 2 && f.x > o.l - PAD && f.x < o.r + PAD)
              slow = 0.2
          }
        f.vx = Math.max(
          -MAX_VX,
          Math.min(MAX_VX, f.vx + (ax - f.vx * 1.5) * dt)
        )
        // Lean follows the steering force, eased so it doesn't flicker.
        f.lean +=
          (Math.max(-1, Math.min(1, ax / 400)) - f.lean) * Math.min(1, dt * 6)
        f.vy = f.speed * slow
        if (f.board) {
          // Board points mostly downhill, about 30° off the line of travel (straight across reads as a hockey stop).
          // Blue and grey riders stand opposite ways (goofy vs. regular) for variety.
          // Tilt is capped (a board aimed at the viewer collapses onto the legs), and the cap flips sides when the
          // board passes vertical, so board and arms ease toward their targets instead of snapping.
          const raw = Math.atan(
            Math.tan(Math.atan2(f.vy, f.vx) + (f.blue ? 0.55 : -0.55))
          )
          const k = Math.min(1, dt * 8)
          f.tilt = ease(f.tilt, Math.max(-0.9, Math.min(0.9, raw)), k)
          f.armTilt = ease(f.armTilt, Math.max(-0.6, Math.min(0.6, raw)), k)
        }
        f.x += f.vx * dt
        f.y += f.vy * dt
        if (f.x < 4 || f.x > w - 4) {
          f.x = Math.max(4, Math.min(w - 4, f.x))
          f.vx = -f.vx * 0.5
        }
        const tail = f.trail[f.trail.length - 1]
        if (!f.ghost && (!tail || Math.hypot(f.x - tail.x, f.y - tail.y) > 3))
          f.trail.push({ x: f.x, y: f.y, t: now })
        while (f.trail[0] && now - f.trail[0].t > TRAIL_MS) f.trail.shift()
        if (f.y > h + 20) place(f, false)
      }
    }

    // Figures and tracks fade in under the nav and out before the section ends, instead of cutting off at its edges.
    const fade = (y: number) =>
      Math.max(0, Math.min(1, y / FADE_TOP, (h - y) / FADE_BOTTOM))

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.lineCap = "round"
      for (const f of figures) {
        // Tracks: one line for a board, two for skis, fading with age.
        ctx.strokeStyle = colors.track
        ctx.lineWidth = 1
        ctx.lineCap = "butt" // round caps overlap at each segment joint and read as dashes
        for (let i = 1; i < f.trail.length; i++) {
          const a = f.trail[i - 1]
          const b = f.trail[i]
          if (!a || !b) continue
          ctx.globalAlpha = (1 - (now - b.t) / TRAIL_MS) * fade(b.y)
          ctx.beginPath()
          for (const off of f.board ? [0] : [-2, 2]) {
            ctx.moveTo(a.x + off, a.y)
            ctx.lineTo(b.x + off, b.y)
          }
          ctx.stroke()
        }
        ctx.globalAlpha = fade(f.y) * f.vis
        ctx.lineCap = "round"

        // Upright stick figure skiing toward the viewer: feet at (f.x, f.y), head up, body tilting into the turn.
        const color = f.blue ? colors.blue : colors.grey
        const l = f.lean
        const heading = Math.atan2(f.vy, f.vx)
        const cos = Math.cos(heading)
        const sin = Math.sin(heading)
        const line = (width: number, ...pts: number[]) => {
          ctx.lineWidth = width
          ctx.beginPath()
          // The first lineTo on an empty path acts as moveTo.
          for (let i = 0; i + 1 < pts.length; i += 2)
            ctx.lineTo(f.x + (pts[i] ?? 0), f.y + (pts[i + 1] ?? 0))
          ctx.stroke()
        }
        ctx.strokeStyle = color
        ctx.fillStyle = color
        const hx = l * 1.5 // hips
        const sx = l * 3.5 // shoulders
        line(2, hx, -5, sx, -10) // body
        if (f.board) {
          const bx = Math.cos(f.tilt)
          const by = Math.sin(f.tilt)
          const ax = Math.cos(f.armTilt)
          const ay = Math.sin(f.armTilt)
          line(3, -bx * 6, -by * 6, bx * 6, by * 6) // board
          line(1.5, -bx * 3, -by * 3, hx, -5, bx * 3, by * 3) // legs, feet on the board
          line(1.5, sx - ax * 6, -9.5 - ay * 6, sx + ax * 6, -9.5 + ay * 6) // arms following the board, for balance
        } else {
          line(1.5, -1.5, 0, hx, -5, 1.5, 0) // legs
          for (const foot of [-1.5, 1.5])
            line(1.5, foot - cos, -sin, foot + cos * 6, sin * 6) // skis
          // Arms down to the hands, then thinner poles from each hand to the snow.
          // The pole on the inside of the turn reaches further out, as if planting.
          for (const side of [-1, 1]) {
            const hand = [sx + side * 5, -6] as const
            const reach = Math.sign(l) === side ? Math.abs(l) * 3 : 0
            line(1.5, sx + side * 1, -9.5, hand[0], hand[1]) // arm
            line(
              0.75,
              hand[0] - side * 0.5,
              hand[1] - 1.5,
              side * (8 + reach),
              0
            ) // pole, grip just above the hand
          }
        }
        ctx.beginPath()
        ctx.arc(f.x + l * 4, f.y - 13, 2.2, 0, Math.PI * 2)
        ctx.fill()
        ctx.globalAlpha = 1
      }
    }

    const still = () => {
      // Reduced motion: simulate a few seconds without a cursor, then draw that one frame.
      reset()
      for (let i = 0; i < 240; i++) step(1 / 60)
      draw()
    }

    const resize = () => {
      const box = section.getBoundingClientRect()
      const dpr = Math.min(devicePixelRatio, 2)
      const first = w === 0
      w = box.width
      h = box.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const range = document.createRange()
      obstacles = [...section.querySelectorAll("h1, p, a")].map((el) => {
        // Tight text box for headings and paragraphs; the full box (with padding) for links.
        range.selectNodeContents(el)
        const r =
          el.tagName === "A"
            ? el.getBoundingClientRect()
            : range.getBoundingClientRect()
        return {
          l: r.left - box.left,
          t: r.top - box.top,
          r: r.right - box.left,
          b: r.bottom - box.top,
        }
      })
      if (reduce) still()
      else {
        if (first) reset()
        draw()
      }
    }

    const frame = (t: number) => {
      step(Math.min(t - last, 50) / 1000)
      last = t
      draw()
      raf = requestAnimationFrame(frame)
    }
    const start = () => {
      if (raf || reduce || !visible || document.hidden) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      const box = section.getBoundingClientRect()
      cursor = { x: e.clientX - box.left, y: e.clientY - box.top }
    }
    const onLeave = () => (cursor = null)
    const onVisibility = () => (document.hidden ? stop() : start())

    readColors()
    const ro = new ResizeObserver(resize)
    ro.observe(section)
    section.querySelectorAll("h1, p, a").forEach((el) => ro.observe(el))
    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting)
      if (visible) start()
      else stop()
    })
    io.observe(section)
    const mo = new MutationObserver(() => {
      readColors()
      draw()
    })
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })
    section.addEventListener("pointermove", onMove)
    section.addEventListener("pointerleave", onLeave)
    document.addEventListener("visibilitychange", onVisibility)

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
      section.removeEventListener("pointermove", onMove)
      section.removeEventListener("pointerleave", onLeave)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 size-full"
    />
  )
}
