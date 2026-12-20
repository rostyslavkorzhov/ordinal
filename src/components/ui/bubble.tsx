import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { usePart, type PartProps } from "@/hooks/use-part"
import { cn } from "@/lib/utils"

/** Bubbles of one person, close together. */
function BubbleGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="bubble-group" className={cn("vstack min-w-0 gap-2", className)} {...props} />
}

/** A variant only names three colours: of the bubble, of the words, and of the bubble under the pointer. */
const colors = cva("", {
  variants: {
    variant: {
      /** What you wrote. */
      default: "[--fill-hover:var(--primary-hover)] [--fill:var(--primary)] [--ink:var(--primary-foreground)]",
      /** What you wrote, when a strong colour would shout. */
      secondary:
        "[--fill-hover:color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] [--fill:var(--secondary)] [--ink:var(--secondary-foreground)]",
      /** What others wrote. */
      muted: "[--fill-hover:color-mix(in_oklch,var(--muted),var(--foreground)_5%)] [--fill:var(--muted)]",
      outline: "[--edge:var(--border)] [--fill-hover:var(--control-hover)] [--fill:var(--background)]",
      /** Text without a bubble, for long answers. */
      ghost: "max-w-full [--fill-hover:var(--surface-hover-default)]",
      destructive:
        "[--fill-hover:var(--destructive-soft-hover)] [--fill:var(--destructive-soft)] [--ink:var(--destructive)]",
    },
  },
  defaultVariants: { variant: "default" },
})

/** One message. At most four fifths of the width, so that it is always clear which side it belongs to. */
function Bubble({
  variant = "default",
  align = "start",
  className,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof colors> & {
    /** `end` is your own side. */
    align?: "start" | "end"
  }) {
  return (
    <div
      data-slot="bubble"
      data-variant={variant}
      data-align={align}
      className={cn(
        "group/bubble relative vstack w-fit max-w-4/5 min-w-0 gap-1",
        align === "end" ? "self-end" : "self-start group-data-[align=end]/message:self-end",
        colors({ variant }),
        className
      )}
      {...props}
    />
  )
}

/** The bubble itself. With `render` it is a link or a button, and answers to the pointer. */
function BubbleContent(props: PartProps<"div">) {
  return usePart(
    "div",
    {
      slot: "bubble-content",
      className: cn(
        "w-fit max-w-full min-w-0 overflow-hidden border border-(--edge,transparent) bg-(--fill,transparent) text-sm leading-relaxed wrap-break-word text-(--ink,currentcolor) group-data-[align=end]/bubble:self-end",
        "rounded-2xl px-3 py-2 group-data-[variant=ghost]/bubble:rounded-none group-data-[variant=ghost]/bubble:p-0",
        "[a,button]:transition-colors [a,button]:outline-none [a,button]:hover:bg-(--fill-hover) [a,button]:focus-visible:border-ring [a,button]:focus-visible:ring-3 [a,button]:focus-visible:ring-ring/30 [button]:text-start"
      ),
    },
    props
  )
}

/** A quarter of their height lies on the bubble. */
const reactionSides = { top: "bottom-full translate-y-1/4", bottom: "top-full -translate-y-1/4" }

/** Small signs that hang on a corner of the bubble, three quarters outside. */
function BubbleReactions({
  side = "bottom",
  align = "end",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  /** Above or under the bubble. */
  side?: "top" | "bottom"
  /** The corner the reactions hang on. */
  align?: "start" | "end"
}) {
  return (
    <div
      data-slot="bubble-reactions"
      data-side={side}
      data-align={align}
      className={cn(
        "absolute z-10 grid grid-flow-col place-items-center gap-1 rounded-full bg-muted px-1.5 py-0.5 text-sm ring-3 ring-card has-[button]:p-0",
        reactionSides[side],
        align === "start" ? "start-3" : "end-3",
        className
      )}
      {...props}
    />
  )
}

export { Bubble, BubbleContent, BubbleGroup, BubbleReactions }
