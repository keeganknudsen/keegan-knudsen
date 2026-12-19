export type Rect = { l: number; t: number; r: number; b: number }

export const PAD = 16 // clearance kept around text
const LANE = 28 // room a whole figure (poles included) needs to pass beside an obstacle

// Whether a figure can ski past the obstacle on the left and on the right.
export const lanesAround = (o: Rect, w: number) => [
  o.l - PAD >= LANE,
  w - o.r - PAD >= LANE,
]

type Spawn = {
  w: number
  h: number
  obstacles: Rect[]
  rand: () => number
  // Initial placement: figure `slot` of `count` gets its own horizontal band of the hero, so the figures start
  // spread over the full height. Omit to enter from just above the top edge.
  band?: { slot: number; count: number }
}

// Text with no lane beside it is skied behind (see `ghost` in ski-slope.tsx), so only obstacles that can be
// routed around keep figures out. Treating every block as solid emptied the whole text column on phones,
// which is nearly the entire hero there.
export function spawnPoint({ w, h, obstacles, rand, band }: Spawn) {
  const solid = obstacles.filter((o) => lanesAround(o, w).some(Boolean))
  const blocked = (x: number, y: number) =>
    solid.some(
      (o) => x > o.l - PAD && x < o.r + PAD && y > o.t - PAD && y < o.b + PAD
    )
  let x = 0
  let y = 0
  for (let i = 0; i < 10; i++) {
    x = rand() * w
    y = band ? ((band.slot + rand()) / band.count) * h : -20
    if (!blocked(x, y)) break
  }
  return { x, y }
}
