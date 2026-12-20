import { Toggle as Base } from "@base-ui/react/toggle"
import { cva, type VariantProps } from "class-variance-authority"

import { actionSurface, controlSize, focusRing, invalidRing, pressable } from "@/lib/styles"
import { cn } from "@/lib/utils"

/** Also used by ToggleGroup, whose items look the same until they touch. */
const toggleVariants = cva([pressable, "gap-1", invalidRing], {
  variants: {
    /** `outline` has a border, for a toggle that stands alone. */
    variant: {
      default: [
        actionSurface.ghost,
        "focus-glow",
        "aria-pressed:bg-(--surface-active) aria-pressed:text-(--surface-hover-foreground)",
      ],
      outline: [actionSurface.outline, focusRing, "border aria-pressed:bg-muted"],
    },
    /** 24, 28, 32 and 36px high. */
    size: {
      xs: [controlSize.xs, "min-w-6 px-1"],
      sm: [controlSize.sm, "min-w-7 px-1.5"],
      default: [controlSize.default, "min-w-8 px-2"],
      lg: [controlSize.lg, "min-w-9 px-2.5"],
    },
  },
})

export interface ToggleProps extends Base.Props, VariantProps<typeof toggleVariants> {}

/** A button that stays on until pressed again. */
function Toggle({ variant = "default", size = "default", className, ...props }: ToggleProps) {
  return (
    <Base
      data-slot="toggle"
      data-variant={variant}
      data-size={size}
      className={cn(toggleVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
