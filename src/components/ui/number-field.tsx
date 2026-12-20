"use client"

import * as React from "react"
import { NumberField as Base } from "@base-ui/react/number-field"
import { ArrowDown01Icon, ArrowUp01Icon, MinusSignIcon, PlusSignIcon } from "@hugeicons/core-free-icons"
import type { VariantProps } from "class-variance-authority"

import { AnimatedNumber } from "@/components/ui/animated-number"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { inputVariants } from "@/components/ui/input"
import { controlSize, fieldSurface } from "@/lib/styles"
import { cn } from "@/lib/utils"

/** The minus and the plus lie 2px inside the field, 18, 22, 26 and 30px wide. Their corners run parallel to its own. */
const stepSize = {
  xs: "size-4.5 rounded-2xs icons-12",
  sm: "size-5.5 rounded-sm icons-14",
  default: "size-6.5 rounded-md icons-16",
  lg: "size-7.5 rounded-md icons-16",
} as const

/** Covers the number and leaves the two buttons free. */
const rollStyle = {
  xs: "inset-x-5",
  sm: "inset-x-6",
  default: "inset-x-7",
  lg: "inset-x-8",
} as const

/**
 * A number with a minus and a plus in one field. People can also type it or use the arrow keys.
 * While the buttons are in use the number counts to its new value.
 */
function NumberField({
  className,
  variant = "outline",
  size,
  controls = "split",
  placeholder,
  decreaseLabel = "Decrease",
  increaseLabel = "Increase",
  "aria-label": ariaLabel,
  "aria-invalid": invalid,
  "aria-describedby": describedBy,
  ...props
}: Base.Root.Props &
  VariantProps<typeof inputVariants> & {
    /** `split` has a minus before the number and a plus after it. `stacked` adds two small arrows to a full-width field, `none` leaves them out. */
    controls?: "split" | "stacked" | "none"
    placeholder?: string
    /** The name of the minus. */
    decreaseLabel?: string
    /** The name of the plus. */
    increaseLabel?: string
  }) {
  const actual = size ?? "default"
  const [inner, setInner] = React.useState(props.defaultValue ?? null)
  const [rolling, setRolling] = React.useState(false)
  const value = props.value === undefined ? inner : props.value
  const format = new Intl.NumberFormat(props.locale, props.format).format
  const still = () => setRolling(false)
  // A press on a button moves the focus to the input. Until someone types there, it shows neither caret nor ring.
  const press = { onPointerDown: () => setRolling(true) }
  const split = controls === "split"
  const input = (
    <Base.Input
      data-slot="number-field-input"
      data-variant={variant}
      aria-label={ariaLabel}
      aria-invalid={invalid}
      aria-describedby={describedBy}
      placeholder={placeholder}
      onPointerDown={still}
      onKeyDown={still}
      onBlur={still}
      className={cn(
        inputVariants({ variant: split ? "inline" : variant, size: actual }),
        // The field around it is switched off, so the number must not be it once more.
        split && "h-full w-12 flex-auto text-center disabled:bg-transparent disabled:opacity-100",
        rolling && "text-transparent caret-transparent",
        controls === "stacked" && "pe-7"
      )}
    />
  )
  return (
    <Base.Root
      data-slot="number-field"
      className={cn("group/number-field", split ? "w-fit" : "w-full", className)}
      {...props}
      onValueChange={(next, details) => {
        props.onValueChange?.(next, details)
        if (!details.isCanceled) setInner(next)
      }}
    >
      {split ? (
        <Base.Group
          data-slot="number-stepper"
          className={cn(
            "relative hstack w-full border p-0.5 transition-colors",
            controlSize[actual],
            fieldSurface[variant ?? "outline"],
            !rolling &&
              "has-focus-visible:border-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/30 has-aria-invalid:ring-(--wrong-glow)",
            "has-aria-invalid:border-destructive data-disabled:bg-field-off data-disabled:opacity-50 data-disabled:[--pale:1]"
          )}
        >
          <Base.Decrement
            {...press}
            aria-label={decreaseLabel}
            render={<Button variant="muted" className={stepSize[actual]} />}
          >
            <Icon icon={MinusSignIcon} />
          </Base.Decrement>
          {input}
          <Base.Increment
            {...press}
            aria-label={increaseLabel}
            render={<Button variant="muted" className={stepSize[actual]} />}
          >
            <Icon icon={PlusSignIcon} />
          </Base.Increment>
          {rolling && value !== null && (
            <span
              aria-hidden
              className={cn("pointer-events-none absolute inset-y-0 centered overflow-hidden", rollStyle[actual])}
            >
              <AnimatedNumber value={value} format={format} duration={300} />
            </span>
          )}
        </Base.Group>
      ) : (
        <Base.Group className="relative flex w-full items-stretch">
          {input}
          {controls === "stacked" && (
            <span className="absolute inset-y-1 end-1 vstack w-5">
              <StackedStep as={Base.Increment} label={increaseLabel} className="rounded-t-xs">
                <Icon icon={ArrowUp01Icon} />
              </StackedStep>
              <StackedStep as={Base.Decrement} label={decreaseLabel} className="rounded-b-xs">
                <Icon icon={ArrowDown01Icon} />
              </StackedStep>
            </span>
          )}
        </Base.Group>
      )}
    </Base.Root>
  )
}

function StackedStep({
  as: Step,
  label,
  className,
  children,
}: {
  as: React.ComponentType<Base.Increment.Props>
  label: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <Step
      aria-label={label}
      className={cn(
        "inline-centered icons-12 min-h-0 flex-1 cursor-pointer text-muted-foreground focus-glow transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:z-10 disabled:pointer-events-none disabled:opacity-50",
        className
      )}
    >
      {children}
    </Step>
  )
}

export { NumberField }
