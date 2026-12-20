import * as React from "react"
import { ArrowRight01Icon, PencilEdit02Icon, PlayIcon, Wrench01Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Spinner } from "@/components/ui/spinner"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Hills } from "@/components/samples/hills"
import { dialogMotion, enterMotion, popMotion, popupMotion, sheetMotion, tooltipMotion } from "@/lib/motion"
import { animations, distances } from "@/lib/tokens"
import { cn } from "@/lib/utils"

const ramps: [name: string, note: string, steps: [string, string][]][] = [
  [
    "neutral",
    "Pages, lines, text and buttons. Nine tenths of every screen.",
    [
      ["50", "bg-neutral-50"],
      ["100", "bg-neutral-100"],
      ["200", "bg-neutral-200"],
      ["300", "bg-neutral-300"],
      ["400", "bg-neutral-400"],
      ["500", "bg-neutral-500"],
      ["600", "bg-neutral-600"],
      ["700", "bg-neutral-700"],
      ["800", "bg-neutral-800"],
      ["900", "bg-neutral-900"],
      ["950", "bg-neutral-950"],
      ["975", "bg-neutral-975"],
    ],
  ],
  [
    "blue",
    "The accent: what is selected, checked or running.",
    [
      ["50", "bg-blue-50"],
      ["100", "bg-blue-100"],
      ["200", "bg-blue-200"],
      ["300", "bg-blue-300"],
      ["400", "bg-blue-400"],
      ["500", "bg-blue-500"],
      ["600", "bg-blue-600"],
      ["700", "bg-blue-700"],
      ["800", "bg-blue-800"],
      ["900", "bg-blue-900"],
      ["950", "bg-blue-950"],
    ],
  ],
  [
    "red",
    "What failed, and what cannot be undone.",
    [
      ["50", "bg-red-50"],
      ["100", "bg-red-100"],
      ["200", "bg-red-200"],
      ["300", "bg-red-300"],
      ["400", "bg-red-400"],
      ["500", "bg-red-500"],
      ["600", "bg-red-600"],
      ["700", "bg-red-700"],
      ["800", "bg-red-800"],
      ["900", "bg-red-900"],
      ["950", "bg-red-950"],
    ],
  ],
  [
    "yellow",
    "What needs a look.",
    [
      ["50", "bg-yellow-50"],
      ["100", "bg-yellow-100"],
      ["200", "bg-yellow-200"],
      ["300", "bg-yellow-300"],
      ["400", "bg-yellow-400"],
      ["500", "bg-yellow-500"],
      ["600", "bg-yellow-600"],
      ["700", "bg-yellow-700"],
      ["800", "bg-yellow-800"],
      ["900", "bg-yellow-900"],
      ["950", "bg-yellow-950"],
    ],
  ],
  [
    "green",
    "What worked.",
    [
      ["50", "bg-green-50"],
      ["100", "bg-green-100"],
      ["200", "bg-green-200"],
      ["300", "bg-green-300"],
      ["400", "bg-green-400"],
      ["500", "bg-green-500"],
      ["600", "bg-green-600"],
      ["700", "bg-green-700"],
      ["800", "bg-green-800"],
      ["900", "bg-green-900"],
      ["950", "bg-green-950"],
    ],
  ],
]

/**
 * Primitives. The raw ramps the named colours point to. A component never uses them directly: it asks for `bg-muted`,
 * and the theme decides which step that is.
 */
export function Colour_Primitives() {
  return (
    <div className="flex flex-col gap-5">
      {ramps.map(([name, note, steps]) => (
        <div key={name} className="flex flex-col gap-2">
          <div className="text-xs">
            <span className="font-mono">{name}</span> <span className="text-muted-foreground">{note}</span>
          </div>
          <div className="grid auto-cols-fr grid-flow-col gap-px overflow-hidden rounded-lg border forced-color-adjust-none">
            {steps.map(([step, fill]) => (
              <span key={step} className={cn("h-10", fill)} title={`${name}-${step}`} />
            ))}
          </div>
          <div className="grid auto-cols-fr grid-flow-col gap-px text-center text-3xs text-muted-foreground tabular-nums">
            {steps.map(([step]) => (
              <span key={step}>{step}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

const controls = [
  ["3xs", 16],
  ["2xs", 20],
  ["xs", 24],
  ["sm", 28],
  ["default", 32],
  ["lg", 36],
  ["xl", 44],
] as const

/** Heights. One set for buttons, fields, selects and toggles, so things of the same size always line up. */
export function Shape_Heights() {
  return (
    <div className="flex flex-wrap items-end gap-5">
      {controls.map(([size, height]) => (
        <div key={size} className="flex flex-col items-center gap-2">
          <Button variant="outline" size={size}>
            Save
          </Button>
          <span className="text-xs text-muted-foreground tabular-nums">
            {size}, {height}
          </span>
        </div>
      ))}
    </div>
  )
}

const patterns = [
  ["pattern-dots", "Fine dots, for a ground that should feel like paper"],
  ["pattern-grid", "Squares, behind drawings and plans"],
  ["pattern-grid-fine", "The same with four finer squares inside each"],
  ["dot-grid", "The canvas of a node editor"],
  ["pattern-checker", "Transparency, behind a picture or a colour"],
  ["pattern-empty", "A quiet wash for an area that is still empty"],
]

/** Patterns. One class each. Distance, size and colours are variables with a default, such as `--grid-cell`. */
export function Texture_Patterns() {
  return (
    <div className="grid gap-x-4 gap-y-6 sm:grid-cols-2 md:grid-cols-3">
      {patterns.map(([name, note]) => (
        <figure key={name} className="flex flex-col gap-2">
          <div className={cn("h-24 rounded-xl border [--grid-cell:24px]", name)} />
          <figcaption className="text-xs">
            <span className="block font-mono">{name}</span>
            <span className="text-muted-foreground">{note}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

/** Fades. What continues somewhere else does not stop at an edge, it gets lighter. All of them follow the reading direction. */
export function Texture_Fades() {
  return (
    <div className="grid gap-x-4 gap-y-6 sm:grid-cols-3">
      {(
        [
          ["fade-bottom", "A picture or a widget that runs into the page"],
          ["fade-bottom-end", "Something that leaves a corner"],
          ["panel-fade-end", "A panel that goes on under the next one"],
        ] as const
      ).map(([name, note]) => (
        <figure key={name} className="flex flex-col gap-2">
          <div className={cn("h-28 overflow-hidden rounded-2xl", name)}>
            <Hills mood="dusk" />
          </div>
          <figcaption className="text-xs">
            <span className="block font-mono">{name}</span>
            <span className="text-muted-foreground">{note}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

/** Light. It follows the pointer. `spotlight` shows a pattern only around it, `cursor-glow` brightens the ground. */
export function Texture_Light() {
  const follow = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty("--cursor-x", `${event.clientX - box.left}px`)
    event.currentTarget.style.setProperty("--cursor-y", `${event.clientY - box.top}px`)
  }
  const middle = { "--cursor-x": "50%", "--cursor-y": "50%" } as React.CSSProperties
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div onPointerMove={follow} style={middle} className="relative h-40 overflow-hidden rounded-xl border bg-subtle">
        <div className="absolute inset-0 pattern-grid spotlight [--grid-cell:20px] [--grid-line:var(--strong-border)] [--spotlight-radius:120px]" />
        <span className="absolute start-4 bottom-3 font-mono text-xs">spotlight</span>
      </div>
      <div onPointerMove={follow} style={middle} className="relative h-40 overflow-hidden rounded-xl border bg-subtle">
        <div className="absolute inset-0 cursor-glow [--glow-color:--alpha(var(--foreground)/10%)] [--glow-radius:160px]" />
        <span className="absolute start-4 bottom-3 font-mono text-xs">cursor-glow</span>
      </div>
    </div>
  )
}

/** Dashes. CSS borders cannot set the length of a dash, `dash-x` and `dash-y` can. Four pixels, unless `--dash` says otherwise. */
export function Texture_Dashes() {
  return (
    <div className="flex max-w-md rounded-2xl border bg-card text-sm">
      <div className="flex min-w-0 flex-1 flex-col gap-1 dash-y p-4 [--dash-position:right] rtl:[--dash-position:left]">
        <span className="font-medium">Full service before touring season</span>
        <span className="text-muted-foreground">Halden Couriers</span>
        <span className="my-2 h-px dash-x [--dash:2px]" />
        <span className="text-xs text-muted-foreground">Show this part when you pick up the bike.</span>
      </div>
      <div className="flex w-32 flex-col items-center justify-center gap-1 p-4">
        <span className="text-xs text-muted-foreground">Ticket</span>
        <span className="text-2xl font-medium">1042</span>
      </div>
    </div>
  )
}

/** On pictures. See-through controls with a blurred ground, the same in both themes. */
export function Texture_Media() {
  return (
    <div className="relative h-48 max-w-xl overflow-hidden rounded-2xl">
      <Hills mood="night" />
      <div className="absolute inset-x-4 bottom-4 flex items-center gap-2">
        <span className="flex h-7 items-center rounded-md border surface-media px-2.5 text-xs font-medium">
          Mill Lane
        </span>
        <button
          type="button"
          aria-label="Play"
          className="ms-auto grid icons-16 size-9 cursor-pointer place-items-center rounded-lg border surface-media outline-none focus-visible:ring-3 focus-visible:ring-white/40"
        >
          <Icon icon={PlayIcon} />
        </button>
      </div>
    </div>
  )
}

/** A frame that scrolls. Sticky cells would stick out of a round frame, so four small elements lie on its corners. */
export function Texture_Corners() {
  return (
    <div className="relative max-w-xl [--frame-ground:var(--card)] [--frame-radius:var(--radius-2xl)]">
      <div className="h-40 overflow-auto border border-border px-1 pb-1" role="region" aria-label="Orders" tabIndex={0}>
        <Table>
          <TableHeader className="sticky top-0 z-1 bg-card">
            <TableRow>
              <TableHead>Day</TableHead>
              <TableHead>Bench</TableHead>
              <TableHead numeric>Orders</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((name, i) => (
              <TableRow key={name}>
                <TableCell>{name}</TableCell>
                <TableCell muted>{i % 2 ? "Harbour Street" : "Mill Lane"}</TableCell>
                <TableCell numeric>{9 - i}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <i aria-hidden className="frame-corner-tl" />
      <i aria-hidden className="frame-corner-tr" />
      <i aria-hidden className="frame-corner-bl" />
      <i aria-hidden className="frame-corner-br" />
    </div>
  )
}

/**
 * Larger than they look. The area inside the dashes reacts too. `hit-area` is for everybody, `touch-area` only for fingers and
 * `pointer-area` only for a mouse. The number counts steps of 4 pixels.
 */
export function Targets_Areas() {
  return (
    <div className="flex flex-wrap gap-12 p-2">
      {(
        [
          ["hit-area-2", "Always"],
          ["touch-area-2", "With a finger"],
          ["pointer-area-2", "With a mouse"],
        ] as const
      ).map(([name, note]) => (
        <div key={name} className="flex flex-col items-center gap-5">
          <button
            type="button"
            aria-label={`Edit, ${name}`}
            className={cn(
              "grid icons-14 size-6 cursor-pointer place-items-center rounded-md bg-muted focus-glow [&::after]:rounded-2xl [&::after]:border [&::after]:border-dashed [&::after]:border-strong-border",
              name
            )}
          >
            <Icon icon={PencilEdit02Icon} />
          </button>
          <span className="text-center text-xs">
            <span className="block font-mono">{name}</span>
            <span className="text-muted-foreground">{note}</span>
          </span>
        </div>
      ))}
    </div>
  )
}

/** A column with room for exceptions. Text keeps `--page-width`, anything with `page-bleed` runs to both edges. */
export function PageGrid_Bleed() {
  return (
    <div className="page-grid gap-y-4 rounded-xl border py-6 text-sm leading-6 [--page-padding:1.5rem] [--page-width:26rem]">
      <p>Every order starts at the front desk. Somebody asks what the bike should be able to do tomorrow.</p>
      <div className="page-bleed h-28">
        <Hills />
      </div>
      <p>After that it hangs on the wall until a bench is free. Nobody has to ask where it is.</p>
    </div>
  )
}

const specimens: Record<string, React.ReactNode> = {
  "spinner-ray": <Spinner />,
  "progress-indeterminate": <Progress value={null} aria-label="Working" className="w-24" />,
  "mark-sweep": <Bars animation="animate-mark-sweep" />,
  "mark-sweep-idle": <Bars animation="animate-mark-sweep-idle" />,
  "tile-pulse": <span className="size-7 animate-tile-pulse rounded-lg border bg-card" />,
  "ghost-settle": (
    <span className="flex w-24 flex-col gap-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 animate-ghost-settle rounded-full bg-strong-border"
          style={{ animationDelay: `${i * 80}ms` }}
        />
      ))}
    </span>
  ),
  "ghost-stretch": (
    <span className="flex w-24 flex-col gap-1">
      {[1, 0.7, 0.4].map((width, i) => (
        <span
          key={i}
          className="h-1.5 origin-left animate-ghost-stretch rounded-full bg-strong-border rtl:origin-right"
          style={{ width: `${width * 100}%`, animationDelay: `${i * 80}ms` }}
        />
      ))}
    </span>
  ),
  "caret-in": <span className="h-4 w-0.5 animate-caret-in rounded-full bg-foreground" />,
  signature: (
    <svg viewBox="0 0 96 32" className="h-8 w-24" aria-hidden>
      <path
        d="M4 24C14 4 22 4 20 16s-8 12-4 10 12-18 18-18-6 18 0 18 10-14 16-14-4 14 2 14 8-10 14-10 6 8 24 4"
        pathLength={1}
        strokeDasharray={1}
        className="animate-signature fill-none stroke-foreground stroke-2 [stroke-linecap:round]"
      />
    </svg>
  ),
  "site-marquee": (
    <span className="w-24 overflow-hidden">
      <span className="flex w-max animate-site-marquee gap-1.5 [--marquee-duration:6s] *:me-0 *:h-6 *:w-8 *:shrink-0 *:rounded-md *:bg-accent">
        {Array.from({ length: 8 }, (_, i) => (
          <i key={i} />
        ))}
      </span>
    </span>
  ),
}

/** Twelve small bars, one after the other. */
function Bars({ animation }: { animation: string }) {
  return (
    <span className="flex items-end gap-0.5">
      {Array.from({ length: 12 }, (_, i) => (
        <span
          key={i}
          className={cn("h-4 w-1 rounded-full bg-interactive", animation)}
          style={{ animationDelay: `${i * 40}ms` }}
        />
      ))}
    </span>
  )
}

/** Named animations. Each is a class such as `animate-tile-pulse`, and each stays still for people who ask for less motion. */
export function Motion_Named() {
  const [round, setRound] = React.useState(0)
  return (
    <div className="flex flex-col items-start gap-4">
      <Table>
        <TableBody>
          {animations.map(([name, , note]) => (
            <TableRow key={name}>
              <TableCell className="w-48 font-mono text-xs">{name}</TableCell>
              <TableCell className="w-36">
                <span key={round} className="flex h-8 items-center">
                  {specimens[name]}
                </span>
              </TableCell>
              <TableCell muted className="min-w-48 whitespace-normal">
                {note}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Button variant="outline" size="sm" onClick={() => setRound((round) => round + 1)}>
        Play again
      </Button>
    </div>
  )
}

const entrances: [name: string, motion: string, side: string, note: string][] = [
  ["popupMotion", popupMotion, "bottom", "Menus, popovers, selects. From the trigger, 97 to 100%."],
  ["tooltipMotion", tooltipMotion, "top", "Tooltips. Quicker, and 4px away from what they explain."],
  ["dialogMotion", dialogMotion, "bottom", "Dialogs. 96 to 100%, in place."],
  ["sheetMotion", sheetMotion, "inline-end", "Sheets. 100px from their edge, with a trace of blur."],
]

/** Entrances. Written once in `lib/motion.ts`, so every menu opens like every other. Closing always takes less time than opening. */
export function Motion_Entrances() {
  const [open, setOpen] = React.useState(true)
  const state = open ? { "data-open": "" } : { "data-closed": "" }
  return (
    <div className="flex flex-col items-start gap-5">
      <div className="grid w-full gap-5 sm:grid-cols-2 md:grid-cols-3">
        {entrances.map(([name, classes, side, note]) => (
          <figure key={name} className="flex flex-col gap-2">
            <div className="grid h-24 place-items-center overflow-hidden rounded-2xl bg-subtle">
              <div
                {...state}
                data-side={side}
                className={cn(
                  "rounded-lg bg-popover px-4 py-2 text-xs shadow-floating ring-1 ring-popover-border fill-mode-forwards",
                  classes
                )}
              >
                Mill Lane
              </div>
            </div>
            <figcaption className="text-xs">
              <span className="block font-mono">{name}</span>
              <span className="text-muted-foreground">{note}</span>
            </figcaption>
          </figure>
        ))}
        {(
          [
            ["enterMotion", enterMotion, "Content that arrives: a message, a saved row."],
            ["popMotion", popMotion, "A mark that confirms something."],
          ] as const
        ).map(([name, classes, note]) => (
          <figure key={name} className="flex flex-col gap-2">
            <div className="grid h-24 place-items-center overflow-hidden rounded-2xl bg-subtle">
              {open && (
                <div
                  className={cn(
                    "rounded-lg bg-popover px-4 py-2 text-xs shadow-floating ring-1 ring-popover-border",
                    classes
                  )}
                >
                  Mill Lane
                </div>
              )}
            </div>
            <figcaption className="text-xs">
              <span className="block font-mono">{name}</span>
              <span className="text-muted-foreground">{note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <Button variant="outline" size="sm" onClick={() => setOpen((open) => !open)}>
        {open ? "Close them" : "Open them"}
      </Button>
    </div>
  )
}

/** Distances. How far small things travel. Menus, dialogs and sheets have their own, in the entrances above. */
export function Motion_Distances() {
  return (
    <Table className="max-w-xl">
      <TableHeader>
        <TableRow>
          <TableHead>Variable</TableHead>
          <TableHead width="fill">For</TableHead>
          <TableHead numeric>Value</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {distances.map(([name, size, note]) => (
          <TableRow key={name}>
            <TableCell className="font-mono text-xs">--distance-{name}</TableCell>
            <TableCell width="fill" muted>
              {note}
            </TableCell>
            <TableCell numeric>{size}px</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/** Directions. `flip` mirrors an icon that points along the line of text. Icons of things, such as a wrench, never turn. */
export function Icons_Direction() {
  return (
    <div className="flex icons-16 flex-wrap items-center gap-8 text-sm">
      {(["ltr", "rtl"] as const).map((dir) => (
        <div key={dir} dir={dir} className="flex items-center gap-3">
          <Icon icon={Wrench01Icon} />
          <Input
            readOnly
            size="sm"
            value={dir === "ltr" ? "Next step" : "الخطوة التالية"}
            aria-label={dir}
            className="w-32"
          />
          <Icon flip icon={ArrowRight01Icon} />
        </div>
      ))}
    </div>
  )
}
