import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

type DisplaySize = "72" | "64" | "56" | "48" | "40"

// Written out so Tailwind can see them.
const display: Record<DisplaySize, { regular: string; medium: string }> = {
  "72": { regular: "text-display-72", medium: "text-display-72-medium" },
  "64": { regular: "text-display-64", medium: "text-display-64-medium" },
  "56": { regular: "text-display-56", medium: "text-display-56-medium" },
  "48": { regular: "text-display-48", medium: "text-display-48-medium" },
  "40": { regular: "text-display-40", medium: "text-display-40-medium" },
}

/** Headlines on websites and covers. They shrink to 32px on a phone by themselves. */
function Display({
  className,
  size = "48",
  weight = "medium",
  as: Tag = "h2",
  ...props
}: React.ComponentProps<"h2"> & {
  /** The height of the letters in pixels. The bigger they are, the tighter they stand. */
  size?: DisplaySize
  /** `medium` is 450 and a little looser than `regular`. */
  weight?: "regular" | "medium"
  /** The element. Headings have to count down without a gap. */
  as?: "h1" | "h2" | "h3" | "p" | "div"
}) {
  return <Tag data-slot="display" className={cn(display[size][weight], "text-balance", className)} {...props} />
}

const headingVariants = cva("font-semibold", {
  variants: {
    size: {
      "1": "text-2xl",
      "2": "text-[1.171875rem] leading-[1.4] tracking-[-0.015em]",
      "3": "text-base leading-6",
      "4": "text-md leading-[1.5] tracking-[-0.005em]",
    },
  },
  defaultVariants: { size: "3" },
})

/** Headings inside an app. `size` sets the look, `as` the level in the outline; they need not match. */
function Heading({
  className,
  size,
  as: Tag = "h2",
  ...props
}: React.ComponentProps<"h2"> &
  VariantProps<typeof headingVariants> & { as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" }) {
  return <Tag data-slot="heading" className={cn(headingVariants({ size }), className)} {...props} />
}

const textVariants = cva("", {
  variants: {
    /** 13, 14, 15 and 16px. */
    size: { xs: "text-xs", sm: "text-sm", md: "text-md leading-6", base: "text-base" },
    /** `muted` is read second, `subtle` only when somebody looks for it. */
    tone: {
      default: "text-foreground",
      muted: "text-muted-foreground",
      subtle: "text-subtle-foreground",
      destructive: "text-destructive",
    },
    weight: { normal: "font-normal", medium: "font-medium", semibold: "font-semibold" },
  },
  defaultVariants: { size: "sm", tone: "default" },
})

function Text({
  className,
  size,
  tone,
  weight,
  as: Tag = "p",
  ...props
}: React.ComponentProps<"p"> & VariantProps<typeof textVariants> & { as?: "p" | "span" | "div" }) {
  return <Tag data-slot="text" className={cn(textVariants({ size, tone, weight }), className)} {...props} />
}

const longform = {
  inherit: "longform",
  sm: "longform longform-compact",
  md: "longform longform-document",
  lg: "longform longform-spacious",
} as const

/**
 * Styles plain HTML. `sm` is for chat answers and panels, `md` for documents, `lg` for articles on a website;
 * `inherit` follows the text around it. Tables that may be wide go into a `longform-scroll`.
 */
function Longform({
  className,
  size = "md",
  ...props
}: React.ComponentProps<"div"> & {
  /** `sm` is for popups and comments, `md` for documents, `lg` for articles. */
  size?: keyof typeof longform
}) {
  return <div data-slot="longform" data-size={size} className={cn(longform[size], className)} {...props} />
}

/**
 * Marks every place where `query` occurs in the text, whatever the case. For lists that are being searched. An empty query
 * marks nothing.
 */
function Highlight({ children, query }: { children: string; query: string }) {
  const term = query.trim().toLowerCase()
  if (!term) return children
  const text = children.toLowerCase()
  const parts: React.ReactNode[] = []
  let from = 0
  for (let at = text.indexOf(term); at >= 0; at = text.indexOf(term, from)) {
    parts.push(
      children.slice(from, at),
      <mark key={at} className="bg-highlight text-current">
        {children.slice(at, at + term.length)}
      </mark>
    )
    from = at + term.length
  }
  return [...parts, children.slice(from)]
}

export { Display, Heading, Highlight, Longform, Text, headingVariants, textVariants }
