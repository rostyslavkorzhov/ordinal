import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { linksInside } from "@/lib/styles"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

/**
 * Three columns: the icon, the words, the button. Where one is missing, its column has no width. The box is a thin line,
 * and only the tile with the icon has the colour.
 */
const box = cva(
  "group/alert relative grid w-full grid-cols-[auto_minmax(0,1fr)_auto] text-start text-sm [&>:not([data-slot])]:col-start-2",
  {
    variants: {
      variant: {
        default: "",
        destructive: "hue-red",
        success: "hue-green",
        warning: "hue-yellow",
        info: "hue-blue",
        /** No box. For a note inside a panel that already has one. */
        plain: "",
      },
    },
    compoundVariants: [
      { variant: ["default", "destructive", "success", "warning", "info"], class: "rounded-2xl border p-3" },
    ],
    defaultVariants: { variant: "default" },
  }
)

/** `color` gives the tile any other hue. */
function Alert({
  variant = "default",
  color,
  className,
  ...props
}: Omit<Div, "color"> & VariantProps<typeof box> & { color?: Hue }) {
  return (
    <div
      // What went wrong is read out at once, everything else when there is a pause.
      role={variant === "destructive" ? "alert" : "status"}
      data-slot="alert"
      data-variant={variant}
      data-tinted={color || (variant !== "default" && variant !== "plain") ? "" : undefined}
      className={cn(box({ variant }), color && `hue-${color}`, className)}
      {...props}
    />
  )
}

/** A 24px tile that lines up with the title. */
function AlertIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="alert-icon"
      className={cn(
        "row-span-2 me-2.5 grid icons-14 size-6 place-items-center rounded-sm bg-muted text-muted-foreground group-data-tinted/alert:bg-hue-soft group-data-tinted/alert:text-hue-soft-foreground",
        className
      )}
      {...props}
    />
  )
}

/** Its first line is as high as the icon, so both and a small button are on one line. */
function AlertTitle({ className, ...props }: Div) {
  return (
    <div data-slot="alert-title" className={cn("col-start-2 py-0.5 font-medium", linksInside, className)} {...props} />
  )
}

function AlertDescription({ className, ...props }: Div) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-2 text-muted-foreground not-[[data-slot=alert-title]~*]:py-0.5 max-md:text-balance md:text-pretty [&_p:not(:last-child)]:mb-4",
        linksInside,
        className
      )}
      {...props}
    />
  )
}

/** One or two small buttons at the end, in the middle of the height. They do not make the box any taller. */
function AlertAction({ className, ...props }: Div) {
  return (
    <div
      data-slot="alert-action"
      className={cn(
        "col-start-3 row-span-2 row-start-1 -my-1 ms-0.5 hstack gap-1 self-center group-has-[>[data-slot=alert-icon]]/alert:ms-2.5",
        className
      )}
      {...props}
    />
  )
}

export { Alert, AlertAction, AlertDescription, AlertIcon, AlertTitle }
