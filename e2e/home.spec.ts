import { existsSync } from "node:fs"
import { expect, test, type Page } from "@playwright/test"

async function collectErrors(page: Page) {
  // Vercel Analytics' script only exists on Vercel; locally it 404s.
  await page.route("**/_vercel/insights/**", (route) =>
    route.fulfill({ body: "" })
  )
  const errors: string[] = []
  page.on("pageerror", (e) => errors.push(e.message))
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") errors.push(m.text())
  })
  return errors
}

test("home renders every section with no console errors or hydration warnings", async ({
  page,
}) => {
  const errors = await collectErrors(page)
  await page.goto("/")
  await expect(
    page.getByRole("heading", { level: 1, name: "Keegan Knudsen" })
  ).toBeVisible()
  for (const name of ["About", "Experience", "Projects", "Contact"])
    await expect(page.getByRole("heading", { level: 2, name })).toBeVisible()
  await expect(page.locator("canvas")).toBeAttached()
  expect(errors).toEqual([])
})

test("/ is prerendered as static HTML", () => {
  expect(existsSync(".next/server/app/index.html")).toBe(true)
})

test("nav anchors land below the sticky nav", async ({ page }) => {
  await page.goto("/")
  const nav = page.getByRole("banner")
  for (const name of ["About", "Experience", "Projects", "Contact"]) {
    await nav.getByRole("link", { name, exact: true }).click()
    await expect(page).toHaveURL(new RegExp(`#${name.toLowerCase()}$`))
    const heading = page.getByRole("heading", { level: 2, name })
    await expect(async () => {
      const navBox = await nav.boundingBox()
      const box = await heading.boundingBox()
      expect(box!.y).toBeGreaterThanOrEqual(navBox!.y + navBox!.height)
    }).toPass()
  }
})

test("See my work goes to Experience", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("link", { name: "See my work" }).click()
  await expect(page).toHaveURL(/#experience$/)
})

test("no sideways scroll at 360px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  await page.goto("/")
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  )
  expect(overflow).toBeLessThanOrEqual(0)
})

test("theme toggle and the d key both switch themes", async ({ page }) => {
  await page.goto("/")
  const html = page.locator("html")
  const isDark = async () =>
    (await html.getAttribute("class"))?.includes("dark") ?? false
  const start = await isDark()
  await page.getByRole("button", { name: "Toggle dark mode" }).click()
  await expect.poll(isDark).toBe(!start)
  await page.locator("body").press("d")
  await expect.poll(isDark).toBe(start)
})

test("ski canvas is decorative and never takes clicks", async ({ page }) => {
  await page.goto("/")
  const canvas = page.locator("canvas")
  await expect(canvas).toHaveAttribute("aria-hidden", "true")
  await expect(canvas).toHaveCSS("pointer-events", "none")
})

for (const reduce of [true, false]) {
  test(`ski canvas ${reduce ? "holds still" : "animates"} with reduced motion ${reduce ? "on" : "off"}`, async ({
    page,
  }) => {
    await page.emulateMedia({
      reducedMotion: reduce ? "reduce" : "no-preference",
    })
    await page.goto("/")
    const canvas = page.locator("canvas")
    await expect(canvas).toBeAttached()
    await page.waitForTimeout(300)
    const before = await canvas.evaluate((c: HTMLCanvasElement) =>
      c.toDataURL()
    )
    await page.waitForTimeout(500)
    const after = await canvas.evaluate((c: HTMLCanvasElement) => c.toDataURL())
    expect(before === after).toBe(reduce)
  })
}

for (const path of ["/icon", "/opengraph-image"]) {
  test(`${path} serves a PNG`, async ({ request }) => {
    const res = await request.get(path)
    expect(res.status()).toBe(200)
    expect(res.headers()["content-type"]).toContain("image/png")
  })
}
