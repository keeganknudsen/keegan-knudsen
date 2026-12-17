import { readFileSync } from "node:fs"
import { expect, test } from "vitest"

import { TAHOE_BLUE } from "@/lib/brand"

test("TAHOE_BLUE matches the light --primary and --ring in globals.css", () => {
  const css = readFileSync("app/globals.css", "utf8")
  const root = css.slice(css.indexOf(":root {"), css.indexOf(".dark {"))
  expect(root).toContain(`--primary: ${TAHOE_BLUE};`)
  expect(root).toContain(`--ring: ${TAHOE_BLUE};`)
})
