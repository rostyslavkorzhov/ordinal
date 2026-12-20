"use client"

import { Separator as Base } from "@base-ui/react/separator"

import { cn } from "@/lib/utils"

/** A thin line. `inset` is the short 16px divider used inside toolbars. */
function Separator({
  orientation = "horizontal",
  inset = false,
  className,
  ...props
}: Base.Props & { inset?: boolean }) {
  return (
    <Base
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border",
        orientation === "horizontal" ? "h-px w-full" : inset ? "mx-1 h-4 w-px self-center" : "w-px self-stretch",
        className
      )}
      {...props}
    />
  )
}

export { Separator }
