"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const gripVariants = cva("shrink-0 rounded-full bg-grip transition-opacity duration-300", {
  variants: {
    orientation: { vertical: "w-1", horizontal: "h-1" },
    /** 16, 20, 24 and 32px long. */
    size: { "2xs": "", xs: "", sm: "", default: "" },
    /** `move` is for something that can be carried elsewhere. */
    intent: { resize: "", move: "cursor-grab active:cursor-grabbing" },
    /** `hover` waits 150ms, so it does not flash when the pointer only crosses the edge. */
    reveal: { hover: "opacity-0 delay-150 group-hover/grip:opacity-100", always: "opacity-100" },
  },
  compoundVariants: [
    { orientation: "vertical", size: "2xs", class: "h-4" },
    { orientation: "vertical", size: "xs", class: "h-5" },
    { orientation: "vertical", size: "sm", class: "h-6" },
    { orientation: "vertical", size: "default", class: "h-8" },
    { orientation: "horizontal", size: "2xs", class: "w-4" },
    { orientation: "horizontal", size: "xs", class: "w-5" },
    { orientation: "horizontal", size: "sm", class: "w-6" },
    { orientation: "horizontal", size: "default", class: "w-8" },
    { orientation: "vertical", intent: "resize", class: "cursor-col-resize" },
    { orientation: "horizontal", intent: "resize", class: "cursor-row-resize" },
  ],
  defaultVariants: { orientation: "vertical", size: "default", intent: "resize", reveal: "always" },
})

export type GripProps = React.ComponentProps<"span"> & VariantProps<typeof gripVariants>

/** The short bar that says: this can be dragged. Only a mark; the element around it listens. */
function Grip({ className, orientation, size, intent, reveal, ...props }: GripProps) {
  return (
    <span
      aria-hidden
      data-slot="grip"
      className={cn("block", gripVariants({ orientation, size, intent, reveal }), className)}
      {...props}
    />
  )
}

export interface ResizeGripProps
  extends Omit<React.ComponentProps<"div">, "onChange" | "defaultValue">, Pick<GripProps, "size" | "reveal"> {
  /** The size of the panel in pixels. */
  value: number
  onValueChange: (value: number) => void
  /** Called once when the pointer lets go, and after every key. The moment to store the size. */
  onValueCommit?: (value: number) => void
  min?: number
  max?: number
  /** How far an arrow key moves the edge. */
  step?: number
  /** A double click brings the panel back to this size. */
  resetTo?: number
  /** `vertical` is an edge between left and right, `horizontal` one between top and bottom. */
  orientation?: "vertical" | "horizontal"
  /** Set it when the panel lies after the edge, for example on the end side of the page. */
  inverted?: boolean
  disabled?: boolean
  /** Says what can be done here: "Drag to resize, double click to reset". */
  tooltip?: React.ReactNode
}

/** The edge of a panel. Drag it, use the arrow keys, or Home and End. Give it an `aria-label`. */
function ResizeGrip({
  className,
  value,
  onValueChange,
  onValueCommit,
  min = 0,
  max = Infinity,
  step = 16,
  resetTo,
  orientation = "vertical",
  inverted = false,
  disabled = false,
  size,
  reveal = "hover",
  tooltip,
  onPointerDown,
  onPointerMove,
  onLostPointerCapture,
  onDoubleClick,
  onKeyDown,
  ...props
}: ResizeGripProps) {
  const start = React.useRef<{ at: number; value: number } | null>(null)
  const [pressed, setPressed] = React.useState(false)
  const [hinted, setHinted] = React.useState(false)
  const vertical = orientation === "vertical"

  const clamp = (next: number) => Math.round(Math.min(max, Math.max(min, next)))
  const move = (next: number, commit = false) => {
    const size = clamp(next)
    if (size !== value) onValueChange(size)
    if (commit) onValueCommit?.(size)
  }
  /** +1 when moving right or down makes the panel larger. */
  const sign = (element: Element) =>
    (inverted ? -1 : 1) * (vertical && getComputedStyle(element).direction === "rtl" ? -1 : 1)

  const edge = (
    <div
      role="separator"
      tabIndex={disabled ? undefined : 0}
      aria-orientation={orientation}
      aria-valuenow={Math.round(value)}
      aria-valuemin={min}
      aria-valuemax={Number.isFinite(max) ? max : undefined}
      aria-disabled={disabled || undefined}
      data-slot="resize-grip"
      data-pressed={pressed || undefined}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        if (disabled || event.button !== 0 || event.defaultPrevented) return
        // No text selection while dragging. The focus has to be set by hand then.
        event.preventDefault()
        event.currentTarget.focus({ preventScroll: true })
        event.currentTarget.setPointerCapture(event.pointerId)
        start.current = { at: vertical ? event.clientX : event.clientY, value }
        setPressed(true)
        setHinted(false)
      }}
      onPointerMove={(event) => {
        onPointerMove?.(event)
        if (!start.current) return
        const delta = (vertical ? event.clientX : event.clientY) - start.current.at
        move(start.current.value + delta * sign(event.currentTarget))
      }}
      onLostPointerCapture={(event) => {
        onLostPointerCapture?.(event)
        if (!start.current) return
        start.current = null
        setPressed(false)
        onValueCommit?.(value)
      }}
      onDoubleClick={(event) => {
        onDoubleClick?.(event)
        if (!disabled && resetTo !== undefined) move(resetTo, true)
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (disabled || event.defaultPrevented) return
        const [less, more] = vertical ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"]
        const by = event.key === less ? -step : event.key === more ? step : 0
        if (by) move(value + by * sign(event.currentTarget), true)
        else if (event.key === "Home") move(min, true)
        else if (event.key === "End" && Number.isFinite(max)) move(max, true)
        else return
        event.preventDefault()
      }}
      className={cn(
        "group/grip centered touch-none outline-none",
        vertical ? "w-2 cursor-col-resize" : "h-2 cursor-row-resize",
        disabled && "cursor-default",
        className
      )}
      {...props}
    >
      <Grip
        orientation={orientation}
        size={size}
        reveal={disabled ? "hover" : reveal}
        className="group-focus-visible/grip:bg-ring group-focus-visible/grip:opacity-100 group-focus-visible/grip:ring-3 group-focus-visible/grip:ring-ring/30 group-data-pressed/grip:opacity-100"
      />
    </div>
  )
  if (tooltip === undefined) return edge
  return (
    <Tooltip open={hinted} onOpenChange={(open) => setHinted(open && !pressed)}>
      <TooltipTrigger delay={150} closeDelay={0} render={edge} />
      <TooltipContent>{tooltip}</TooltipContent>
    </Tooltip>
  )
}

export { Grip, gripVariants, ResizeGrip }
