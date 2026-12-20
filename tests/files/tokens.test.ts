import { readdirSync } from "node:fs"
import { expect, test } from "vitest"

import {
  animations,
  chartColors,
  chartOrder,
  colours,
  distances,
  durations,
  easings,
  spacings,
} from "../../src/lib/tokens.ts"
import { json, read } from "../support/files.ts"

const css = read("src/styles/tokens.css")
/** The variables of the first block that starts with this selector. */
const block = (start: string) => {
  const from = css.indexOf(start)
  return [...css.slice(from, css.indexOf("\n}", from)).matchAll(/^\s+(--[\w-]+):/gm)].map(([, name]) => name)
}

test("both themes define the same colours", () => {
  expect(block(".dark {").sort()).toEqual(block(":root,\n.light {").sort())
})

test("every hue has the same roles in both themes", () => {
  const roles = [...css.matchAll(/\.hue-\w+[^{,]*\{([^}]*)\}/g)].map(([, body]) =>
    [...body.matchAll(/(--hue-[\w-]+):/g)].map(([, name]) => name).join(" ")
  )
  expect(roles.length).toBe(36)
  expect(new Set(roles).size).toBe(1)
})

test("dark is for screens: on paper everything is light", () => {
  const onScreens = [...css.matchAll(/^@media not print \{\n[\s\S]*?^\}/gm)].join("")
  expect(onScreens).toContain("  .dark {")
  expect(css.split(".dark {").length).toBe(onScreens.split(".dark {").length)
  expect(css.split(".dark .hue-").length).toBe(onScreens.split(".dark .hue-").length)
})

// The blue of what is chosen is the only blue on a page. A grey with a little blue in it would look like a pale version.
test("greys are grey", () => {
  const grey = ["Surfaces", "Rows", "Text", "Lines", "Sidebar", "Contrast"]
  const tinted = colours
    .filter(({ group }) => grey.includes(group))
    .flatMap(({ tokens }) => tokens)
    .filter(({ name }) => !/(?:^|-)ring$/.test(name))
    .filter(({ light, dark }) => [light, dark].some(({ value }) => !/^#(\w\w)\1\1(?:\w\w)?$/.test(value)))
  expect(tinted.map(({ name }) => name)).toEqual([])
})

test("a chart takes its colours in one order, and its legend has the same", () => {
  const charts = colours.find(({ group }) => group === "Charts")!.tokens
  for (const [index, hue] of chartOrder.entries()) {
    const { light, dark } = charts.find(({ name }) => name === `chart-${index + 1}`)!
    // First the light theme, then the dark one.
    const solid = [...css.matchAll(new RegExp(`--solid-${hue}: var\\(--color-([\\w-]+)\\)`, "g"))].map(
      ([, step]) => step
    )
    expect(solid).toEqual([light.source, dark.source])
    expect(css).toMatch(new RegExp(`\\.hue-${hue} \\{\\s*--hue-solid: var\\(--solid-${hue}\\)`))
    expect(chartColors[hue]).toBe(`var(--solid-${hue})`)
  }
})

test("a colour name leads to a variable that exists", () => {
  const all = ["tokens", "theme", "base", "effects", "page"].map((file) => read(`src/styles/${file}.css`)).join("\n")
  const defined = new Set([...all.matchAll(/(--[\w-]+):/g)].map(([, name]) => name))
  const used = [...read("src/styles/theme.css").matchAll(/--color-[\w-]+: var\((--[\w-]+)\)/g)].map(([, name]) => name)
  expect(used.length).toBeGreaterThan(100)
  expect(used.filter((name) => !defined.has(name))).toEqual([])
})

test("every space, time, curve and animation is used by something", () => {
  const inside = (folder: string) =>
    (readdirSync(folder, { recursive: true }) as string[])
      .filter((file) => /\.(tsx|css)$/.test(file) && !/^(tokens|theme)\.css$/.test(file))
      .map((file) => `${folder}/${file}`)
  // The last one, because the animations are written there, and they take times and distances themselves.
  const files = [...inside("src/components"), ...inside("src/styles"), "src/lib/motion.ts", "tokens/source.mjs"]
  const text = files.map(read).join("\n")
  const names = [
    ...spacings.map(([name]) => `-${name}`),
    ...distances.map(([name]) => `--distance-${name}`),
    ...durations.map(([name]) => `duration-${name}`),
    ...easings.map(([name]) => `ease-${name}`),
    ...animations.map(([name]) => `animate-${name}`),
  ]
  expect(names.filter((name) => !new RegExp(`${name}(?![\\w-])`).test(text))).toEqual([])
})

test("both files for Figma hold the same names", () => {
  const names = (node: object, path = ""): string[] =>
    "$value" in node
      ? [path]
      : Object.entries(node).flatMap(([key, value]) =>
          value && typeof value === "object" ? names(value, `${path}/${key}`) : []
        )
  const light = names(json("tokens/figma/light.tokens.json"))
  expect(light.length).toBeGreaterThan(100)
  expect(names(json("tokens/figma/dark.tokens.json"))).toEqual(light)
})
