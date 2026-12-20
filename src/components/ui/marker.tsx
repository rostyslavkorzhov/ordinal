import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { usePart, type PartProps } from "@/hooks/use-part"
import { cn } from "@/lib/utils"

const marker = cva("group/marker relative flex icons-16 min-h-4 w-full gap-2 text-start text-sm", {
  variants: {
    variant: {
      default: "",
      /** The words in the middle of a line. */
      separator: "between-lines gap-3",
      /** A line under the words. */
      border: "border-b pb-2",
    },
    align: { center: "items-center", start: "items-start" },
    tone: { default: "text-muted-foreground", strong: "text-foreground", subtle: "text-muted-foreground/50" },
  },
  defaultVariants: { variant: "default", align: "center", tone: "default" },
})

const link = "[a]:underline [a]:underline-offset-3 [a]:hover:text-foreground"

/** A line between messages or entries: a date, "Anna joined", "New since yesterday". */
function Marker({ variant = "default", align, tone, ...props }: PartProps<"div"> & VariantProps<typeof marker>) {
  return usePart(
    "div",
    { slot: "marker", "data-variant": variant, className: cn(marker({ variant, align, tone }), link) },
    props
  )
}

function MarkerIcon({ className, ...props }: React.ComponentProps<"span">) {
  return <span aria-hidden data-slot="marker-icon" className={cn("size-4 shrink-0", className)} {...props} />
}

function MarkerContent({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="marker-content"
      className={cn(
        "min-w-0 wrap-break-word *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        // Between two lines the words keep their width, and the lines share what is left.
        "group-data-[variant=separator]/marker:shrink-0 group-data-[variant=separator]/marker:text-center",
        className
      )}
      {...props}
    />
  )
}

export { Marker, MarkerContent, MarkerIcon }
