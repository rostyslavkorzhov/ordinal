"use client"

import * as React from "react"
import { Clock01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { menuItem } from "@/lib/styles"
import { cn } from "@/lib/utils"

const pad = (value: number) => String(value).padStart(2, "0")
const hourOf = (minutes: number) => Math.floor(minutes / 60)
const write = (minutes: number) => `${pad(hourOf(minutes))}:${pad(minutes % 60)}`

/** Understands 9, 930, 9:30, 9.30, 9h30, 9:30 pm. Returns minutes after midnight. */
function readTime(text: string): number | null {
  const found = /^\s*(\d{1,2})(?:[:.h\s]?([0-5]\d))?\s*([ap])?\.?m?\.?\s*$/i.exec(text)
  if (!found) return null
  let hour = Number(found[1])
  const half = found[3]?.toLowerCase()
  if (half && (hour < 1 || hour > 12)) return null
  if (half === "p" && hour < 12) hour += 12
  if (half === "a" && hour === 12) hour = 0
  return hour > 23 ? null : hour * 60 + Number(found[2] ?? 0)
}

function showTime(minutes: number, cycle: 12 | 24) {
  if (cycle === 24) return write(minutes)
  const hour = hourOf(minutes)
  return `${hour % 12 || 12}:${pad(minutes % 60)} ${hour < 12 ? "AM" : "PM"}`
}

/**
 * A time people type or pick. Values are "09:30" whatever the display. What cannot be read, or lies outside of `min` and
 * `max`, stays as it was typed and is marked as wrong.
 * `appearance="list"` offers every `step` minutes, `columns` splits hours and minutes.
 */
function TimePicker({
  className,
  value,
  onValueChange,
  step = 30,
  hourCycle = 24,
  appearance = "list",
  min = "00:00",
  max = "23:59",
  openAt = "08:00",
  onInvalidChange,
  placeholder = hourCycle === 24 ? "09:00" : "9:00 AM",
  size,
  variant,
  name,
  disabled,
  readOnly,
  browseLabel = "Show times",
  hourLabel = "Hour",
  minuteLabel = "Minute",
  footer,
  "aria-invalid": invalid,
  ...props
}: Omit<
  React.ComponentProps<typeof InputGroupInput>,
  "value" | "onChange" | "min" | "max" | "step" | "size" | "variant"
> &
  Pick<React.ComponentProps<typeof InputGroup>, "size" | "variant"> & {
    value: string
    onValueChange: (value: string) => void
    step?: number
    /** 12 writes 2:05 PM, 24 writes 14:05. */
    hourCycle?: 12 | 24
    appearance?: "list" | "columns"
    /** The earliest time that can be typed or picked. */
    min?: string
    /** The latest time that can be typed or picked. */
    max?: string
    /** Where the list opens while the field is empty. */
    openAt?: string
    /**
     * `true` when what was typed cannot be read. The value is then still the one from before. The same goes for a time
     * outside of `min` and `max`.
     */
    onInvalidChange?: (invalid: boolean) => void
    /** The name of the button with the clock. */
    browseLabel?: string
    /** The name of the first column. */
    hourLabel?: string
    /** The name of the second column. */
    minuteLabel?: string
    footer?: React.ReactNode
  }) {
  const [open, setOpen] = React.useState(false)
  const [draft, setDraft] = React.useState<string | null>(null)
  const [refused, setRefused] = React.useState(false)
  const field = React.useRef<HTMLDivElement>(null)
  const chosen = readTime(value)
  const [low, high] = [readTime(min) ?? 0, readTime(max) ?? 1439]
  const allowed = (time: number) => time >= low && time <= high

  /** The value in a text. Null when it cannot be read, or when the time is not allowed. */
  const read = (text: string) => {
    if (text.trim() === "") return ""
    const time = readTime(text)
    return time !== null && allowed(time) ? write(time) : null
  }
  const typed = draft === null ? null : read(draft)
  const wrong = refused && typed === null

  // A new value from outside wins over a text that cannot be read.
  const [seen, setSeen] = React.useState(value)
  if (value !== seen) {
    setSeen(value)
    if (refused) {
      setDraft(null)
      setRefused(false)
    }
  }

  const tell = React.useEffectEvent((next: boolean) => onInvalidChange?.(next))
  React.useEffect(() => {
    if (!wrong) return
    tell(true)
    return () => tell(false)
  }, [wrong])

  // The limits can move and let it in: an end is too early only until its start is changed.
  const retry = React.useEffectEvent(() => {
    if (refused && typed !== null) onValueChange(typed)
  })
  React.useEffect(() => retry(), [min, max])

  /** Takes over what was typed. What cannot be read stays and is marked. */
  const commit = () => {
    if (draft === null) return true
    setRefused(typed === null)
    if (typed === null) return false
    onValueChange(typed)
    setDraft(null)
    return true
  }
  const pick = (time: number, close = true) => {
    onValueChange(write(time))
    setDraft(null)
    setRefused(false)
    if (close) setOpen(false)
  }
  const times = Array.from({ length: Math.ceil(1440 / step) }, (_, index) => index * step).filter(allowed)
  const timesIn = (hour: number) => times.filter((time) => hourOf(time) === hour)
  /** What the list offers closest to a time. */
  const closest = (time: number, offered = times) =>
    offered.reduce((best, one) => (Math.abs(one - time) < Math.abs(best - time) ? one : best), offered[0])
  const start = closest(chosen ?? readTime(openAt) ?? low)
  const hours = [...new Set(times.map(hourOf))]
  // The hour whose minutes are on offer: the one of the value, if the list has it.
  const openHour = chosen !== null && hours.includes(hourOf(chosen)) ? hourOf(chosen) : hourOf(start)
  const minutes = timesIn(openHour).map((time) => time % 60)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <InputGroup ref={field} data-slot="time-picker" size={size} variant={variant} className={className}>
        <InputGroupInput
          inputMode={hourCycle === 24 ? "numeric" : undefined}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={wrong || invalid}
          value={draft ?? (chosen === null ? "" : showTime(chosen, hourCycle))}
          onChange={(event) => {
            setDraft(event.target.value)
            setRefused(wrong && read(event.target.value) === null)
          }}
          onFocus={(event) => event.target.select()}
          onBlur={commit}
          onKeyDown={(event) => {
            // A form around it must not go out with the time from before.
            if (event.key === "Enter" && !event.nativeEvent.isComposing && !commit()) event.preventDefault()
            if (event.key === "ArrowDown" && !readOnly) {
              event.preventDefault()
              commit()
              setOpen(true)
            }
          }}
          {...props}
        />
        <InputGroupAddon align="inline-end">
          <PopoverTrigger
            disabled={disabled || readOnly}
            aria-label={browseLabel}
            render={
              <InputGroupButton
                data-slot="time-picker-trigger"
                size="icon-xs"
                className="text-muted-foreground [--surface-active:var(--accent)] [--surface-hover-foreground:var(--accent-foreground)] [--surface-hover:var(--accent)]"
              />
            }
          >
            <Icon icon={Clock01Icon} />
          </PopoverTrigger>
        </InputGroupAddon>
        {/* People see "2:05 PM", a form sends "14:05". What cannot be read is not sent. */}
        {name && <input type="hidden" name={name} form={props.form} disabled={disabled || wrong} value={value} />}
      </InputGroup>
      <PopoverContent
        variant="flush"
        align="start"
        anchor={field}
        className={appearance === "list" ? "w-(--anchor-width) min-w-32" : "w-auto"}
      >
        <div className="flex h-56 min-h-0 flex-row">
          {appearance === "list" ? (
            <TimeColumn
              label={browseLabel}
              options={times.map((time) => ({ value: time, label: showTime(time, hourCycle) }))}
              selected={chosen}
              start={start}
              onPick={(time) => pick(time)}
              className="flex-1"
            />
          ) : (
            <>
              <TimeColumn
                label={hourLabel}
                options={hours.map((hour) => ({
                  value: hour,
                  label: hourCycle === 24 ? pad(hour) : `${hour % 12 || 12} ${hour < 12 ? "AM" : "PM"}`,
                }))}
                selected={chosen === null ? null : hourOf(chosen)}
                start={openHour}
                onPick={(hour) => {
                  // The minutes stay, unless the limits leave them out in this hour.
                  const same = hour * 60 + ((chosen ?? 0) % 60)
                  pick(allowed(same) ? same : closest(same, timesIn(hour)), false)
                }}
              />
              <TimeColumn
                // The first and the last hour can offer fewer minutes. With other ones, it starts anew at the chosen one.
                key={minutes.join()}
                label={minuteLabel}
                options={minutes.map((minute) => ({ value: minute, label: pad(minute) }))}
                selected={chosen !== null && hourOf(chosen) === openHour ? chosen % 60 : null}
                start={closest(chosen ?? start, timesIn(openHour)) % 60}
                autoFocus={false}
                onPick={(minute) => pick(openHour * 60 + minute)}
                className="border-s border-popover-border"
              />
            </>
          )}
        </div>
        {footer && <div className="border-t border-popover-border p-2 small-print">{footer}</div>}
      </PopoverContent>
    </Popover>
  )
}

function TimeColumn({
  className,
  label,
  options,
  selected,
  start,
  onPick,
  autoFocus = true,
}: {
  className?: string
  label: string
  options: { value: number; label: string }[]
  selected: number | null
  start: number
  onPick: (value: number) => void
  autoFocus?: boolean
}) {
  const list = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const row = list.current?.querySelector<HTMLElement>("[tabindex='0']")
    row?.scrollIntoView({ block: "center" })
    if (autoFocus) row?.focus({ preventScroll: true })
  }, [autoFocus])
  return (
    <div
      ref={list}
      role="listbox"
      aria-label={label}
      className={cn(
        "min-w-18 [scrollbar-width:thin] [scrollbar-color:var(--popover-border)_transparent] overflow-y-auto overscroll-contain p-1",
        className
      )}
      onKeyDown={(event) => {
        const rows = [...event.currentTarget.querySelectorAll<HTMLElement>("[role=option]")]
        const at = rows.indexOf(document.activeElement as HTMLElement)
        const next = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: rows.length - 1 }[event.key]
        if (next === undefined) return
        event.preventDefault()
        rows[Math.min(rows.length - 1, Math.max(0, next))]?.focus()
      }}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="option"
          aria-selected={option.value === selected}
          tabIndex={option.value === start ? 0 : -1}
          onClick={() => onPick(option.value)}
          className={cn(menuItem, "w-full justify-between hover:bg-accent hover:text-accent-foreground")}
        >
          {option.label}
          {option.value === selected && <Icon icon={Tick02Icon} />}
        </button>
      ))}
    </div>
  )
}

export { TimePicker }
