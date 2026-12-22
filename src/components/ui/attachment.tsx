"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { TooltipContent, TooltipTrigger, TruncationTooltip } from "@/components/ui/tooltip"
import { usePart, type PartProps } from "@/hooks/use-part"
import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

interface Look {
  /** `xs` is for the text of a message, `default` for a list of its own. */
  size?: "default" | "sm" | "xs"
  /** `vertical` is a tile with the picture on top. */
  orientation?: "horizontal" | "vertical"
  /** `uploading` and `processing` let a light pass over the name, `error` turns it red. */
  state?: "idle" | "uploading" | "processing" | "error" | "done"
}

/** What the parts have to know from their attachment. */
const LookContext = React.createContext<Required<Look>>({ size: "default", orientation: "horizontal", state: "done" })

/** `--x` and `--y` are the distances around the text. The square stands as far from the side as from the top. */
const sizes = {
  default: {
    frame: "gap-2 rounded-3xl text-sm [--x:--spacing(2.5)] [--y:--spacing(2)]",
    media: "icons-16 w-10 rounded-lg",
  },
  sm: {
    frame: "gap-2 rounded-2xl text-xs [--x:--spacing(2)] [--y:--spacing(1.5)]",
    media: "icons-16 w-8 rounded-lg",
  },
  xs: {
    frame: "gap-1.5 rounded-lg text-xs [--x:--spacing(1.5)] [--y:--spacing(1)]",
    media: "icons-14 w-7 rounded-md",
  },
}

/** A file or a picture that goes along with something. */
function Attachment({ size = "default", orientation = "horizontal", state = "done", className, ...props }: Div & Look) {
  const look = React.useMemo(() => ({ size, orientation, state }), [size, orientation, state])
  return (
    <LookContext value={look}>
      <div
        data-slot="attachment"
        data-size={size}
        data-orientation={orientation}
        data-state={state}
        className={cn(
          "relative w-fit max-w-full shrink-0 border transition-[color,background-color,border-color,box-shadow]",
          "bg-card text-card-foreground has-[>:is(a,button)]:hover:bg-muted/50 has-[>:is(a,button):focus-visible]:border-ring has-[>:is(a,button):focus-visible]:ring-3 has-[>:is(a,button):focus-visible]:ring-ring/30",
          "has-[>[data-slot=attachment-content]]:px-(--x) has-[>[data-slot=attachment-content]]:py-(--y) has-[>[data-slot=attachment-media]]:ps-(--y)",
          sizes[size].frame,
          // Without a button at the end, the words keep away from the round corners.
          size === "default" && "has-[>[data-slot=attachment-content]]:not-has-[>[data-slot=attachment-actions]]:pe-4",
          orientation === "vertical"
            ? "vstack w-24 flex-wrap has-[>[data-slot=attachment-content]]:w-30"
            : "hstack min-w-40 flex-wrap",
          state === "error" && "border-destructive/30",
          state === "idle" && "border-dashed",
          className
        )}
        {...props}
      />
    </LookContext>
  )
}

/** The square in front: an icon, or with `image` a picture that fills it. A picture is pale until the file is there. */
function AttachmentMedia({
  variant = "icon",
  className,
  ...props
}: Div & {
  /** `image` fills the square with a picture. */
  variant?: "icon" | "image"
}) {
  const { size, orientation, state } = React.use(LookContext)
  return (
    <div
      data-slot="attachment-media"
      data-variant={variant}
      className={cn(
        "grid aspect-square shrink-0 place-items-center overflow-hidden bg-muted text-foreground [&_svg]:pointer-events-none",
        sizes[size].media,
        orientation === "vertical" && "icons-24 w-full",
        state === "error" && "bg-destructive-soft text-destructive",
        variant === "image" && "*:[img]:size-full *:[img]:object-cover",
        variant === "image" && !["done", "idle"].includes(state) && "opacity-60",
        className
      )}
      {...props}
    />
  )
}

/** The name and the line under it. */
function AttachmentContent({ className, ...props }: Div) {
  const { orientation } = React.use(LookContext)
  return (
    <div
      data-slot="attachment-content"
      className={cn("max-w-full take-rest leading-tight", orientation === "vertical" && "px-1", className)}
      {...props}
    />
  )
}

/** A file name on one line. What gives way is the middle: the ending can always be read. The pointer brings up all of it. */
function FileName({
  className,
  children: name,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & { children: string }) {
  const dot = name.lastIndexOf(".")
  const stem = dot > 0 ? name.slice(0, dot) : name
  const whole = React.useRef<HTMLSpanElement>(null)
  const dots = React.useRef<HTMLSpanElement>(null)
  const [letters, setLetters] = React.useState(Infinity)
  React.useLayoutEffect(() => {
    const box = whole.current
    const text = box?.firstChild
    if (!box || !text) return
    const range = document.createRange()
    const width = (from: number, to: number) => {
      range.setStart(text, from)
      range.setEnd(text, to)
      return range.getBoundingClientRect().width
    }
    const observer = new ResizeObserver(() => {
      if (box.scrollWidth <= box.clientWidth) return setLetters(Infinity)
      // The room is measured like the letters: in a dialog that is just opening, both are still a bit smaller.
      const room =
        box.getBoundingClientRect().width -
        width(stem.length, name.length) -
        dots.current!.getBoundingClientRect().width
      let fits = 0
      for (let end = stem.length; fits < end;) {
        const middle = Math.ceil((fits + end) / 2)
        if (width(0, middle) <= room) fits = middle
        else end = middle - 1
      }
      setLetters(fits)
    })
    observer.observe(box)
    return () => observer.disconnect()
  }, [name, stem.length])
  return (
    <TruncationTooltip targetRef={whole}>
      <TooltipTrigger
        render={
          <span
            dir="auto"
            data-slot="file-name"
            className={cn("relative grid min-w-[2ch] text-match-parent whitespace-pre *:[grid-area:1/1]", className)}
            {...props}
          />
        }
      >
        {/* The whole name gives the width, and is what people copy and screen readers hear. */}
        <span ref={whole} className="overflow-hidden opacity-0">
          {name}
        </span>
        <span aria-hidden data-slot="file-name-short" className="pointer-events-none overflow-hidden select-none">
          {letters < stem.length ? `${stem.slice(0, letters).trimEnd()}…${name.slice(stem.length)}` : name}
        </span>
        <span ref={dots} aria-hidden className="invisible absolute">
          …
        </span>
      </TooltipTrigger>
      <TooltipContent dir="auto">{name}</TooltipContent>
    </TruncationTooltip>
  )
}

/** The name of the file. A plain text keeps its ending where it is too long. */
function AttachmentTitle({ className, children, ...props }: React.ComponentProps<"span">) {
  const { state } = React.use(LookContext)
  const busy = state === "uploading" || state === "processing"
  const plain = typeof children === "string"
  return (
    <span
      dir="auto"
      data-slot="attachment-title"
      className={cn(
        "block truncate text-match-parent font-medium",
        // The file name is there twice. If the light ran over both, the letters would look bold.
        busy && (plain ? "**:data-[slot=file-name-short]:shimmer" : "shimmer"),
        className
      )}
      {...props}
    >
      {plain ? <FileName>{children}</FileName> : children}
    </span>
  )
}

/** The size, the kind, or what went wrong. */
function AttachmentDescription({ className, ...props }: React.ComponentProps<"span">) {
  const { state } = React.use(LookContext)
  return (
    <span
      data-slot="attachment-description"
      className={cn(
        "mt-0.5 block truncate text-xs",
        state === "error" ? "text-destructive/80" : "text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

/** Buttons at the end, or over the corner of a tile. They stay above `AttachmentTrigger`. */
function AttachmentActions({ className, ...props }: Div) {
  const { orientation } = React.use(LookContext)
  return (
    <div
      data-slot="attachment-actions"
      className={cn(
        "z-20 hstack shrink-0",
        orientation === "vertical" ? "absolute end-3 top-3 gap-1" : "relative",
        className
      )}
      {...props}
    />
  )
}

function AttachmentAction(props: React.ComponentProps<typeof Button>) {
  return <Button data-slot="attachment-action" variant="ghost" size="icon-xs" {...props} />
}

/** Makes the whole attachment one target. It needs an `aria-label`. */
function AttachmentTrigger(props: PartProps<"button">) {
  return usePart(
    "button",
    {
      slot: "attachment-trigger",
      type: props.render ? undefined : "button",
      className: "absolute inset-0 z-10 outline-none",
    },
    props
  )
}

/** Several in one line that scrolls sideways and stops at the edge of one. */
function AttachmentGroup({ className, ...props }: Div) {
  return (
    <div
      data-slot="attachment-group"
      className={cn(
        "no-scrollbar flex min-w-0 edge-fade-x snap-x snap-mandatory scroll-px-1 gap-3 overflow-x-auto overscroll-x-contain py-1 *:shrink-0 *:snap-start",
        className
      )}
      {...props}
    />
  )
}

export {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
  FileName,
}
