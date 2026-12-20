import * as React from "react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

/** One part of something people build from parts: a question of a form, a paragraph of a document, a line of an invoice. */
function Block({
  className,
  selected = false,
  ...props
}: React.ComponentProps<"div"> & {
  /** Draws the outline that says: this is the block the tools act on. */
  selected?: boolean
}) {
  return (
    <div
      data-slot="block"
      data-selected={selected || undefined}
      className={cn(
        "group/block relative rounded-md data-selected:outline-[1.5px] data-selected:outline-offset-4 data-selected:outline-ring",
        className
      )}
      {...props}
    />
  )
}

/**
 * The buttons left of a block: its settings, a grip to move it. They wait in the margin until the block has the
 * pointer or the focus, so leave at least 32px of room there. On touch screens they are always visible.
 */
function BlockHandle({
  className,
  align = "start",
  ...props
}: React.ComponentProps<"div"> & {
  /** `center` for blocks of one line. */
  align?: "start" | "center"
}) {
  return (
    <div
      data-slot="block-handle"
      className={cn(
        "pointer-events-none absolute end-full hstack gap-0.5 pe-1.5 opacity-0 transition-opacity group-focus-within/block:pointer-events-auto group-focus-within/block:opacity-100 group-hover/block:pointer-events-auto group-hover/block:opacity-100 has-aria-expanded:pointer-events-auto has-[[aria-expanded=true]]:opacity-100 print:hidden pointer-coarse:pointer-events-auto pointer-coarse:opacity-100",
        align === "center" ? "top-1/2 -translate-y-1/2" : "top-0",
        className
      )}
      {...props}
    />
  )
}

/** The question of a form block. `handle` is a `BlockHandle` that lines up with the first line. */
function BlockTitle({
  className,
  required = false,
  requiredLabel = "required",
  handle,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Adds the red asterisk. */
  required?: boolean
  /** What screen readers hear instead of the asterisk. */
  requiredLabel?: string
  handle?: React.ReactNode
}) {
  return (
    <div data-slot="block-title" className={cn("relative w-fit", className)} {...props}>
      {handle}
      <span className="text-sm leading-snug font-medium text-foreground">
        {children}
        {required && (
          <>
            <span aria-hidden className="ms-1 text-destructive">
              *
            </span>
            <span className="sr-only"> ({requiredLabel})</span>
          </>
        )}
      </span>
    </div>
  )
}

/** Adds a block here. A thin line that thickens into a button when the pointer comes near. */
function BlockInsert({
  className,
  label = "Add a block here",
  ...props
}: React.ComponentProps<"button"> & {
  /** The name of the button, such as "Add a question here". */
  label?: string
}) {
  return (
    <button
      type="button"
      aria-label={label}
      data-slot="block-insert"
      className={cn(
        "group/insert relative centered h-5 w-full cursor-pointer outline-none before:absolute before:inset-x-0 before:top-1/2 before:h-px before:bg-interactive before:opacity-0 before:transition-opacity hover:before:opacity-100 focus-visible:before:opacity-100",
        className
      )}
      {...props}
    >
      <span className="relative centered icons-12 size-5 scale-75 rounded-xs bg-interactive-solid text-white opacity-0 transition-[opacity,scale] duration-quick group-hover/insert:scale-100 group-hover/insert:opacity-100 group-focus-visible/insert:scale-100 group-focus-visible/insert:opacity-100 pointer-coarse:opacity-60">
        <Icon icon={Add01Icon} />
      </span>
    </button>
  )
}

export { Block, BlockHandle, BlockInsert, BlockTitle }
