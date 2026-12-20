"use client"

import { Checkbox as Base } from "@base-ui/react/checkbox"
import { CheckboxGroup as BaseGroup } from "@base-ui/react/checkbox-group"
import { MinusSignIcon, Tick02Icon } from "@hugeicons/core-free-icons"
import { cva, type VariantProps } from "class-variance-authority"

import { Icon } from "@/components/ui/icon"
import { focusRing, invalidRing, tickBox, validRing } from "@/lib/styles"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

const checkboxVariants = cva(
  [
    tickBox,
    // At this size only the keyword gives a corner that still reads as a square with soft corners.
    "group/checkbox centered [corner-shape:squircle] aria-readonly:cursor-default",
  ],
  {
    variants: {
      variant: {
        default: "chosen:border-interactive-solid chosen:bg-interactive-solid chosen:text-interactive-solid-foreground",
        /** Only the tick, without a box. For rows that are a surface of their own. */
        ghost: "border-transparent bg-transparent",
        /** Filled with the hue in `color`. For lists where the box repeats the colour of what it switches on. */
        color:
          "data-indeterminate:border-transparent data-indeterminate:bg-hue-solid data-indeterminate:text-background data-checked:border-transparent data-checked:bg-hue-solid data-checked:text-background",
      },
      /** 12, 14, 16, 18, 20 and 24px. The default belongs to 14px text. */
      size: {
        "2xs": "size-3 rounded-2xs [&_svg]:size-2",
        xs: "icons-10 size-3.5 rounded-2xs",
        sm: "icons-10 size-4 rounded-xs",
        default: "icons-12 size-4.5 rounded-sm",
        lg: "icons-14 size-5 rounded-sm",
        xl: "icons-18 size-6 rounded-md",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

export interface CheckboxProps
  extends Omit<Base.Root.Props, "color">, Omit<VariantProps<typeof checkboxVariants>, "variant"> {
  /** `ghost` shows only the tick, for lists where a box in every row is too much. */
  variant?: "default" | "ghost"
  color?: Hue
  /** Strikes the label of the same `Field` through once this is ticked. For to-dos. */
  strike?: boolean
}

function Checkbox({ className, variant = "default", size = "default", color, strike, ...props }: CheckboxProps) {
  return (
    <Base.Root
      data-slot="checkbox"
      data-size={size}
      data-strike={strike || undefined}
      className={cn(
        checkboxVariants({ variant: color ? "color" : variant, size }),
        focusRing,
        invalidRing,
        validRing,
        color && `hue-${color}`,
        className
      )}
      {...props}
    >
      <Base.Indicator
        data-slot="checkbox-indicator"
        keepMounted
        className="grid place-content-center text-current [--icon-stroke:4px] *:opacity-0 *:transition-opacity *:duration-quick *:ease-out *:[grid-area:1/1] group-data-[size=xl]/checkbox:[--icon-stroke:2.75px]"
      >
        <Icon icon={Tick02Icon} className="group-data-checked/checkbox:opacity-100" />
        <Icon icon={MinusSignIcon} className="group-data-indeterminate/checkbox:opacity-100" />
      </Base.Indicator>
    </Base.Root>
  )
}

/** Shares one value across checkboxes, and gives you a "select all" parent for free. */
function CheckboxGroup({ className, ...props }: BaseGroup.Props) {
  return <BaseGroup data-slot="checkbox-group" className={cn("vstack gap-3", className)} {...props} />
}

export { Checkbox, CheckboxGroup, checkboxVariants }
