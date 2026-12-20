"use client"

import * as React from "react"
import { Clock01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { menuItem } from "@/lib/styles"
import { cn } from "@/lib/utils"

const pad = (value: number) => String(value).padStart(2, "0")
const write = (minutes: number) => `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`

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
  const hour = Math.floor(minutes / 60)
  return `${hour % 12 || 12}:${pad(minutes % 60)} ${hour < 12 ? "AM" : "PM"}`
}

/**
 * A time people type or pick. Values are "09:30" whatever the display.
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
  placeholder = hourCycle === 24 ? "09:00" : "9:00 AM",
  size,
  variant,
  disabled,
  browseLabel = "Show times",
  hourLabel = "Hour",
  minuteLabel = "Minute",
  footer,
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
    min?: string
    max?: string
    /** Where the list opens while the field is empty. */
    openAt?: string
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
  const field = React.useRef<HTMLDivElement>(null)
  const chosen = readTime(value)
  const [low, high] = [readTime(min) ?? 0, readTime(max) ?? 1439]
  const allowed = (time: number) => time >= low && time <= high

  const commit = () => {
    if (draft === null) return
    const time = readTime(draft)
    if (draft.trim() === "") onValueChange("")
    else if (time !== null && allowed(time)) onValueChange(write(time))
    setDraft(null)
  }
  const pick = (time: number, close = true) => {
    onValueChange(write(time))
    setDraft(null)
    if (close) setOpen(false)
  }
  const times = Array.from({ length: Math.ceil(1440 / step) }, (_, index) => index * step).filter(allowed)
  const start = chosen ?? readTime(openAt) ?? low
  const hours = [...new Set(times.map((time) => Math.floor(time / 60)))]
  const minutes = Array.from({ length: Math.max(1, Math.floor(60 / step)) }, (_, index) => index * step)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <InputGroup ref={field} data-slot="time-picker" size={size} variant={variant} className={className}>
        <InputGroupInput
          inputMode={hourCycle === 24 ? "numeric" : undefined}
          placeholder={placeholder}
          disabled={disabled}
          value={draft ?? (chosen === null ? "" : showTime(chosen, hourCycle))}
          onChange={(event) => setDraft(event.target.value)}
          onFocus={(event) => event.target.select()}
          onBlur={commit}
          onKeyDown={(event) => {
            if (event.key === "Enter") commit()
            if (event.key === "ArrowDown") {
              event.preventDefault()
              commit()
              setOpen(true)
            }
          }}
          {...props}
        />
        <InputGroupAddon align="inline-end">
          <PopoverTrigger
            disabled={disabled}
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
              start={times.reduce(
                (best, time) => (Math.abs(time - start) < Math.abs(best - start) ? time : best),
                times[0]
              )}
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
                selected={chosen === null ? null : Math.floor(chosen / 60)}
                start={Math.floor(start / 60)}
                onPick={(hour) => pick(Math.max(low, hour * 60 + ((chosen ?? 0) % 60)), false)}
              />
              <TimeColumn
                label={minuteLabel}
                options={minutes.map((minute) => ({ value: minute, label: pad(minute) }))}
                selected={chosen === null ? null : chosen % 60}
                start={start % 60}
                autoFocus={false}
                onPick={(minute) => pick(Math.floor(start / 60) * 60 + minute)}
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
