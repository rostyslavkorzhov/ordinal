import * as React from "react"
import { AlertCircleIcon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

/** The beginning of a longer text, with its title and its facts. `card` frames it, for use outside a hover card. */
function Excerpt({
  className,
  variant = "plain",
  ...props
}: React.ComponentProps<"div"> & {
  /** `card` adds the frame, for a page instead of a popup. */
  variant?: "plain" | "card"
}) {
  return (
    <div
      data-slot="excerpt"
      data-variant={variant}
      className={cn(
        "group/excerpt vstack max-w-full min-w-0 wrap-break-word",
        variant === "card" ? "gap-2 rounded-2xl border ground-card p-4 text-sm" : "gap-1.5",
        className
      )}
      {...props}
    />
  )
}

/** One line. An icon in front stays whole when the title is cut. */
function ExcerptTitle({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="excerpt-title"
      className={cn(
        "icons-14 truncate text-sm font-medium group-data-[variant=card]/excerpt:text-base group-data-[variant=card]/excerpt:font-semibold [&>svg]:me-1.5 [&>svg]:inline [&>svg]:align-[-2px]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

/** Cut after `lines` lines. */
function ExcerptText({ className, lines = 3, style, ...props }: React.ComponentProps<"p"> & { lines?: number }) {
  return (
    <p
      data-slot="excerpt-text"
      className={cn(
        "line-clamp-(--lines) text-xs/5 text-muted-foreground group-data-[variant=card]/excerpt:text-sm",
        className
      )}
      style={{ "--lines": lines, ...style } as React.CSSProperties}
      {...props}
    />
  )
}

/** Facts about the record: pass `dt` and `dd` pairs. */
function ExcerptProperties({ className, ...props }: React.ComponentProps<"dl">) {
  return (
    <dl
      data-slot="excerpt-properties"
      className={cn(
        "mt-1 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-xs [&>dd]:truncate [&>dt]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

/** Stands where content cannot be shown: deleted, private or not understood. */
function Unavailable({
  className,
  inline = false,
  children,
  ...props
}: React.ComponentProps<"span"> & {
  /** Looks like a word in a sentence. */
  inline?: boolean
}) {
  if (inline)
    return (
      <span
        data-slot="unavailable"
        className={cn("rounded-sm bg-muted px-1 font-mono small-print", className)}
        {...props}
      >
        {children}
      </span>
    )
  return (
    <span
      data-slot="unavailable"
      className={cn(
        "hstack icons-16 gap-2 rounded-md border border-dashed border-strong-border px-3 py-2 text-sm text-muted-foreground",
        className
      )}
      {...props}
    >
      <Icon icon={AlertCircleIcon} />
      {children}
    </span>
  )
}

export { Excerpt, ExcerptProperties, ExcerptText, ExcerptTitle, Unavailable }
