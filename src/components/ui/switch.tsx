"use client"

import { Switch as Base } from "@base-ui/react/switch"
import { cva, type VariantProps } from "class-variance-authority"

import { focusRing, invalidRing, validRing } from "@/lib/styles"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

const switchVariants = cva(
  [
    "group/switch peer hit-sides inline-hstack shrink-0 rounded-full border border-transparent p-px transition-colors duration-quick",
    "cursor-pointer aria-readonly:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50",
    "aria-invalid:data-checked:bg-destructive data-unchecked:bg-switch-off",
  ],
  {
    variants: {
      /** 12, 14, 16, 18, 20, 24 and 28px high. */
      size: {
        "3xs": "h-3 w-4.5 [--switch-travel:0.375rem] rtl:[--switch-travel:-0.375rem]",
        "2xs": "h-3.5 w-5.5 [--switch-travel:0.5rem] rtl:[--switch-travel:-0.5rem]",
        xs: "h-4 w-6 [--switch-travel:0.5rem] rtl:[--switch-travel:-0.5rem]",
        sm: "h-4.5 w-7 [--switch-travel:0.625rem] rtl:[--switch-travel:-0.625rem]",
        default: "h-5 w-8 [--switch-travel:0.75rem] rtl:[--switch-travel:-0.75rem]",
        lg: "h-6 w-10 [--switch-travel:1rem] rtl:[--switch-travel:-1rem]",
        xl: "h-7 w-12 [--switch-travel:1.25rem] rtl:[--switch-travel:-1.25rem]",
      },
      tone: {
        interactive: "data-checked:bg-interactive",
        neutral: "data-checked:bg-foreground",
        color: "data-checked:bg-hue-solid",
      },
    },
    defaultVariants: { size: "default", tone: "interactive" },
  }
)

const thumbSize = {
  "3xs": "size-2",
  "2xs": "size-2.5",
  xs: "size-3",
  sm: "size-3.5",
  default: "size-4",
  lg: "size-5",
  xl: "size-6",
} as const

export interface SwitchProps extends Omit<Base.Root.Props, "color">, Omit<VariantProps<typeof switchVariants>, "tone"> {
  /** `neutral` is black, and white in the dark, for a page where the blue is needed for something else. */
  tone?: "interactive" | "neutral"
  color?: Hue
}

/**
 * Takes effect at once. If a change needs saving, use a checkbox. 32 by 20px, or 28 by 18px in a menu or a popover.
 * The three smallest sizes are for pictures of an interface, not for people to hit.
 */
function Switch({ className, size, tone = "interactive", color, ...props }: SwitchProps) {
  const actual = size ?? "default"
  return (
    <Base.Root
      data-slot="switch"
      data-size={actual}
      className={cn(
        switchVariants({ size: actual, tone: color ? "color" : tone }),
        focusRing,
        invalidRing,
        validRing,
        color && `hue-${color}`,
        className
      )}
      {...props}
    >
      <Base.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block rounded-full bg-white shadow-sm transition-transform duration-medium ease-bounce-double group-data-checked/switch:translate-x-(--switch-travel) motion-reduce:transition-none",
          thumbSize[actual],
          tone === "neutral" && !color && "group-data-checked/switch:bg-background"
        )}
      />
    </Base.Root>
  )
}

export { Switch, switchVariants }
