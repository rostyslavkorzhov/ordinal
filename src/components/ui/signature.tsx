"use client"

import * as React from "react"
import { EraserIcon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

const panel = "relative centered h-24 w-full overflow-hidden rounded-2xl border border-input text-foreground"
/** Nobody has signed yet. */
const open = "border-dashed border-strong-border"

/** A signature that was given, or the place where one is missing. It draws itself the first time it appears. */
function Signature({
  className,
  path,
  viewBox = "0 0 160 54",
  name,
  label = `Signature of ${name}`,
  empty = "Not signed yet",
  animate = true,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** The line as SVG path data, for example from `SignaturePad`. */
  path?: string
  /** The size the path was drawn in. */
  viewBox?: string
  /** Who signed, for screen readers. */
  name: string
  /** The whole sentence for screen readers, if "Signature of" does not fit. */
  label?: string
  /** What stands there before somebody has signed. */
  empty?: string
  /** Draws the line as if it were being written. */
  animate?: boolean
}) {
  return (
    <div
      data-slot="signature"
      data-signed={path ? true : undefined}
      className={cn(panel, !path && open, className)}
      {...props}
    >
      {path ? (
        <svg
          role="img"
          aria-label={label}
          viewBox={viewBox}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-12 w-40"
        >
          <path
            d={path}
            pathLength={1}
            vectorEffect="non-scaling-stroke"
            className={cn(animate && "[stroke-dasharray:1] motion-safe:animate-signature")}
          />
        </svg>
      ) : (
        <span className="small-print">{empty}</span>
      )}
    </div>
  )
}

/**
 * People sign with a finger, a pen or the mouse. `onChange` gets the line as SVG path data, or an empty string.
 * Drawing is impossible for some people: always offer to type the name instead.
 */
function SignaturePad({
  className,
  value,
  onChange,
  label = "Sign here",
  clearLabel = "Clear",
  disabled = false,
  ...props
}: Omit<React.ComponentProps<"div">, "onChange" | "children"> & {
  value: string
  onChange: (path: string) => void
  /** What stands in the empty field, and its name for screen readers. */
  label?: string
  /** The name of the button that starts again. */
  clearLabel?: string
  disabled?: boolean
}) {
  const svg = React.useRef<SVGSVGElement>(null)
  const line = React.useRef("")
  const last = React.useRef<[number, number] | null>(null)
  const point = (event: React.PointerEvent): [number, number] => {
    const box = svg.current!.getBoundingClientRect()
    return [
      Math.round(((event.clientX - box.left) / box.width) * 3200) / 10,
      Math.round(((event.clientY - box.top) / box.height) * 960) / 10,
    ]
  }
  return (
    <div
      data-slot="signature-pad"
      aria-disabled={disabled || undefined}
      className={cn(panel, "bg-background", className)}
      {...props}
    >
      <svg
        ref={svg}
        role="img"
        aria-label={label}
        viewBox="0 0 320 96"
        preserveAspectRatio="none"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("absolute inset-0 size-full touch-none", disabled ? "opacity-50" : "cursor-crosshair")}
        onPointerDown={(event) => {
          if (disabled || event.button !== 0) return
          event.currentTarget.setPointerCapture(event.pointerId)
          const at = point(event)
          last.current = at
          line.current = `${value}M${at[0]} ${at[1]}l0 0`
          onChange(line.current)
        }}
        onPointerMove={(event) => {
          if (!last.current) return
          const at = point(event)
          const [x, y] = last.current
          // Curves between the middles of the points, so a fast stroke stays round.
          line.current += `Q${x} ${y} ${Math.round((x + at[0]) * 5) / 10} ${Math.round((y + at[1]) * 5) / 10}`
          last.current = at
          onChange(line.current)
        }}
        onPointerUp={() => (last.current = null)}
        onPointerCancel={() => (last.current = null)}
      >
        <path d={value} vectorEffect="non-scaling-stroke" />
      </svg>
      {value === "" ? (
        <span className="pointer-events-none small-print">{label}</span>
      ) : (
        <Button
          variant="muted"
          size="icon-xs"
          aria-label={clearLabel}
          disabled={disabled}
          className="absolute end-1.5 top-1.5"
          onClick={() => onChange("")}
        >
          <Icon icon={EraserIcon} />
        </Button>
      )}
    </div>
  )
}

export { Signature, SignaturePad }
