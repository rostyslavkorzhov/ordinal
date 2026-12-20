import { cva, type VariantProps } from "class-variance-authority"

import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

const countVariants = cva(
  "inline-centered border border-transparent text-xs leading-none font-medium tracking-tight tabular-nums",
  {
    variants: {
      variant: {
        default: "bg-interactive-solid text-interactive-solid-foreground",
        secondary: "bg-foreground/5 text-muted-foreground",
        destructive: "bg-destructive text-white",
        outline: "border-border text-muted-foreground",
        color: "bg-hue-fill font-semibold text-white",
        colorOutline: "border-hue-soft font-semibold text-hue-soft-foreground",
      },
      /** 16 or 18px high. */
      size: { sm: "h-4 min-w-4 rounded-2xs px-0.75", default: "h-4.5 min-w-4.5 rounded-xs px-1" },
      /** Pins the count to a corner of a `relative` parent, with a gap punched around it. */
      placement: {
        "top-start": "absolute start-0 top-0 -translate-x-1/2 -translate-y-1/2 ring-2 ring-ground rtl:translate-x-1/2",
        "top-end": "absolute end-0 top-0 translate-x-1/2 -translate-y-1/2 ring-2 ring-ground rtl:-translate-x-1/2",
        "bottom-start":
          "absolute start-0 bottom-0 -translate-x-1/2 translate-y-1/2 ring-2 ring-ground rtl:translate-x-1/2",
        "bottom-end": "absolute end-0 bottom-0 translate-x-1/2 translate-y-1/2 ring-2 ring-ground rtl:-translate-x-1/2",
      },
    },
    defaultVariants: { variant: "secondary", size: "default" },
  }
)

export interface CountProps
  extends
    Omit<React.ComponentProps<"span">, "children" | "color">,
    Omit<VariantProps<typeof countVariants>, "variant"> {
  /** `default` asks for attention, `secondary` only informs, `destructive` is urgent. */
  variant?: "default" | "secondary" | "destructive" | "outline"
  /** Filled with a hue, or only outlined in it with `variant="outline"`. */
  color?: Hue
  value: number
  /** Shows "99+" above this number. */
  max?: number
}

/** A number next to a label. It hides itself at zero unless you ask for it. */
function Count({
  className,
  variant = "secondary",
  size = "default",
  placement,
  color,
  value,
  max = 999,
  ...props
}: CountProps) {
  const look = color ? (variant === "outline" ? "colorOutline" : "color") : variant
  return (
    <span
      data-slot="count"
      data-variant={variant}
      data-size={size}
      className={cn(countVariants({ variant: look, size, placement }), color && `hue-${color}`, className)}
      {...props}
    >
      {value > max ? <bdi>{max}+</bdi> : value}
    </span>
  )
}

export { Count, countVariants }
