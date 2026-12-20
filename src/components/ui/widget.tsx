import * as React from "react"

import { Card, type CardProps } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

/** A 320px card that shows one live fact: header, body, footer, 20px apart. `wide` takes 560px. */
function Widget({
  className,
  width = "default",
  ...props
}: Omit<CardProps, "size"> & {
  /** 320 or 560px. */
  width?: "default" | "wide"
}) {
  return (
    <Card
      data-slot="widget"
      size="lg"
      className={cn("max-w-full px-4", width === "wide" ? "w-140 gap-2" : "w-80 gap-5", className)}
      {...props}
    />
  )
}

/** An 8px plate around a widget, for pages and presentations. */
function WidgetPlate({ className, ...props }: Div) {
  return (
    <div
      data-slot="widget-plate"
      className={cn("w-fit max-w-full overflow-hidden rounded-4xl bg-card p-2", className)}
      {...props}
    />
  )
}

/** `icon` sits on a 24px tile, or bare with `bareIcon`. */
function WidgetHeader({
  className,
  icon,
  bareIcon = false,
  title,
  description,
  action,
  ...props
}: Omit<Div, "title"> & {
  icon?: React.ReactNode
  bareIcon?: boolean
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
}) {
  return (
    <div data-slot="widget-header" className={cn("flex items-start gap-2", className)} {...props}>
      {icon && (
        <span
          data-slot="widget-icon"
          className={cn("centered icons-14 size-6 shrink-0 text-muted-foreground", !bareIcon && "rounded-sm bg-muted")}
        >
          {icon}
        </span>
      )}
      <div className="vstack take-rest">
        <div className="truncate text-md leading-6 font-medium text-foreground">{title}</div>
        {description && <div className="truncate text-sm text-muted-foreground">{description}</div>}
      </div>
      {action && (
        <div data-slot="widget-action" className="hstack h-6 shrink-0 small-print [&_[data-slot=badge]]:h-6">
          {action}
        </div>
      )}
    </div>
  )
}

function WidgetBody({ className, ...props }: Div) {
  return <div data-slot="widget-body" className={cn("vstack gap-3", className)} {...props} />
}

function WidgetFooter({ className, ...props }: Div) {
  return <div data-slot="widget-footer" className={cn("ends gap-2 small-print", className)} {...props} />
}

/** Reaches the card's edges, for maps, pictures and charts. `bottom` also closes the gap below. */
function WidgetBleed({ className, bottom = false, ...props }: Div & { bottom?: boolean }) {
  return (
    <div
      data-slot={bottom ? "widget-crop" : "widget-bleed"}
      className={cn("-mx-4", bottom && "-mb-4 overflow-hidden", className)}
      {...props}
    />
  )
}

/** An icon in a 24px slot with a label and a value beside it. */
function WidgetRow({
  className,
  icon,
  label,
  children,
  action,
  ...props
}: Div & { icon?: React.ReactNode; label?: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div data-slot="widget-row" className={cn("hstack gap-2", className)} {...props}>
      {icon && (
        <span data-slot="widget-glyph" className="centered icons-16 size-6 shrink-0 text-muted-foreground">
          {icon}
        </span>
      )}
      <div className="take-rest">
        {label && <div className="small-print font-medium">{label}</div>}
        <div className="truncate text-sm text-foreground">{children}</div>
      </div>
      {action}
    </div>
  )
}

/** The bare 24px slot of a row, for content that is not a label and a value. */
function WidgetGlyph({
  className,
  boxed = false,
  ...props
}: React.ComponentProps<"span"> & {
  /** Puts it on a tile. */
  boxed?: boolean
}) {
  return (
    <span
      data-slot="widget-glyph"
      className={cn(
        "centered icons-16 size-6 shrink-0 text-muted-foreground",
        boxed && "icons-14 rounded-sm bg-muted",
        className
      )}
      {...props}
    />
  )
}

export { Widget, WidgetBleed, WidgetBody, WidgetFooter, WidgetGlyph, WidgetHeader, WidgetPlate, WidgetRow }
