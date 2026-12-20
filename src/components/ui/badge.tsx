import { cva, type VariantProps } from "class-variance-authority"

import { usePart, type PartProps } from "@/hooks/use-part"
import { focusRing } from "@/lib/styles"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

const badge = cva(
  [
    "inline-hstack w-fit max-w-full shrink-0 gap-1 overflow-hidden border border-transparent font-medium whitespace-nowrap transition-colors",
    focusRing,
  ],
  {
    variants: {
      variant: {
        /** A soft ground, in grey or in a `color`. */
        default: "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
        /** One step darker, for a label on a grey ground. */
        strong: "bg-secondary-strong text-secondary-foreground [a]:hover:bg-secondary-strong/80",
        /** The full colour with white words. For the one label on a page that people must not miss. */
        solid: "bg-primary text-primary-foreground [a]:hover:bg-primary-hover",
        destructive:
          "bg-destructive-soft text-destructive focus-visible:border-destructive focus-visible:ring-(--wrong-glow) [a]:hover:bg-destructive-soft-hover",
        success: "bg-success text-success-foreground",
        warning: "bg-warning text-warning-foreground",
        outline: "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
        ghost: "hover:bg-(--surface-hover) hover:text-muted-foreground",
        link: "text-interactive-foreground underline-offset-4 hover:underline",
      },
      /** 20px, or 16px next to small text. */
      size: {
        default:
          "icons-12 h-5 rounded-sm px-1.5 text-2xs has-data-[icon=inline-end]:pe-1 has-data-[icon=inline-start]:ps-1",
        sm: "icons-10 h-4 rounded-xs px-1 text-3xs has-data-[icon=inline-end]:pe-0.75 has-data-[icon=inline-start]:ps-0.75",
      },
      colored: { true: "", false: "" },
    },
    compoundVariants: [
      { colored: true, variant: "solid", class: "bg-hue-fill text-white [a]:hover:bg-hue-solid-strong" },
      { colored: true, variant: "strong", class: "bg-hue-tint text-hue-tint-foreground [a]:hover:bg-hue-tint-hover" },
      {
        colored: true,
        variant: "default",
        class: "bg-hue-soft text-hue-soft-foreground [a]:hover:bg-hue-soft-hover",
      },
      {
        colored: true,
        variant: "outline",
        class: "border-hue-soft text-hue-soft-foreground [a]:hover:bg-hue-soft-hover",
      },
      {
        colored: true,
        variant: "ghost",
        class: "text-hue-soft-foreground hover:bg-hue-soft-hover hover:text-hue-soft-foreground",
      },
      { colored: true, variant: "link", class: "text-hue-soft-foreground" },
    ],
    defaultVariants: { variant: "default", size: "default", colored: false },
  }
)

/** States what something is: its corners say that nobody can change it here. A value that can be changed is a Chip. */
function Badge({
  variant = "default",
  size = "default",
  color,
  ...props
}: PartProps<"span"> & Omit<VariantProps<typeof badge>, "colored"> & { color?: Hue }) {
  return usePart(
    "span",
    {
      slot: "badge",
      "data-variant": variant,
      "data-size": size,
      className: cn(badge({ variant, size, colored: color !== undefined }), color && `hue-${color}`),
    },
    props
  )
}

export { Badge }
