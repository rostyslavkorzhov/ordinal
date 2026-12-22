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
import { cn } from "@/lib/utils"

export interface Unit {
  value: string
  label?: string
  /** How many of the smallest unit one of these is. With it, changing the unit converts the number. */
  factor?: number
  /** Decimals to keep after converting. */
  digits?: number
}

/** Without marks between the thousands. They would get in the way of whoever changes a digit. */
const writeNumber = (value: number | null, locale: Intl.LocalesArgument) =>
  value == null
    ? ""
    : new Intl.NumberFormat(locale, {
        useGrouping: false,
        maximumFractionDigits: 20,
        signDisplay: "negative",
      }).format(value)

/**
 * Reads the number at the start of a text, with the digits and marks of its language: "1,250.5 cm" in English,
 * "1.250,5 cm" in German. `rest` is what follows. A mark that does not fit ends up there too: "1,25" is 1 and ",25",
 * because nobody can say whether 1.25 or 125 is meant.
 */
function readNumber(text: string, locale: Intl.LocalesArgument) {
  const sample = new Intl.NumberFormat(locale, { useGrouping: true }).formatToParts(9876543210.5)
  const partsOf = (type: Intl.NumberFormatPartTypes) =>
    sample.filter((part) => part.type === type).map((part) => part.value)
  const digits = [...partsOf("integer").join("")].reverse()
  const groups = partsOf("group")
  const [group = ""] = groups
  const [decimal = "."] = partsOf("decimal")
  // A point or a comma that the language has no use for. People put it in either place.
  const free = [".", ","].filter((mark) => mark !== group && mark !== decimal).join("")

  const pattern = [
    // Spaces, and invisible signs that turn the direction of the line. A minus can also be a dash.
    String.raw`^[\s\p{Cf}]*([-+\u2212\u2013]?)[\s\p{Cf}]*`,
    // Thousands go by three, in India by two after the first three: 12,50,000. The mark between them stays the same.
    String.raw`([1-9]\d{0,2}(?<mark>[${group.replace("’", "’'")}${free}\s])`,
    String.raw`(?:\d{${groups.length > 3 ? "2,3" : "3"}}\k<mark>)*\d{3}(?!\d)|\d*)`,
    String.raw`(?:([${decimal}${free}])(\d*))?`,
    String.raw`[\s\p{Cf}]*(.*?)[\s\p{Cf}]*$`,
  ].join("")
  // Japanese and Chinese keyboards also write wide signs, such as １２．５.
  const narrow = text.replace(/[\uff01-\uff5e]/g, (sign) => sign.normalize("NFKC"))
  const plain = [...narrow].map((sign) => (digits.includes(sign) ? digits.indexOf(sign) : sign)).join("")
  const [, minus, whole, mark, point, fraction = "", rest] = new RegExp(pattern, "us").exec(plain)!

  // With a mark in either place "1.5" and "1.250,5" are certain. "1.250" is not, and "1.250.5" is no number.
  const unsure = free.includes(mark) && (point === mark || (!point && /^\d+\D\d+$/.test(whole)))
  const number = Number(`${minus && minus !== "+" ? "-" : ""}${whole.replace(/\D/g, "")}.${fraction}`)
  return { number: unsure || !Number.isFinite(number) ? null : number, rest }
}

/** "KG" is kg and "m2" is m², unless another unit is written nearly the same. */
function findUnit(name: string, units: Unit[]) {
  const namesOf = ({ value, label = value }: Unit) => [value, label]
  const plain = (text: string) => text.normalize("NFKC").toLowerCase()
  const close = units.filter((item) => namesOf(item).some((one) => plain(one) === plain(name)))
  return close.find((item) => namesOf(item).includes(name)) ?? (close.length === 1 ? close[0] : undefined)
}

/**
 * A number and its unit in one field. People can type "12 cm" and the unit follows. Arrow keys change the number.
 * It is read and written in the language of the browser, or of `locale`, as in a `NumberField`. What cannot be read for
 * certain stays as it was typed and is marked as wrong.
 */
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
  locale,
  onInvalidChange,
  unitLabel = "Unit",
  size,
  variant,
  name,
  disabled,
  readOnly,
  "aria-invalid": invalid,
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
    /** The language the number is read and written in, such as `"de"`. Without it, the one of the browser. */
    locale?: Intl.LocalesArgument
    /** `true` when what was typed cannot be read. The value is then still the one from before. */
    onInvalidChange?: (invalid: boolean) => void
    /** The name of the menu with the units. */
    unitLabel?: string
  }) {
  const [draft, setDraft] = React.useState<string | null>(null)
  const [wrong, setWrong] = React.useState(false)
  const limit = (next: number) => Math.min(max, Math.max(min, next))
  const round = (next: number, digits = 2) => Number(next.toFixed(digits))

  // A new value from outside wins over a text that cannot be read.
  const [seen, setSeen] = React.useState(value)
  if (!Object.is(value, seen)) {
    setSeen(value)
    if (wrong) {
      setDraft(null)
      setWrong(false)
    }
  }

  const tell = React.useEffectEvent((next: boolean) => onInvalidChange?.(next))
  React.useEffect(() => {
    if (!wrong) return
    tell(true)
    return () => tell(false)
  }, [wrong])

  /** The number and the unit in a text. Null when it is not certain what they are. */
  const read = (text: string): { number: number | null; unit: string } | null => {
    if (text.trim() === "") return { number: null, unit }
    const { number, rest } = readNumber(text, locale)
    const named = rest === "" ? unit : findUnit(rest, units)?.value
    return number === null || named === undefined ? null : { number, unit: named }
  }
  /** Takes over what was typed, and goes on from there with an arrow key. What cannot be read stays and is marked. */
  const commit = (steps = 0) => {
    if (draft === null && steps === 0) return true
    const typed = draft === null ? { number: value, unit } : read(draft)
    setWrong(typed === null)
    if (typed === null) return false
    const next = steps === 0 ? typed.number : round((typed.number ?? 0) + steps * step, 4)
    if (typed.unit !== unit) onUnitChange?.(typed.unit)
    onValueChange(next === null ? null : limit(next))
    setDraft(null)
    return true
  }
  const change = (next: string) => {
    const [from, to] = [unit, next].map((one) => units.find((item) => item.value === one))
    if (value !== null && from?.factor && to?.factor) {
      const converted = round((value * from.factor) / to.factor, to.digits ?? 2)
      // Still the same value, so a text that cannot be read stays where it is.
      setSeen(converted)
      onValueChange(converted)
    }
    onUnitChange?.(next)
  }
  const current = units.find((item) => item.value === unit)
  return (
    <InputGroup
      data-slot="unit-input"
      size={size}
      variant={variant}
      // After Enter the focus is still here, and its blue ring would cover the red edge.
      className={cn(wrong && "control-focus:border-destructive control-focus:ring-(--wrong-glow)", className)}
    >
      <InputGroupInput
        inputMode="decimal"
        autoComplete="off"
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={wrong || invalid}
        value={draft ?? writeNumber(value, locale)}
        onChange={(event) => {
          setDraft(event.target.value)
          if (wrong) setWrong(read(event.target.value) === null)
        }}
        onBlur={() => commit()}
        onKeyDown={(event) => {
          // A form around it must not go out with the number from before.
          if (event.key === "Enter" && !event.nativeEvent.isComposing && !commit()) event.preventDefault()
          const direction = { ArrowUp: 1, ArrowDown: -1 }[event.key]
          if (!direction || readOnly) return
          event.preventDefault()
          commit(direction * (event.shiftKey ? 10 : 1))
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
      {/* What people see follows their language, what a form sends does not. What cannot be read is not sent. */}
      {name && <input type="hidden" name={name} form={props.form} disabled={disabled || wrong} value={value ?? ""} />}
    </InputGroup>
  )
}

export { UnitInput }
