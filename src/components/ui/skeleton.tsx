"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/** A placeholder block with the corners of a line of text. Give it the size, and if need be the radius, of what is coming. */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn("animate-pulse rounded-sm bg-skeleton motion-reduce:animate-none", className)}
      {...props}
    />
  )
}

/** A placeholder for one word or number. It takes its height from the text around it. */
function TextSkeleton({
  className,
  width = "5em",
  ...props
}: React.ComponentProps<"span"> & {
  /** About as wide as the text will be: `8ch`. */
  width?: string
}) {
  return (
    <span data-slot="text-skeleton" aria-hidden className={cn("inline-hstack", className)} {...props}>
      &#8203;
      <span
        className="h-[0.875em] animate-pulse rounded-[0.25em] bg-skeleton motion-reduce:animate-none"
        style={{ width }}
      />
    </span>
  )
}

/** Cross-fades from a skeleton to the loaded content, so nothing pops in. */
function SkeletonReveal({
  loading,
  skeleton,
  children,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  loading: boolean
  /** What is shown while `loading` is set. */
  skeleton: React.ReactNode
}) {
  return (
    <div
      data-slot="skeleton-reveal"
      aria-busy={loading || undefined}
      className={cn("grid *:col-start-1 *:row-start-1", className)}
      {...props}
    >
      <div
        aria-hidden={!loading}
        className={cn(
          "transition-[opacity,filter] duration-medium ease-smooth-out motion-reduce:transition-none",
          loading ? "opacity-100" : "pointer-events-none opacity-0 blur-[2px]"
        )}
      >
        {skeleton}
      </div>
      <div
        className={cn(
          "transition-[opacity,filter] duration-medium ease-smooth-out motion-reduce:transition-none",
          loading ? "opacity-0 blur-[2px]" : "opacity-100"
        )}
      >
        {!loading && children}
      </div>
    </div>
  )
}

export { Skeleton, SkeletonReveal, TextSkeleton }
