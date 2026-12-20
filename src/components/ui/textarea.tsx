import { cva, type VariantProps } from "class-variance-authority"

import { fieldSurface, focusRing, invalidRing, typable, validRing } from "@/lib/styles"
import { cn } from "@/lib/utils"

const textareaVariants = cva(
  [typable, "block field-sizing-content w-full disabled:cursor-not-allowed", focusRing, invalidRing, validRing],
  {
    variants: {
      /** The same looks as `Input`. */
      variant: {
        outline: fieldSurface.outline,
        base: fieldSurface.base,
        subtle: fieldSurface.subtle,
        ghost: fieldSurface.ghost,
        inline: fieldSurface.inline,
      },
      /** For 12 or 14px text. */
      size: {
        sm: "min-h-(--min-height,1.75rem) rounded-md px-2 py-1.25 text-xs",
        default:
          "min-h-(--min-height,2rem) rounded-lg px-2.5 py-2 text-sm data-[rows=1]:py-1.25 pointer-coarse:text-base",
      },
      /** `quiet` still resizes, without drawing the handle. */
      resizable: { true: "", false: "resize-none", quiet: "[&::-webkit-resizer]:invisible" },
    },
    compoundVariants: [{ variant: "inline", class: "min-h-0 rounded-none px-0 py-0" }],
    defaultVariants: { variant: "outline", size: "default", resizable: true },
  }
)

export interface TextareaProps
  extends Omit<React.ComponentProps<"textarea">, "size">, VariantProps<typeof textareaVariants> {
  /** Turns the border green. Say why under the field. */
  valid?: boolean
  /** Grows up to this many lines, then scrolls. */
  maxRows?: number
}

/** 20px per line at the default size, 16px at the small one, plus padding and borders. */
const height = (rows: number, small: boolean) =>
  `${(small ? rows * 16 + 12 : rows === 1 ? 32 : rows * 20 + 18) / 16}rem`

/** Grows with its content. `rows` sets the smallest height. */
function Textarea({
  className,
  variant = "outline",
  size = "default",
  resizable = true,
  rows = 3,
  maxRows,
  valid,
  style,
  ...props
}: TextareaProps) {
  const small = size === "sm"
  return (
    <textarea
      data-slot="textarea"
      data-variant={variant}
      data-size={size}
      data-rows={rows}
      data-valid={valid || undefined}
      rows={rows}
      style={
        {
          "--min-height": height(rows, small),
          "--max-height": maxRows && height(Math.max(rows, maxRows), small),
          ...style,
        } as React.CSSProperties
      }
      className={cn(
        textareaVariants({ variant, size, resizable }),
        maxRows && "max-h-(--max-height) overflow-y-auto",
        className
      )}
      {...props}
    />
  )
}

export { Textarea, textareaVariants }
