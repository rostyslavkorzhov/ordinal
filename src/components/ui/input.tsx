"use client"

import * as React from "react"
import { Input as Base } from "@base-ui/react/input"
import { Cancel01Icon } from "@hugeicons/core-free-icons"
import { cva, type VariantProps } from "class-variance-authority"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { controlSize, fieldSurface, focusRing, invalidRing, typable, validRing } from "@/lib/styles"
import { cn } from "@/lib/utils"

const inputVariants = cva(
  [
    typable,
    "w-full min-w-0 px-2.5 py-1.25 leading-5 disabled:pointer-events-none",
    focusRing,
    invalidRing,
    validRing,
    "file-button",
    // 16px text on touch screens stops iOS from zooming into the field.
    "pointer-coarse:text-base",
  ],
  {
    variants: {
      variant: {
        /** In forms. */
        outline: fieldSurface.outline,
        /** Grey, on a white page without other borders. */
        base: fieldSurface.base,
        /** A light grey fill without a border. */
        subtle: fieldSurface.subtle,
        /** Looks like text until somebody points at it. For fields inside a record. */
        ghost: fieldSurface.ghost,
        /** Only the text, without a height of its own. */
        inline: [fieldSurface.inline, "h-auto px-0 py-0"],
      },
      /** 24, 28, 32 and 36px high. */
      size: {
        xs: [controlSize.xs, "px-2 py-0.75 pointer-coarse:text-xs"],
        sm: [controlSize.sm, "px-2 pointer-coarse:text-xs"],
        default: controlSize.default,
        lg: controlSize.lg,
      },
    },
    compoundVariants: [{ variant: "inline", class: "h-auto rounded-none px-0 py-0" }],
    defaultVariants: { variant: "outline", size: "default" },
  }
)

export interface InputProps extends Omit<React.ComponentProps<"input">, "size">, VariantProps<typeof inputVariants> {
  /** Marks a checked, correct value with the success border. */
  valid?: boolean
}

/** Addresses and phone numbers read from left to right in every language. */
const latin = ["email", "tel", "url"]

/** One line of text. For several lines take a `Textarea`, for a number with steps a `NumberField`. */
function Input({ className, type, variant = "outline", size = "default", valid, ...props }: InputProps) {
  const address = latin.includes(type ?? "")
  return (
    <Base
      type={type}
      dir={address ? "ltr" : undefined}
      data-slot="input"
      data-variant={variant}
      data-valid={valid || undefined}
      className={cn(inputVariants({ variant, size }), address && "rtl:text-right", className)}
      {...props}
    />
  )
}

/** Four soft ellipses under every word: shift, width, height in px, opacity. */
const glowShapes = [
  [0, 0.8, 7, 22],
  [0.45, 0.55, 8, 18],
  [-0.4, 0.65, 6, 16],
  [0.15, 0.9, 5, 14],
] as const

/** A light in the shape of the words that were just cleared. */
function wordGlow(input: HTMLInputElement) {
  const style = getComputedStyle(input)
  const pen = document.createElement("canvas").getContext("2d")
  if (!pen) return undefined
  pen.font = style.font
  let x = parseFloat(style.paddingInlineStart)
  const layers: string[] = []
  for (const part of input.value.split(/(\s+)/).slice(0, 40)) {
    const width = pen.measureText(part).width
    const reach = 1.5 * Math.max(0.45 * width, 8)
    if (part.trim())
      for (const [shift, factor, height, opacity] of glowShapes) {
        const center = x + width / 2 + shift * reach
        const position = style.direction === "rtl" ? `calc(100% - ${center}px)` : `${center}px`
        layers.push(
          `radial-gradient(${reach * factor}px ${height}px at ${position} 50%, color-mix(in oklab, currentColor ${opacity}%, transparent), transparent)`
        )
      }
    x += width
  }
  return layers.join(",")
}

/** An input with a clear button that fades in once there is something to clear. The text dissolves when it goes. */
function ClearableInput({
  ref: given,
  className,
  value,
  onValueChange,
  clearLabel = "Clear",
  ...props
}: Omit<InputProps, "value" | "onChange" | "defaultValue"> & {
  value: string
  onValueChange: (value: string) => void
  /** The name of the cross. */
  clearLabel?: string
}) {
  const ref = React.useRef<HTMLInputElement>(null)
  React.useImperativeHandle(given, () => ref.current!, [])
  const [cleared, setCleared] = React.useState<{ text: string; glow?: string; key: number } | null>(null)
  const filled = value.length > 0
  const clear = () => {
    const input = ref.current
    if (input && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      setCleared({ text: value, glow: wordGlow(input), key: Date.now() })
    onValueChange("")
    input?.focus()
  }
  return (
    <span data-slot="input-clearable" className={cn("relative hstack w-full min-w-0", className)}>
      <Input
        ref={ref}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        className={cn("pe-8 rtl:pl-8", cleared && "placeholder:text-transparent")}
        {...props}
      />
      {cleared && (
        <span
          key={cleared.key}
          aria-hidden
          data-slot="input-clear-dissolve"
          onAnimationEnd={(event) => event.target === event.currentTarget.lastChild && setCleared(null)}
          className={cn(
            inputVariants({ variant: props.variant, size: props.size }),
            "pointer-events-none absolute inset-0 hstack overflow-hidden border-transparent bg-transparent pe-8 whitespace-pre"
          )}
        >
          <span className="animate-[dissolve-out_250ms_ease-in-out_forwards]">{cleared.text}</span>
          <span
            className="absolute inset-0 animate-[dissolve-glow_460ms_linear_40ms_forwards] text-foreground opacity-0 mix-blend-multiply dark:mix-blend-screen"
            style={{ backgroundImage: cleared.glow }}
          />
        </span>
      )}
      <Button
        variant="muted"
        size="icon-xs"
        data-slot="input-clear"
        data-visible={filled || undefined}
        inert={!filled}
        disabled={props.disabled}
        aria-label={clearLabel}
        onClick={clear}
        className="relative -ms-7 transition-opacity duration-fast ease-in-out not-data-visible:pointer-events-none not-data-visible:opacity-0"
      >
        <Icon icon={Cancel01Icon} />
      </Button>
    </span>
  )
}

export { ClearableInput, Input, inputVariants }
