"use client"

import * as React from "react"
import { ArrowDown01Icon } from "@hugeicons/core-free-icons"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Icon } from "@/components/ui/icon"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"

export interface Unit {
  value: string
  label?: string
  /** How many of the smallest unit one of these is. With it, changing the unit converts the number. */
  factor?: number
  /** Decimals to keep after converting. */
  digits?: number
}

/** A number and its unit in one field. People can type "12 cm" and the unit follows. Arrow keys change the number. */
function UnitInput({
  className,
  value,
  onValueChange,
  unit,
  onUnitChange,
  units,
  step = 1,
  min = -Infinity,
  max = Infinity,
  unitLabel = "Unit",
  size,
  variant,
  disabled,
  readOnly,
  ...props
}: Omit<
  React.ComponentProps<typeof InputGroupInput>,
  "value" | "onChange" | "step" | "min" | "max" | "size" | "variant"
> &
  Pick<React.ComponentProps<typeof InputGroup>, "size" | "variant"> & {
    value: number | null
    onValueChange: (value: number | null) => void
    /** The unit that is chosen. */
    unit: string
    onUnitChange?: (unit: string) => void
    /** The units, with the factor that turns one into another. */
    units: Unit[]
    /** How far an arrow key changes the number. */
    step?: number
    min?: number
    max?: number
    /** The name of the menu with the units. */
    unitLabel?: string
  }) {
  const [draft, setDraft] = React.useState<string | null>(null)
  const limit = (next: number) => Math.min(max, Math.max(min, next))
  const round = (next: number, digits = 2) => Number(next.toFixed(digits))

  const commit = () => {
    if (draft === null) return
    const found = /^\s*(-?[\d.,]+)\s*([^\d\s]*)\s*$/.exec(draft)
    if (draft.trim() === "") onValueChange(null)
    if (found) {
      const number = Number(found[1].replace(",", "."))
      const typed = units.find((item) => item.value === found[2] || item.label === found[2])
      if (typed && typed.value !== unit) onUnitChange?.(typed.value)
      if (!Number.isNaN(number)) onValueChange(limit(number))
    }
    setDraft(null)
  }
  const change = (next: string) => {
    const [from, to] = [unit, next].map((name) => units.find((item) => item.value === name))
    if (value !== null && from?.factor && to?.factor)
      onValueChange(round((value * from.factor) / to.factor, to.digits ?? 2))
    onUnitChange?.(next)
  }
  const current = units.find((item) => item.value === unit)
  return (
    <InputGroup data-slot="unit-input" size={size} variant={variant} className={className}>
      <InputGroupInput
        inputMode="decimal"
        autoComplete="off"
        disabled={disabled}
        readOnly={readOnly}
        value={draft ?? value ?? ""}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === "Enter") commit()
          const direction = { ArrowUp: 1, ArrowDown: -1 }[event.key]
          if (!direction || readOnly) return
          event.preventDefault()
          setDraft(null)
          onValueChange(limit(round((value ?? 0) + direction * step * (event.shiftKey ? 10 : 1), 4)))
        }}
        {...props}
      />
      <InputGroupAddon align="inline-end">
        {units.length > 1 && !readOnly ? (
          <DropdownMenu>
            <DropdownMenuTrigger
              disabled={disabled}
              aria-label={`${unitLabel}: ${current?.label ?? unit}`}
              render={<InputGroupButton data-slot="unit-input-unit" className="gap-0.5 pe-1 text-muted-foreground" />}
            >
              {current?.label ?? unit}
              <Icon icon={ArrowDown01Icon} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-24">
              <DropdownMenuRadioGroup value={unit} onValueChange={change}>
                {units.map((item) => (
                  <DropdownMenuRadioItem key={item.value} value={item.value} closeOnClick>
                    {item.label ?? item.value}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <InputGroupText data-slot="unit-input-unit">{current?.label ?? unit}</InputGroupText>
        )}
      </InputGroupAddon>
    </InputGroup>
  )
}

export { UnitInput }
