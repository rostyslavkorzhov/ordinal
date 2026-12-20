import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { Separator } from "@/components/ui/separator"
import { usePart, type PartProps } from "@/hooks/use-part"
import { cn } from "@/lib/utils"

const buttonGroupVariants = cva(
  // A part gives its first edge to the one before it. When it is wrong, a shadow draws that edge, so nothing moves.
  "flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 *:aria-invalid:relative *:aria-invalid:z-10 [&>[data-slot]~[aria-invalid=true]]:shadow-destructive [&>input]:flex-1",
  {
    variants: {
      orientation: {
        horizontal:
          "[&>[data-slot]:has(~[data-slot])]:rounded-e-none [&>[data-slot]~[aria-invalid=true]]:shadow-[-1px_0_0] rtl:[&>[data-slot]~[aria-invalid=true]]:shadow-[1px_0_0] [&>[data-slot]~[data-slot]]:rounded-s-none [&>[data-slot]~[data-slot]]:border-s-0 [&>[data-variant=default]:has(+[data-variant=default])]:border-e-primary-foreground/30",
        vertical:
          "flex-col [&>[data-slot]:has(~[data-slot])]:rounded-b-none [&>[data-slot]~[aria-invalid=true]]:shadow-[0_-1px_0] [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]~[data-slot]]:border-t-0 [&>[data-variant=default]:has(+[data-variant=default])]:border-b-primary-foreground/30",
      },
      /** Sets the height of everything inside: 24, 28 or 32px. */
      size: {
        default: "[&>input]:text-sm",
        sm: "[&>[data-slot=button-group-text]]:h-7 [&>[data-slot=button-group-text]]:gap-1.5 [&>[data-slot=button-group-text]]:rounded-md [&>[data-slot=button-group-text]]:px-2 [&>[data-slot=button-group-text]]:text-xs [&>input]:h-7 [&>input]:rounded-md [&>input]:px-2 [&>input]:text-xs",
        xs: "[&>[data-slot=button-group-text]]:h-6 [&>[data-slot=button-group-text]]:gap-1 [&>[data-slot=button-group-text]]:rounded-sm [&>[data-slot=button-group-text]]:px-1.5 [&>[data-slot=button-group-text]]:text-xs [&>input]:h-6 [&>input]:rounded-sm [&>input]:px-1.5 [&>input]:text-xs",
      },
      /** Fills the row and shares it evenly. */
      fullWidth: { true: "w-full [&>[data-slot]:not([data-slot=button-group-separator])]:flex-1", false: "" },
    },
    defaultVariants: { orientation: "horizontal", size: "default", fullWidth: false },
  }
)

/** Joins buttons, inputs and text into one control. */
function ButtonGroup({
  className,
  orientation = "horizontal",
  size,
  fullWidth,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      data-size={size}
      className={cn(buttonGroupVariants({ orientation, size, fullWidth }), className)}
      {...props}
    />
  )
}

/** A label or unit inside a group. */
function ButtonGroupText(props: PartProps<"div">) {
  return usePart(
    "div",
    {
      slot: "button-group-text",
      className:
        "hstack gap-2 rounded-lg border bg-muted px-2.5 text-sm font-medium icons-16 [&_svg]:pointer-events-none",
    },
    props
  )
}

/** A line between two filled buttons, which have no border of their own. Two blue ones that touch draw it by themselves. */
function ButtonGroupSeparator({
  orientation = "vertical",
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation}
      className={cn("relative self-stretch bg-input", orientation === "horizontal" && "w-auto", className)}
      {...props}
    />
  )
}

export { ButtonGroup, ButtonGroupSeparator, ButtonGroupText, buttonGroupVariants }
