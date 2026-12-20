"use client"

import * as React from "react"
import { MinusSignIcon } from "@hugeicons/core-free-icons"
import { OTPInput, OTPInputContext } from "input-otp"

import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

/** A code from a message or an app. Behind the boxes lies one real field, so pasting and filling in work. */
function InputOTP({
  containerClassName,
  className,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  /** Classes for the row of boxes. `className` goes to the field behind them. */
  containerClassName?: string
}) {
  return (
    <OTPInput
      data-slot="input-otp"
      spellCheck={false}
      className={cn("disabled:cursor-not-allowed", className)}
      // A code is typed and read from left to right everywhere. On pages that run the other way it still sits at their start.
      containerClassName={cn(
        "group/otp hstack [direction:ltr] has-disabled:opacity-50 rtl:justify-end",
        containerClassName
      )}
      {...props}
    />
  )
}

/** Boxes in a row that share their borders. One wrong box makes the whole group red. */
function InputOTPGroup({ className, ...props }: Div) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn("flex has-aria-invalid:*:border-destructive has-aria-invalid:*:ring-(--wrong-glow)", className)}
      {...props}
    />
  )
}

/** One box. The line that blinks in it is drawn, because the real one is in the field behind. */
function InputOTPSlot({
  index,
  className,
  ...props
}: Div & {
  /** Which digit, from 0. */
  index: number
}) {
  const slot = React.use(OTPInputContext).slots[index]
  const active = slot?.isActive ?? false
  return (
    <div
      data-slot="input-otp-slot"
      data-active={active}
      className={cn(
        "relative grid size-8 place-items-center border border-l-0 border-input bg-control text-sm transition-all group-has-disabled/otp:bg-field-off first:rounded-l-lg first:border-l last:rounded-r-lg",
        active && "z-10 border-ring ring-3 ring-ring/30",
        className
      )}
      {...props}
    >
      {slot?.char}
      {slot?.hasFakeCaret && (
        <span className="pointer-events-none absolute h-4 w-px animate-caret-blink bg-foreground" />
      )}
    </div>
  )
}

/** The dash between two groups. */
function InputOTPSeparator(props: Div) {
  return (
    <div role="separator" data-slot="input-otp-separator" {...props}>
      <Icon icon={MinusSignIcon} className="size-4" />
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot }
