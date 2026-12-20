"use client"

import { Radio } from "@base-ui/react/radio"
import { RadioGroup as Base } from "@base-ui/react/radio-group"

import { focusRing, invalidRing, tickBox, validRing } from "@/lib/styles"
import { cn } from "@/lib/utils"

/** One of a few. Show two to five, all at once; for more take a select. */
function RadioGroup({ className, ...props }: Base.Props) {
  return <Base data-slot="radio-group" className={cn("grid w-full gap-2", className)} {...props} />
}

/** An 18px circle with a dot. It belongs to 14px text. */
function RadioGroupItem({ className, ...props }: Radio.Root.Props) {
  return (
    <Radio.Root
      data-slot="radio-group-item"
      className={cn(
        tickBox,
        "grid size-4.5 place-items-center rounded-full",
        "data-checked:border-interactive-solid data-checked:bg-interactive-solid data-checked:text-interactive-solid-foreground",
        focusRing,
        invalidRing,
        validRing,
        className
      )}
      {...props}
    >
      <Radio.Indicator data-slot="radio-group-indicator" className="size-2 rounded-full bg-current" />
    </Radio.Root>
  )
}

export { RadioGroup, RadioGroupItem }
