"use client"

import * as React from "react"

import { useKeyboardScroll } from "@/hooks/use-keyboard-scroll"
import { cn } from "@/lib/utils"

/** Pages on the left, the sheet in the middle, its properties on the right. */
function DocumentViewer({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="document-viewer"
      className={cn("flex min-h-0 flex-1 overflow-hidden bg-background", className)}
      {...props}
    />
  )
}

function DocumentRail({ className, ...props }: React.ComponentProps<"aside">) {
  return (
    <aside
      data-slot="document-rail"
      className={cn("vstack w-60 shrink-0 overflow-y-auto border-e border-border bg-background", className)}
      {...props}
    />
  )
}

function DocumentPageList({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="document-page-list" className={cn("vstack gap-0.5 px-2 py-3", className)} {...props} />
}

/** A small picture of a page with its number. `ratio` is width divided by height: 16 / 9, or 210 / 297 for A4. */
function DocumentPageThumb({
  className,
  number,
  current = false,
  ratio = 210 / 297,
  children,
  ...props
}: React.ComponentProps<"button"> & {
  /** The page number next to the picture. */
  number: number
  /** The page that is open. */
  current?: boolean
  ratio?: number
}) {
  return (
    <li className="relative shrink-0">
      <button
        type="button"
        aria-current={current ? "page" : undefined}
        aria-label={`Page ${number}`}
        data-slot="document-page"
        className={cn(
          "flex w-full shrink-0 cursor-pointer items-start gap-0.5 rounded-lg py-1.5 ps-1 pe-1.5 text-sm focus-glow",
          current ? "bg-interactive-soft text-interactive-foreground" : "hover:bg-muted",
          className
        )}
        {...props}
      >
        <span className="w-4.5 shrink-0 pt-1 text-start small-print">{number}</span>
        <span
          className="relative centered take-rest overflow-hidden rounded-md border border-border bg-background text-foreground"
          style={{ aspectRatio: ratio }}
        >
          {children}
        </span>
      </button>
    </li>
  )
}

/** The grey area around the sheet. */
function DocumentStage({ className, ref, ...props }: React.ComponentProps<"div">) {
  const scroll = useKeyboardScroll(ref)
  return (
    <div
      {...scroll}
      data-slot="document-stage"
      className={cn("flex take-rest items-start justify-center overflow-auto ground-muted p-6", className)}
      {...props}
    />
  )
}

/** Paper. On a dark page it is dark, too, and a printer gets it white. The class `light` shows it as it will be printed. */
function DocumentSheet({
  className,
  ratio,
  style,
  ...props
}: React.ComponentProps<"article"> & {
  /** Width divided by height, for a page of a fixed size. Grows with its content unless it is set. */
  ratio?: number
}) {
  return (
    <article
      data-slot="document-sheet"
      className={cn(
        "w-full max-w-2xl overflow-hidden rounded-sm ground-background text-foreground ring-1 ring-border",
        className
      )}
      style={{ aspectRatio: ratio, ...style }}
      {...props}
    />
  )
}

/** Use Inspector inside for the fields. */
function DocumentProperties({ className, ...props }: React.ComponentProps<"aside">) {
  return (
    <aside
      data-slot="document-properties"
      className={cn(
        "vstack w-75 shrink-0 overflow-y-auto border-s border-border bg-background [--inspector-inset:--spacing(4)]",
        className
      )}
      {...props}
    />
  )
}

export {
  DocumentPageList,
  DocumentPageThumb,
  DocumentProperties,
  DocumentRail,
  DocumentSheet,
  DocumentStage,
  DocumentViewer,
}
