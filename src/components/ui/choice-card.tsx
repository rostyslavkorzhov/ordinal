"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * A whole card as one checkbox or radio. Put the control in `control` and the card follows its state:
 * the focus ring and the selected border move to the card's edge.
 */
function ChoiceCard({
  className,
  control,
  icon,
  title,
  description,
  children,
  ...props
}: Omit<React.ComponentProps<"label">, "title"> & {
  control: React.ReactNode
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <label
      data-slot="choice-card"
      className={cn(
        "group/choice-card flex w-full cursor-pointer items-start gap-2.5 rounded-xl border border-border bg-background p-3 text-sm transition-[color,background-color,border-color,box-shadow] duration-quick hover:bg-muted/50 has-focus-visible:border-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/30 has-data-checked:border-interactive-solid has-data-checked:bg-interactive-soft has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      {icon && (
        <span
          data-slot="choice-card-glyph"
          className="centered icons-16 size-8 shrink-0 rounded-md bg-muted text-muted-foreground group-has-data-checked/choice-card:bg-interactive-soft group-has-data-checked/choice-card:text-interactive-strong-foreground"
        >
          {icon}
        </span>
      )}
      <span className="vstack take-rest gap-0.5">
        <span className="font-medium">{title}</span>
        {description && <span className="small-print">{description}</span>}
        {children}
      </span>
      <span
        data-slot="choice-card-control"
        className="flex shrink-0 *:focus-visible:ring-0 *:data-[slot=checkbox]:data-disabled:opacity-100 *:data-[slot=radio-group-item]:data-disabled:opacity-100"
      >
        {control}
      </span>
    </label>
  )
}

export { ChoiceCard }
