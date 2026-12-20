import * as React from "react"

import { colours } from "@/lib/tokens"
import { cn } from "@/lib/utils"

/* Point at anything in a demo to read its size, spacing, type and colours from the browser itself. */

let canvas: CanvasRenderingContext2D | undefined

/** Any CSS colour as #rrggbb or #rrggbbaa. */
function hex(colour: string) {
  if (!canvas) {
    canvas = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!
    canvas.canvas.width = canvas.canvas.height = 1
  }
  canvas.clearRect(0, 0, 1, 1)
  canvas.fillStyle = colour
  canvas.fillRect(0, 0, 1, 1)
  const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data
  if (!a) return null
  const text = (n: number) => n.toString(16).padStart(2, "0")
  return `#${text(r)}${text(g)}${text(b)}${a < 255 ? text(a) : ""}`
}

const all = colours.flatMap((group) => group.tokens)

/** The token behind a colour. Several tokens can share a value, so the classes decide when they can. */
function nameOf(value: string, element: Element, prefix: string) {
  const theme = document.documentElement.classList.contains("dark") ? "dark" : "light"
  const same = all.filter((token) => token[theme].value === value).map((token) => token.name)
  const classes = element.getAttribute("class") ?? ""
  return same.find((name) => new RegExp(`(?:^|[\\s:])${prefix}-${name}(?![\\w-])`).test(classes)) ?? same[0]
}

const sides = (style: CSSStyleDeclaration, property: string) => {
  const [t, r, b, l] = ["Top", "Right", "Bottom", "Left"].map(
    (side) => Math.round(parseFloat(style[`${property}${side}` as keyof CSSStyleDeclaration] as string) * 10) / 10
  )
  if (!t && !r && !b && !l) return null
  if (t === b && r === l) return t === r ? `${t}` : `${t} ${r}`
  return `${t} ${r} ${b} ${l}`
}
const px = (value: string) => `${Math.round(parseFloat(value) * 10) / 10}`

function measure(element: Element) {
  const style = getComputedStyle(element)
  const box = element.getBoundingClientRect()
  const rows: [string, string, string?][] = [["Size", `${px(String(box.width))} × ${px(String(box.height))}`]]
  const padding = sides(style, "padding")
  if (padding) rows.push(["Padding", padding])
  if (/flex|grid/.test(style.display) && style.rowGap !== "normal") {
    const [row, column] = [px(style.rowGap), px(style.columnGap)]
    if (row !== "0" || column !== "0") rows.push(["Gap", row === column ? row : `${row} ${column}`])
  }
  const radius = px(style.borderTopLeftRadius)
  if (radius !== "0") rows.push(["Corner", Number(radius) > 999 ? "full" : radius])
  if ([...element.childNodes].some((node) => node.nodeType === 3 && node.textContent!.trim())) {
    rows.push(["Text", `${px(style.fontSize)} / ${px(style.lineHeight)}, ${style.fontWeight}`])
    const value = hex(style.color)
    if (value) rows.push(["Colour", nameOf(value, element, "text") ?? value, value])
  }
  const fill = hex(style.backgroundColor)
  if (fill) rows.push(["Fill", nameOf(fill, element, "bg") ?? fill, fill])
  const border = sides(style, "border") ?? null
  const width = ["Top", "Right", "Bottom", "Left"].map((side) =>
    parseFloat(style[`border${side}Width` as keyof CSSStyleDeclaration] as string)
  )
  if (border !== undefined && width.some(Boolean)) {
    const edge = hex(
      style[
        `border${["Top", "Right", "Bottom", "Left"][width.findIndex(Boolean)]}Color` as keyof CSSStyleDeclaration
      ] as string
    )
    if (edge)
      rows.push([
        "Border",
        `${width.every((w) => w === width[0]) ? width[0] : width.join(" ")} ${nameOf(edge, element, "border") ?? edge}`,
        edge,
      ])
  }
  return { box, style, rows, slot: element.getAttribute("data-slot") ?? element.tagName.toLowerCase() }
}

const stretch = "grid min-w-0 grid-cols-[minmax(0,1fr)]"

/** Covers the children while `on`, so pointing at a button measures it instead of pressing it. */
export function Inspect({
  on,
  fill = false,
  children,
}: {
  on: boolean
  /** The children get the height of the place they are in. */
  fill?: boolean
  children: React.ReactNode
}) {
  const [found, setFound] = React.useState<ReturnType<typeof measure> | null>(null)
  const content = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (!on) return
    const clear = () => setFound(null)
    window.addEventListener("scroll", clear, true)
    return () => {
      clear()
      window.removeEventListener("scroll", clear, true)
    }
  }, [on])

  const look = (event: React.PointerEvent) => {
    const hit = document
      .elementsFromPoint(event.clientX, event.clientY)
      .find((element) => content.current!.contains(element) && element !== content.current)
    // Paths inside an icon say nothing; the icon itself does.
    setFound(hit ? measure(hit.closest("svg") ?? hit) : null)
  }
  const box = found?.box
  const pad = (side: string) => parseFloat(found!.style[`padding${side}` as keyof CSSStyleDeclaration] as string)
  const below = box && box.bottom + 190 < window.innerHeight
  // The wrappers are always there, so switching does not restart the demo and lose what was typed.
  return (
    <div className={cn("relative", fill && stretch)}>
      <div ref={content} className={fill ? stretch : undefined}>
        {children}
      </div>
      {on && (
        <div
          className="absolute inset-0 z-50 cursor-crosshair"
          onPointerMove={look}
          onPointerDown={look}
          onPointerLeave={() => setFound(null)}
        />
      )}
      {on && found && box && (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-50">
          <div
            className="absolute border-emerald-500/25 bg-blue-500/10 bg-clip-padding outline outline-blue-500"
            style={{
              left: box.left,
              top: box.top,
              width: box.width,
              height: box.height,
              borderStyle: "solid",
              borderWidth: `${pad("Top")}px ${pad("Right")}px ${pad("Bottom")}px ${pad("Left")}px`,
            }}
          />
          <div
            className="absolute w-60 rounded-2xl border border-popover-border bg-popover p-3 text-2xs shadow-floating"
            style={{
              left: Math.max(8, Math.min(box.left, window.innerWidth - 248)),
              ...(below ? { top: box.bottom + 8 } : { bottom: Math.max(8, window.innerHeight - box.top + 8) }),
            }}
          >
            <div className="mb-1.5 truncate font-mono font-medium text-foreground">{found.slot}</div>
            <dl className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-y-0.5">
              {found.rows.map(([label, value, colour]) => (
                <React.Fragment key={label}>
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="flex min-w-0 items-center gap-1.5 text-foreground">
                    {colour && (
                      <span
                        className="size-2.5 shrink-0 rounded-full ring-1 ring-foreground/15"
                        style={{ background: colour }}
                      />
                    )}
                    <span className="truncate">{value}</span>
                  </dd>
                </React.Fragment>
              ))}
            </dl>
          </div>
        </div>
      )}
    </div>
  )
}
