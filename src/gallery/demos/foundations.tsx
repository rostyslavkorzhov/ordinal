import * as React from "react"
import {
  Add01Icon,
  ArrowDown01Icon,
  ArrowRight01Icon,
  ArrowUpDownIcon,
  Calendar03Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Copy01Icon,
  Delete02Icon,
  Download04Icon,
  FilterHorizontalIcon,
  Folder01Icon,
  Home03Icon,
  InboxIcon,
  Link01Icon,
  Mail01Icon,
  MoreHorizontalIcon,
  Package01Icon,
  PencilEdit02Icon,
  PinIcon,
  Search01Icon,
  Settings01Icon,
  Share08Icon,
  Tick02Icon,
  UserIcon,
  UserMultiple02Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Display, Heading, Highlight, Longform, Text } from "@/components/ui/typography"
import {
  colours,
  displaySizes,
  durations,
  easings,
  hueRoles,
  hues,
  radii,
  shadows,
  spacings,
  textSizes,
  weights,
} from "@/lib/tokens"
import { cn } from "@/lib/utils"

const page = colours.flatMap((entry) => entry.tokens).find((token) => token.name === "background")!

/** A colour on the page of its own theme, because some of them are see-through. */
function Swatch({ value, theme }: { value: string; theme: "light" | "dark" }) {
  return (
    <span className="block size-5 shrink-0 overflow-hidden rounded-sm border" style={{ background: page[theme].value }}>
      <span className="block size-full" style={{ background: value }} />
    </span>
  )
}

function Tokens({ group }: { group: string }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-56">Token</TableHead>
          <TableHead className="w-44">Light</TableHead>
          <TableHead className="w-52">Dark</TableHead>
          <TableHead>For</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {colours
          .find((entry) => entry.group === group)!
          .tokens.map((token) => (
            <TableRow key={token.name}>
              <TableCell className="font-mono text-xs">{token.name}</TableCell>
              {(["light", "dark"] as const).map((theme) => (
                <TableCell key={theme}>
                  <span
                    className="flex items-center gap-2 font-mono text-2xs text-muted-foreground"
                    title={token[theme].value}
                  >
                    <Swatch value={token[theme].value} theme={theme} />
                    {token[theme].source}
                  </span>
                </TableCell>
              ))}
              <TableCell muted className="min-w-44 whitespace-normal">
                {token.note}
              </TableCell>
            </TableRow>
          ))}
      </TableBody>
    </Table>
  )
}

/** Surfaces. A grey frame with a white panel on it. On a dark page the panel is the darkest ground, and what floats above it is lighter. */
export function Colour_Surfaces() {
  return <Tokens group="Surfaces" />
}

/** Rows and pills. All of them are see-through, so they work on the page, on a card and on a selected row. */
export function Colour_Rows() {
  return <Tokens group="Rows" />
}

/** Text. Seven greys, from the title to the disabled label. */
export function Colour_Text() {
  return <Tokens group="Text" />
}

/** Lines. One pixel, around things and between the parts of a window. Rows have none. */
export function Colour_Lines() {
  return <Tokens group="Lines" />
}

/** Actions. The main button of a page is blue, the same blue in both themes. All others are grey. */
export function Colour_Actions() {
  return <Tokens group="Actions" />
}

/** Interactive. The blue again, for what people chose, ticked, focused or can follow. */
export function Colour_Interactive() {
  return <Tokens group="Interactive" />
}

/** Status. A soft fill with a darker text of the same colour. */
export function Colour_Status() {
  return <Tokens group="Status" />
}

/** Buttons on a coloured surface. `data-status-surface` gives quiet buttons a hover that belongs to the colour. */
export function Colour_StatusSurfaces() {
  const surfaces = [
    ["success", "bg-success text-success-foreground", "Three orders are ready."],
    ["warning", "bg-warning text-warning-foreground", "Two parts run out this week."],
  ]
  return (
    <div className="flex w-full max-w-lg flex-col gap-2">
      {surfaces.map(([status, look, text]) => (
        <div
          key={status}
          data-status-surface={status}
          className={cn("flex items-center justify-between gap-3 rounded-lg py-1.5 ps-3 pe-1.5 text-sm", look)}
        >
          {text}
          <Button variant="ghost" size="sm">
            Show them
          </Button>
        </div>
      ))}
    </div>
  )
}

/** Sidebar. Its own set, so a sidebar can be dark next to a light page. */
export function Colour_Sidebar() {
  return <Tokens group="Sidebar" />
}

/** Contrast. The dark surface of tooltips, in both themes. */
export function Colour_Contrast() {
  return <Tokens group="Contrast" />
}

/** Charts. Five colours in a fixed order, so that a series keeps its colour, and three greys for what stands behind. */
export function Colour_Charts() {
  return <Tokens group="Charts" />
}

const hueSwatches: Record<string, string> = {
  solid: "bg-hue-solid",
  fill: "bg-hue-fill",
  "solid-strong": "bg-hue-solid-strong",
  icon: "bg-hue-icon",
  subtle: "bg-hue-subtle",
  soft: "bg-hue-soft",
  "soft-hover": "bg-hue-soft-hover",
  "soft-foreground": "bg-hue-soft-foreground",
  tint: "bg-hue-tint",
  "tint-hover": "bg-hue-tint-hover",
  "tint-foreground": "bg-hue-tint-foreground",
}

/** Hues. 18 colours with eleven roles each. A class such as `hue-blue` sets all of them at once. */
export function Colour_Hues() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">
        {hues.map((hue) => (
          <div key={hue} className={cn("flex items-center gap-2", `hue-${hue}`)}>
            <span className="flex w-16 shrink-0 overflow-hidden rounded-sm border forced-color-adjust-none sm:w-28">
              {Object.entries(hueSwatches).map(([role, className]) => (
                <span key={role} title={`${role}. ${hueRoles[role]}`} className={cn("h-5 flex-1", className)} />
              ))}
            </span>
            <span className="min-w-0 truncate text-xs text-muted-foreground">{hue}</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">In reading order: {Object.keys(hueSwatches).join(", ")}.</p>
    </div>
  )
}

const textClasses: Record<string, string> = {
  "4xs": "text-4xs",
  "3xs": "text-3xs",
  "2xs": "text-2xs",
  xs: "text-xs",
  sm: "text-sm",
  md: "text-md",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
  "4xl": "text-4xl",
}

/** Sizes. 14 on 20 pixels is the interface default, 13 on 16 the compact one. Larger sizes set their letters closer. */
export function Typography_Sizes() {
  return (
    <div className="rows">
      {textSizes.map(([name, size, line, tracking, note]) => (
        <div
          key={name}
          className="grid grid-cols-[2.5rem_3.5rem_minmax(0,1fr)] items-baseline gap-4 row-ground px-3 py-2 [--row-hover:var(--row)] sm:grid-cols-[2.5rem_3.5rem_4.5rem_minmax(0,1fr)]"
        >
          <span className="font-mono text-xs">{name}</span>
          <span className="text-xs text-muted-foreground">{line ? `${size} / ${line}` : size}</span>
          <span className="text-xs text-muted-foreground max-sm:hidden">{tracking ? `${tracking} em` : "0"}</span>
          <span className={textClasses[name]}>{note}</span>
        </div>
      ))}
    </div>
  )
}

/** Weights. Text is 400, rows and pills are 450, names 500 and titles 600. */
export function Typography_Weights() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {weights.map(([name, weight, note]) => (
        <div key={name}>
          <div className="text-2xl" style={{ fontWeight: weight }}>
            Workshop calendar
          </div>
          <div className="mt-1 text-xs text-muted-foreground">
            {name}, {weight}. {note}
          </div>
        </div>
      ))}
    </div>
  )
}

/** Display. For websites and covers. The larger the size, the tighter the letters. */
export function Typography_Display() {
  return (
    <div className="flex flex-col gap-6 overflow-hidden">
      {(["72", "64", "56", "48", "40"] as const).map((size, i) => (
        <div key={size}>
          <Display size={size}>Repairs without the wait</Display>
          <p className="mt-1 text-xs text-muted-foreground">
            {size} on {displaySizes[i][1]} pixels, letters at {displaySizes[i][2]} em
          </p>
        </div>
      ))}
    </div>
  )
}

/** In an app. Headings and text in their usual pairs. */
export function Typography_Interface() {
  return (
    <div className="flex max-w-md flex-col gap-4">
      <div>
        <Heading size="1">Full service</Heading>
        <Text tone="muted">A record title and its subtitle</Text>
      </div>
      <div>
        <Heading size="2">Work</Heading>
        <Text tone="muted">A section of a document</Text>
      </div>
      <div>
        <Heading size="3">Parts</Heading>
        <Text tone="muted">A page title in the app</Text>
      </div>
      <Text size="xs" tone="subtle">
        A caption in small, light text
      </Text>
    </div>
  )
}

/** Long text. Wrap plain HTML, for example rendered Markdown, and it is styled. */
export function Typography_Longform() {
  return (
    <Longform className="max-w-xl">
      <h2>Before the season starts</h2>
      <p>
        A bike that stood in a cellar all winter needs <a href="#Typography">three things</a>: air, oil and ten minutes
        of attention. Do them in this order.
      </p>
      <ol>
        <li>Pump the tyres to the number on the side.</li>
        <li>
          Oil the chain, then wipe it. What you can see is <strong>too much</strong>.
        </li>
      </ol>
      <blockquote>If it squeaks, it wants oil. If it rattles, it wants you to look.</blockquote>
      <h3>When to come to us</h3>
      <p>
        If the brake lever touches the bar, or the code <code>E-07</code> shows on the display. That one is{" "}
        <mark>not safe to ride</mark>.
      </p>
      <table>
        <thead>
          <tr>
            <th>Part</th>
            <th>Lasts for</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Chain</td>
            <td>2,500 km</td>
          </tr>
          <tr>
            <td>Brake pads</td>
            <td>1,800 km</td>
          </tr>
        </tbody>
      </table>
      <ul className="contains-task-list">
        {["Pump the tyres", "Oil the chain", "Try both brakes"].map((task, i) => (
          <li key={task} className="task-list-item">
            <input type="checkbox" aria-label={task} defaultChecked={i < 2} /> {task}
          </li>
        ))}
      </ul>
      <pre>
        <code>{"GET /orders?late=true\n200 OK"}</code>
      </pre>
    </Longform>
  )
}

/** Search results. The part that fits the search stands on a pale blue. */
export function Typography_Highlight() {
  const [query, setQuery] = React.useState("brake")
  const lines = ["Brake pads, set of four", "Hydraulic brake hose, 2 m", "Bell, brass", "Test ride with both brakes"]
  const found = lines.filter((line) => line.toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input aria-label="Search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      <ul className="flex flex-col gap-1.5 text-sm">
        {found.map((line) => (
          <li key={line}>
            <Highlight query={query}>{line}</Highlight>
          </li>
        ))}
        {found.length === 0 && <li className="text-muted-foreground">Nothing found.</li>}
      </ul>
    </div>
  )
}

/** Steps. Everything sits on a grid of 4 pixels. These are the steps used most. */
export function Shape_Spacing() {
  return (
    <div className="flex flex-wrap items-end gap-4">
      {[1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 12, 16, 24].map((step) => (
        <div key={step} className="flex flex-col items-center gap-2">
          <span className="block bg-strong-border" style={{ width: step * 4, height: step * 4 }} />
          <span className="text-xs text-muted-foreground">{step * 4}</span>
        </div>
      ))}
    </div>
  )
}

/** Named distances. Places that have to line up with each other share one name. */
export function Shape_Named() {
  return (
    <Table className="max-w-2xl">
      <TableBody>
        {spacings.map(([name, size, note]) => (
          <TableRow key={name}>
            <TableCell className="w-48 font-mono text-xs">{name}</TableCell>
            <TableCell muted className="w-20">
              {size} px
            </TableCell>
            <TableCell muted>{note}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

const radiusClasses: Record<string, string> = {
  "2xs": "rounded-2xs",
  xs: "rounded-xs",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  "3xl": "rounded-3xl",
  "4xl": "rounded-4xl",
}

/** Corners. They grow with the thing they belong to. What lies inside is less round than what is around it. */
export function Shape_Corners() {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
      {radii.map(([name, size, note]) => (
        <div key={name} className="flex items-center gap-3">
          <span className={cn("size-14 shrink-0 border border-strong-border bg-muted", radiusClasses[name])} />
          <div className="text-xs">
            <div className="font-medium">
              {name}, {size} px
            </div>
            <div className="text-muted-foreground">{note}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

/** Shadows. Only for things that float. Everything that lies on the page has a thin line instead. */
export function Shape_Shadows() {
  return (
    <div className="grid gap-8 p-2 sm:grid-cols-2">
      {shadows.slice(0, 2).map(([name, , , note]) => (
        <div key={name}>
          <div
            className={cn(
              "h-24 rounded-xl border border-popover-border bg-popover",
              name === "floating" ? "shadow-floating" : "shadow-raised"
            )}
          />
          <div className="mt-4 text-xs">
            <span className="font-medium">{name}</span> <span className="text-muted-foreground">{note}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

function Track({
  label,
  note,
  duration,
  easing,
  run,
}: {
  label: string
  note: string
  duration: number
  easing: string
  run: boolean
}) {
  return (
    <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-4 sm:grid-cols-[7.5rem_12rem_minmax(0,1fr)]">
      <span className="font-mono text-xs">{label}</span>
      <span className="relative block h-6 rounded-md bg-muted">
        <span
          data-run={run || undefined}
          className="absolute start-1 top-1 size-4 rounded-sm bg-primary data-run:translate-x-40 rtl:data-run:-translate-x-40"
          style={{ transition: `translate ${duration}ms ${easing}` }}
        />
      </span>
      <span className="text-xs text-muted-foreground max-sm:col-span-2">{note}</span>
    </div>
  )
}

/** Times. Most things take 150 or 250 milliseconds. */
export function Motion_Times() {
  const [run, setRun] = React.useState(false)
  return (
    <div className="flex flex-col items-start gap-4">
      <div className="flex w-full flex-col gap-3">
        {durations.map(([name, ms, note]) => (
          <Track
            key={name}
            label={name}
            note={`${ms} ms. ${note}`}
            duration={ms}
            easing="var(--ease-smooth-out)"
            run={run}
          />
        ))}
      </div>
      <Button variant="outline" size="sm" onClick={() => setRun((on) => !on)}>
        Play
      </Button>
    </div>
  )
}

/** Curves. Fast start, soft landing. The bounces are for switches and other small marks. */
export function Motion_Curves() {
  const [run, setRun] = React.useState(false)
  return (
    <div className="flex flex-col items-start gap-4">
      <div className="flex w-full flex-col gap-3">
        {easings.map(([name, value, note]) => (
          <Track key={name} label={name} note={note} duration={500} easing={value} run={run} />
        ))}
      </div>
      <Button variant="outline" size="sm" onClick={() => setRun((on) => !on)}>
        Play
      </Button>
    </div>
  )
}

/** Sizes. The stroke gets thicker as the icon gets smaller, so all of them look equally dark. */
export function Icons_Sizes() {
  return (
    <div className="flex flex-wrap items-end gap-8">
      {(
        [
          ["icons-10", 10],
          ["icons-12", 12],
          ["icons-14", 14],
          ["icons-16", 16],
          ["icons-20", 20],
          ["icons-24", 24],
        ] as const
      ).map(([className, size]) => (
        <div key={size} className={cn("flex flex-col items-center gap-2", className)}>
          <span className="flex gap-2">
            <Icon icon={Settings01Icon} />
            <Icon icon={Calendar03Icon} />
            <Icon icon={Wrench01Icon} />
          </span>
          <span className="text-xs text-muted-foreground">{size}</span>
        </div>
      ))}
    </div>
  )
}

const common = {
  Add01Icon,
  ArrowDown01Icon,
  ArrowRight01Icon,
  ArrowUpDownIcon,
  Calendar03Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Copy01Icon,
  Delete02Icon,
  Download04Icon,
  FilterHorizontalIcon,
  Folder01Icon,
  Home03Icon,
  InboxIcon,
  Link01Icon,
  Mail01Icon,
  MoreHorizontalIcon,
  Package01Icon,
  PencilEdit02Icon,
  PinIcon,
  Search01Icon,
  Settings01Icon,
  Share08Icon,
  Tick02Icon,
  UserIcon,
  UserMultiple02Icon,
}

/** The set. Hugeicons, outlined. These are the ones the components use; the library has thousands more. */
export function Icons_Set() {
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(10.5rem,1fr))] gap-x-4 gap-y-3">
      {Object.entries(common).map(([name, icon]) => (
        <li key={name} className="flex min-w-0 items-center gap-2.5">
          <Icon icon={icon} />
          <span className="truncate font-mono text-2xs text-muted-foreground">{name.replace("Icon", "")}</span>
        </li>
      ))}
    </ul>
  )
}
