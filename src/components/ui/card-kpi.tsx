import * as React from "react"
import { ArrowDown02Icon, ArrowUp02Icon, MinusSignIcon } from "@hugeicons/core-free-icons"

import { Card, CardActions, type CardProps } from "@/components/ui/card"
import { Icon } from "@/components/ui/icon"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

/**
 * One number, what it means and how it moved. `grouped` keeps 24px between the blocks, 20px in the smaller sizes,
 * so title, number and chart read as three things. `flat` moves them together when there is only a number.
 */
function CardKpi({
  className,
  size = "lg",
  spacing = "grouped",
  tone = "default",
  ...props
}: CardProps & {
  spacing?: "grouped" | "flat"
  /** Colours the icon and the label, for a number that needs attention or is as it should be. */
  tone?: "default" | "success" | "warning" | "destructive"
}) {
  return (
    <Card
      data-kpi
      data-tone={tone}
      size={size}
      className={cn(
        "relative",
        spacing === "grouped"
          ? "gap-5 data-[size=lg]:gap-6 data-[size=xs]:gap-4"
          : "gap-2 data-[size=lg]:gap-3 data-[size=xs]:gap-1.5",
        // With a CardKpiToggle the card itself shows hover, focus and the pressed state.
        "has-[>[data-slot=card-kpi-toggle]:focus-visible]:border-ring has-[>[data-slot=card-kpi-toggle]:focus-visible]:ring-3 has-[>[data-slot=card-kpi-toggle]:focus-visible]:ring-ring/30 has-[>[data-slot=card-kpi-toggle]:hover]:bg-muted has-[>[data-slot=card-kpi-toggle][aria-pressed=true]]:border-interactive-solid has-[>[data-slot=card-kpi-toggle][aria-pressed=true]]:bg-interactive-soft",
        className
      )}
      {...props}
    />
  )
}

/** Makes the whole card a button that filters the page by its number. Give it an `aria-label`. */
function CardKpiToggle({
  className,
  pressed = false,
  ...props
}: React.ComponentProps<"button"> & {
  /** The card filters the page by its number. */
  pressed?: boolean
}) {
  return (
    <button
      type="button"
      data-slot="card-kpi-toggle"
      aria-pressed={pressed}
      className={cn("absolute inset-0 z-1 cursor-pointer rounded-inherit outline-none", className)}
      {...props}
    />
  )
}

function CardKpiHeader({
  className,
  title,
  icon,
  iconPlacement = "end",
  actions,
  ...props
}: Omit<Div, "title"> & {
  title: React.ReactNode
  /** An icon, or a `CardKpiIcon` with a colour. */
  icon?: React.ReactNode
  /** `end` puts it across from the title, `top` above it. */
  iconPlacement?: "end" | "top"
  actions?: React.ReactNode
}) {
  return (
    <div data-slot="card-kpi-header" className={cn("hstack flex-wrap gap-2 px-(--card-inset)", className)} {...props}>
      {icon && iconPlacement === "top" && <div className="flex basis-full">{icon}</div>}
      <div data-slot="card-kpi-title" className="take-rest truncate text-sm font-medium text-muted-foreground">
        {title}
      </div>
      {icon && iconPlacement === "end" && <div className="flex icons-16 text-subtle-foreground">{icon}</div>}
      {actions && <CardActions className="-my-1">{actions}</CardActions>}
    </div>
  )
}

/** The icon of a number on a 24px tile, in one colour or in the tone of the card. `hint` explains it in a tooltip. */
function CardKpiIcon({
  className,
  color,
  hint,
  children,
  ...props
}: Omit<React.ComponentProps<"span">, "color"> & {
  color?: Hue
  /** What people read when they rest the pointer on the icon. */
  hint?: string
}) {
  const tile = cn(
    "centered icons-16 size-6 shrink-0 rounded-md",
    color ? `hue-${color} bg-hue-soft text-hue-icon` : "bg-muted text-subtle-foreground",
    "group-data-[tone=destructive]/card:bg-destructive-soft group-data-[tone=destructive]/card:text-destructive group-data-[tone=success]/card:bg-success group-data-[tone=success]/card:text-success-foreground group-data-[tone=warning]/card:bg-warning group-data-[tone=warning]/card:text-warning-icon",
    className
  )
  if (!hint)
    return (
      <span data-slot="card-kpi-icon" className={tile} {...props}>
        {children}
      </span>
    )
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <button
            type="button"
            data-slot="card-kpi-icon"
            aria-label={hint}
            className={cn("relative z-2 cursor-default focus-glow", tile)}
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent>{hint}</TooltipContent>
    </Tooltip>
  )
}

/** Keeps a value, its caption and its breakdown 4, 8 or 12px apart. */
function CardKpiGroup({ className, gap = "default", ...props }: Div & { gap?: "sm" | "default" | "lg" }) {
  return (
    <div
      data-slot="card-kpi-group"
      className={cn(
        "vstack min-w-0",
        gap === "sm" && "gap-1",
        gap === "default" && "gap-2",
        gap === "lg" && "gap-3",
        className
      )}
      {...props}
    />
  )
}

/** The number: 24px on a 32px line, with its change on the same baseline. A `CardKpiIcon` goes to the end. */
function CardKpiValue({ className, ...props }: Div) {
  return (
    <div
      data-slot="card-kpi-value"
      className={cn(
        "flex flex-wrap items-baseline gap-x-1.5 px-(--card-inset) text-2xl font-medium text-foreground group-data-[size=lg]/card:gap-x-2 *:data-[slot=card-kpi-icon]:ms-auto *:data-[slot=card-kpi-icon]:self-center",
        className
      )}
      {...props}
    />
  )
}

/** What the number counts, in 13px, above or below it. */
function CardKpiLabel({ className, ...props }: Div) {
  return (
    <div
      data-slot="card-kpi-label"
      className={cn(
        "px-(--card-inset) small-print group-data-[tone=destructive]/card:text-destructive group-data-[tone=success]/card:text-success-foreground group-data-[tone=warning]/card:text-warning-foreground",
        className
      )}
      {...props}
    />
  )
}

const changes = {
  up: { icon: ArrowUp02Icon, sign: "+", tone: "positive" },
  down: { icon: ArrowDown02Icon, sign: "−", tone: "negative" },
  flat: { icon: MinusSignIcon, sign: "", tone: "neutral" },
} as const

/**
 * How the number changed: an arrow, the percentage with its sign, and what it is compared with. Up is good and down is
 * bad, unless `tone` says otherwise.
 */
function CardKpiDelta({
  className,
  value,
  direction = "flat",
  tone = changes[direction].tone,
  children,
  ...props
}: React.ComponentProps<"span"> & {
  /** A number is a percentage and gets its sign from the direction. Text stays as it is. */
  value: number | string
  direction?: "up" | "down" | "flat"
  tone?: "positive" | "negative" | "neutral"
}) {
  const { icon, sign } = changes[direction]
  return (
    <span
      data-slot="card-kpi-delta"
      data-tone={tone}
      className={cn(
        "inline-flex icons-12 items-baseline gap-1 text-xs font-medium",
        tone === "positive" && "text-success-foreground",
        tone === "negative" && "text-destructive",
        tone === "neutral" && "text-muted-foreground",
        // On its own in the card it keeps the margin of the card.
        "[[data-slot=card]>&]:px-(--card-inset)",
        className
      )}
      {...props}
    >
      <Icon icon={icon} className="self-center" />
      <bdi>{typeof value === "number" ? `${sign}${Math.abs(value)}%` : value}</bdi>
      {children !== undefined && <span className="font-normal text-muted-foreground">{children}</span>}
    </span>
  )
}

/** Chips or short notes under the number. */
function CardKpiQualifiers({ className, ...props }: Div) {
  return (
    <div
      data-slot="card-kpi-qualifiers"
      className={cn("hstack flex-wrap gap-2 px-(--card-inset)", className)}
      {...props}
    />
  )
}

export interface KpiPart {
  label: string
  value: number
  color: Hue
  /** What to print instead of the raw number. */
  display?: string
}

/** A stacked bar with its legend. Parts are drawn in proportion, with a 2px gap. */
function CardKpiBreakdown({ className, parts, ...props }: Omit<Div, "children"> & { parts: KpiPart[] }) {
  const total = parts.reduce((sum, part) => sum + part.value, 0) || 1
  return (
    <div data-slot="card-kpi-breakdown" className={cn("vstack gap-3 px-(--card-inset)", className)} {...props}>
      <div data-slot="card-kpi-breakdown-bar" aria-hidden className="flex h-2 gap-0.5 overflow-hidden rounded-full">
        {parts.map((part) => (
          <span
            key={part.label}
            className={cn(`hue-${part.color}`, "min-w-1 bg-hue-solid first:rounded-s-full last:rounded-e-full")}
            style={{ flexGrow: part.value / total, flexBasis: 0 }}
          />
        ))}
      </div>
      <dl className="vstack gap-1 text-xs">
        {parts.map((part) => (
          <div key={part.label} className="hstack gap-2">
            <span aria-hidden className={cn(`hue-${part.color}`, "size-2 rounded-full bg-hue-solid")} />
            <dt className="take-rest truncate text-muted-foreground">{part.label}</dt>
            <dd className="font-medium">{part.display ?? part.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export {
  CardKpi,
  CardKpiBreakdown,
  CardKpiDelta,
  CardKpiGroup,
  CardKpiHeader,
  CardKpiIcon,
  CardKpiLabel,
  CardKpiQualifiers,
  CardKpiToggle,
  CardKpiValue,
}
