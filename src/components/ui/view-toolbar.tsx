"use client"

import * as React from "react"

import { Separator } from "@/components/ui/separator"
import { moveWithArrows } from "@/lib/keyboard"
import { cn } from "@/lib/utils"

/** Sits on top of a list: views on the left, search, filter, sort and the main action on the right. */
function ViewToolbar({ className, onKeyDown, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="toolbar"
      data-slot="view-toolbar"
      className={cn("ends w-full flex-wrap gap-2", className)}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        moveWithArrows(event)
      }}
      {...props}
    />
  )
}

function ViewToolbarLeading({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="view-toolbar-leading" className={cn("hstack min-w-0 grow gap-1", className)} {...props} />
}

function ViewToolbarActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="view-toolbar-actions" className={cn("ms-auto hstack shrink-0 gap-1", className)} {...props} />
}

function ViewToolbarSeparator({ className }: { className?: string }) {
  return (
    <Separator
      data-slot="view-toolbar-separator"
      orientation="vertical"
      className={cn("mx-1 shrink-0 data-[orientation=vertical]:h-4 data-[orientation=vertical]:self-center", className)}
    />
  )
}

export { ViewToolbar, ViewToolbarActions, ViewToolbarLeading, ViewToolbarSeparator }
