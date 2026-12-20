"use client"

import * as React from "react"
import { Slider as Base } from "@base-ui/react/slider"

import { cn } from "@/lib/utils"

export type SliderMark = number | { value: number; label?: React.ReactNode }

type Direction = "horizontal" | "vertical"

/** The track is 6px thick. Dots and marks start 8px in, where the middle of the thumb stands at the first value. */
const layouts = {
  horizontal: {
    root: "w-full",
    control: "w-full py-1.5",
    track: "h-1.5 w-full",
    range: "h-full",
    dots: "inset-x-2 inset-y-0",
    dot: "top-1/2 -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2",
    marks: "mt-2 px-2",
    mark: "-translate-x-(--slider-mark-shift) rtl:translate-x-(--slider-mark-shift)",
  },
  vertical: {
    root: "h-full",
    control: "h-full min-h-40 flex-col px-1.5",
    track: "h-full w-1.5",
    range: "w-full",
    dots: "inset-x-0 inset-y-2",
    dot: "left-1/2 -translate-x-1/2 translate-y-1/2",
    marks: "py-2",
    mark: "translate-y-(--slider-mark-shift) self-end",
  },
} as const

const tones = {
  interactive: { range: "bg-interactive", dot: "data-filled:bg-interactive-solid-foreground" },
  neutral: { range: "bg-foreground", dot: "data-filled:bg-background" },
} as const

/** With more steps than this, the dots would stand so close that they read as a line. */
const mostDots = 50

type Scale = {
  direction: Direction
  /** How far along the track a number is. */
  at: (value: number) => string
  /** Set on the coloured part: up to the thumb, or between the two of a range. */
  filled: (value: number) => true | undefined
}

/** The distance from the start of the track: the bottom, or the side people read from. */
const placed = ({ direction, at }: Scale, value: number): React.CSSProperties =>
  direction === "vertical" ? { bottom: at(value) } : { insetInlineStart: at(value) }

/** A dot on the track for every step. */
function Dots({ scale, values, className }: { scale: Scale; values: number[]; className: string }) {
  const layout = layouts[scale.direction]
  return (
    <span aria-hidden data-slot="slider-steps" className={cn("pointer-events-none absolute", layout.dots)}>
      {values.map((value, index) => (
        <span
          key={index}
          data-slot="slider-step"
          data-filled={scale.filled(value)}
          className={cn("absolute size-1 rounded-full bg-subtle-foreground", className, layout.dot)}
          style={placed(scale, value)}
        />
      ))}
    </span>
  )
}

/** The labels beside the track. The first begins where the track begins, the last ends with it, the rest stand between. */
function Marks({ scale, marks }: { scale: Scale; marks: SliderMark[] }) {
  const layout = layouts[scale.direction]
  return (
    <div aria-hidden data-slot="slider-marks" className={cn("grid text-xs in-data-disabled:opacity-50", layout.marks)}>
      {marks.map((mark) => {
        const { value, label = value } = typeof mark === "number" ? { value: mark } : mark
        return (
          <span
            key={value}
            data-slot="slider-mark"
            data-filled={scale.filled(value)}
            className={cn(
              "relative w-max whitespace-nowrap [grid-area:1/1] not-data-filled:text-muted-foreground",
              layout.mark
            )}
            style={{ ...placed(scale, value), "--slider-mark-shift": scale.at(value) } as React.CSSProperties}
          >
            {label}
          </span>
        )
      })}
    </div>
  )
}

/**
 * Pass an array for a range. `showValue` prints the number next to the label.
 * `steps` draws a dot on the track for every step, `marks` prints labels under it.
 */
function Slider({
  label,
  showValue = false,
  tone = "interactive",
  steps = false,
  marks,
  valueText,
  locale = "en",
  onValueChange,
  className,
  "aria-label": spoken,
  ...props
}: Base.Root.Props & {
  label?: string
  showValue?: boolean
  /** `neutral` is black, and white in the dark, for a page where the blue is needed for something else. */
  tone?: keyof typeof tones
  steps?: boolean
  marks?: SliderMark[]
  /** What a screen reader says instead of the bare number, such as "Medium" or "3 days". */
  valueText?: (value: number) => string
}) {
  const { value, defaultValue, min = 0, max = 100, step = 1, orientation = "horizontal" } = props
  // Dots and marks are drawn from the value, so a slider that keeps its own value has to tell us about it.
  const [kept, keep] = React.useState(defaultValue ?? min)
  const thumbs = [value ?? kept].flat() as number[]
  const isRange = thumbs.length > 1
  const layout = layouts[orientation]
  const length = max - min
  const scale: Scale = {
    direction: orientation,
    at: (point) => `${((point - min) / (length || 1)) * 100}%`,
    filled: (point) => (point <= thumbs[thumbs.length - 1] && (!isRange || point >= thumbs[0])) || undefined,
  }
  const name = label ?? spoken
  /** One thumb gets its name from the label on screen. The two of a range also say which end they are. */
  const thumbName = isRange
    ? name && ((index: number) => `${name}, ${index === 0 ? "from" : "to"}`)
    : !label && name && (() => name)

  return (
    <Base.Root
      data-slot="slider"
      locale={locale}
      thumbAlignment="edge"
      onValueChange={(next, details) => {
        keep(next)
        onValueChange?.(next, details)
      }}
      className={cn(layout.root, marks && orientation === "vertical" && "flex gap-2", className)}
      {...props}
    >
      {(label || showValue) && (
        <div className="mb-1 ends gap-2 text-xs">
          {label && (
            <Base.Label data-slot="slider-label" className="text-muted-foreground">
              {label}
            </Base.Label>
          )}
          {showValue && <Base.Value data-slot="slider-value" className="font-medium" />}
        </div>
      )}
      <Base.Control
        data-slot="slider-control"
        className={cn("relative hstack touch-none select-none data-disabled:opacity-50", layout.control)}
      >
        <Base.Track data-slot="slider-track" className={cn("grow overflow-hidden rounded-full bg-track", layout.track)}>
          <Base.Indicator data-slot="slider-range" className={cn(layout.range, tones[tone].range)} />
        </Base.Track>
        {steps && length / step <= mostDots && (
          <Dots
            scale={scale}
            values={Array.from({ length: length / step + 1 }, (_, index) => min + index * step)}
            className={tones[tone].dot}
          />
        )}
        {thumbs.map((_, index) => (
          <Base.Thumb
            key={index}
            index={index}
            data-slot="slider-thumb"
            getAriaLabel={thumbName || undefined}
            getAriaValueText={valueText && ((_text, number) => valueText(number))}
            className="hit-area-2 size-4 rounded-full border border-black/10 bg-white shadow-xs ring-ring/30 transition-shadow [&:is(:hover,:has(:focus-visible),[data-dragging])]:ring-3"
          />
        ))}
      </Base.Control>
      {marks && <Marks scale={scale} marks={marks} />}
    </Base.Root>
  )
}

export { Slider }
