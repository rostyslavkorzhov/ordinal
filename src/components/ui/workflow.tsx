"use client"

import * as React from "react"

import type { Hue } from "@/lib/tokens"
import { useKeyboardScroll } from "@/hooks/use-keyboard-scroll"
import { cn } from "@/lib/utils"

/**
 * The parts of a step diagram. They only draw: for dragging, zooming and connecting, render
 * WorkflowNode inside a node of React Flow and keep the handles and the dotted ground from here.
 */
function WorkflowCanvas({ className, ref, ...props }: React.ComponentProps<"div">) {
  const scroll = useKeyboardScroll(ref)
  return (
    <div
      {...scroll}
      data-slot="workflow-canvas"
      className={cn(
        "relative vstack items-center overflow-auto bg-background dot-grid px-[clamp(1rem,8%,2.5rem)] py-10",
        className
      )}
      {...props}
    />
  )
}

/** A 320px step: tinted icon and title on top, one line about what it does below. */
function WorkflowNode({
  className,
  icon,
  color = "blue",
  title,
  kind,
  description,
  selected = false,
  onClick,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title" | "color" | "onClick"> & {
  icon?: React.ReactNode
  color?: Hue
  title: React.ReactNode
  /** A muted word at the end of the header, such as the app the step runs in. */
  kind?: React.ReactNode
  description?: React.ReactNode
  /** The step whose settings are open. */
  selected?: boolean
  /** Turns the step into a button. */
  onClick?: () => void
}) {
  const content = (
    <>
      <span data-slot="workflow-node-header" className="hstack min-w-0 shrink-0 gap-2 px-3 py-2.5 not-last:pb-1">
        {icon && (
          <span
            className={cn(`hue-${color}`, "centered icons-12 size-5 shrink-0 rounded-sm bg-hue-soft text-hue-solid")}
          >
            {icon}
          </span>
        )}
        <span className="take-rest truncate text-sm font-medium text-foreground">{title}</span>
        {kind && <span className="shrink-0 small-print">{kind}</span>}
      </span>
      {description && (
        <span
          data-slot="workflow-node-description"
          className={cn("block truncate pe-3 pb-2.5 small-print leading-5", icon ? "ps-10" : "ps-3")}
        >
          {description}
        </span>
      )}
    </>
  )
  const look = cn(
    "vstack w-full overflow-hidden rounded-2xl border bg-card text-start outline-none",
    selected ? "border-interactive" : "border-border",
    onClick && "cursor-pointer focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
  )
  return (
    <div className={cn("relative w-80 max-w-full", className)} {...props}>
      {onClick ? (
        <button type="button" aria-pressed={selected} data-slot="workflow-node" onClick={onClick} className={look}>
          {content}
        </button>
      ) : (
        <div data-slot="workflow-node" className={look}>
          {content}
        </div>
      )}
      {children}
    </div>
  )
}

/** An 8px dot on the node's edge where a line starts or ends. */
function WorkflowHandle({
  className,
  side = "bottom",
}: {
  className?: string
  /** The edge the line starts or ends at. */
  side?: "top" | "bottom"
}) {
  return (
    <span
      aria-hidden
      data-slot="workflow-handle"
      className={cn(
        "absolute left-1/2 size-2 -translate-x-1/2 rounded-full border border-strong-border bg-background",
        side === "top" ? "-top-1" : "-bottom-1",
        className
      )}
    />
  )
}

/** A straight line to the next step, with an optional label for a branch. */
function WorkflowEdge({
  className,
  label,
}: {
  className?: string
  /** A word on the line: "if it is late". */
  label?: React.ReactNode
}) {
  return (
    <div
      data-slot="workflow-edge"
      className={cn("relative h-5 w-px shrink-0 bg-strong-border", label && "h-12", className)}
    >
      {label && (
        <span className="absolute top-1/2 left-1/2 -translate-1/2 bg-background px-1.5 small-print whitespace-nowrap">
          {label}
        </span>
      )}
    </div>
  )
}

export { WorkflowCanvas, WorkflowEdge, WorkflowHandle, WorkflowNode }
