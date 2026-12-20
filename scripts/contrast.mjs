// How well people can tell two colours apart, after WCAG 2. The accessibility guide lists every pair that stays under
// the recommended value, so that nobody has to find them out by themselves.
import { colours } from "../src/lib/tokens.ts"

const token = Object.fromEntries(colours.flatMap((group) => group.tokens).map((entry) => [entry.name, entry]))

const parse = (hex) => {
  const [r, g, b, a = 255] = hex.match(/[0-9a-f]{2}/gi).map((part) => parseInt(part, 16))
  return { r, g, b, a: a / 255 }
}
const over = (top, under) =>
  Object.fromEntries(["r", "g", "b"].map((part) => [part, top[part] * top.a + under[part] * (1 - top.a)]))
const light = ({ r, g, b }) => {
  const [x, y, z] = [r, g, b].map((part) => {
    const value = part / 255
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * x + 0.7152 * y + 0.0722 * z
}

/** The contrast of a token on a stack of tokens, the lowest one last. */
function ratio(mode, name, ...surfaces) {
  const paint = (under, entry) => over(parse(token[entry][mode].value), under)
  const ground = surfaces.reduceRight(paint, { r: 255, g: 255, b: 255 })
  const [high, low] = [light(paint(ground, name)), light(ground)].sort((a, b) => b - a)
  return (high + 0.05) / (low + 0.05)
}

// What it is, the colour, what lies under it, and the value WCAG asks for: 4.5 for text, 3 for signs and edges.
const pairs = [
  ["Text", 4.5, "foreground", "background"],
  ["Secondary text", 4.5, "strong-foreground", "background"],
  ["Descriptions", 4.5, "muted-foreground", "background"],
  ["Descriptions on grey", 4.5, "muted-foreground", "muted"],
  ["Descriptions in the open row", 4.5, "muted-foreground", "row-current", "background"],
  ["Descriptions in a chosen row", 4.5, "muted-foreground", "interactive-soft"],
  ["Placeholders and hints", 4.5, "subtle-foreground", "background"],
  ["Titles in a sidebar", 4.5, "subtle-foreground", "sidebar"],
  ["Links", 4.5, "interactive-foreground", "background"],
  ["Links in a chosen row", 4.5, "interactive-foreground", "interactive-soft"],
  ["Error text", 4.5, "destructive", "background"],
  ["White on red", 4.5, "destructive-foreground", "destructive"],
  ["Text on green", 4.5, "success-foreground", "success", "background"],
  ["Text on yellow", 4.5, "warning-foreground", "warning", "background"],
  ["White on the main button", 4.5, "primary-foreground", "primary"],
  ["White on today", 4.5, "now-foreground", "now"],
  ["Quiet text on a dark bar", 4.5, "contrast-subtle-foreground", "contrast"],
  ["Edges of fields", 3, "input", "background"],
  ["A switch that is off", 3, "switch-off", "background"],
  ["The line around what has the focus", 3, "ring", "background"],
  ["A ticked box", 3, "interactive-solid", "background"],
  ["The warning sign", 3, "warning-icon", "background"],
  ["Orange in a chart", 3, "chart-2", "background"],
  ["Teal in a chart", 3, "chart-3", "background"],
  ["Violet in a chart", 3, "chart-4", "background"],
  ["Pink in a chart", 3, "chart-5", "background"],
]

const show = (value) => `${(Math.floor(value * 10) / 10).toFixed(1)} : 1`

/** Every pair below the recommended value in at least one theme: [what, token, light, dark, recommended]. */
export const belowRecommended = () =>
  pairs
    .map(([what, least, name, ...surfaces]) => ({
      what,
      least,
      name,
      values: ["light", "dark"].map((mode) => ratio(mode, name, ...surfaces)),
    }))
    .filter(({ least, values }) => values.some((value) => value < least))
    .map(({ what, least, name, values }) => [what, name, ...values.map(show), show(least)])
