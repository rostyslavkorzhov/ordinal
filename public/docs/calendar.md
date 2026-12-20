# Calendar

Picks one day or a range.

```tsx
import { Calendar, CalendarDayButton } from "ordinalui/calendar"
```

## Do

- Let people type the date as well when they know it. Put the calendar into a popover next to the field.

## Avoid

- Dates far away, such as a birthday. Use `captionLayout="dropdown"` or a plain field.

## Keyboard

| Keys | What they do |
| --- | --- |
| `←` `→` | The day before and after. |
| `↑` `↓` | The week before and after. |
| `Page Up` `Page Down` | The month before and after. With Shift, the year. |
| `Home` `End` | Start and end of the week. |
| `Enter` `Space` | Picks the day. |

## Parts

- `Calendar`: A month of days. While `loading`, the days are pale and cannot be picked, so the size never jumps. Takes everything `DayPicker` takes.
- `CalendarDayButton`: Takes everything `DayButton` takes.

### Calendar

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `captionLayout` | `"label" \| "dropdown" \| "dropdown-months" \| "dropdown-years"` | `"label"` | The month as a title or as menus. |
| `labels` | `Partial<Labels>` |  | The words inside, for other languages. |
| `locale` | `Partial<DayPickerLocale>` |  | The language of dates and numbers, such as `"de"`. |
| `weekStartsOn` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `locale ? undefined : 1` | The index of the first day of the week (0 - Sunday). Overrides the locale's default. 0 is Sunday, 1 Monday. Monday unless the `locale` says otherwise, as in the other calendars. |
| `buttonVariant` | `"link" \| "default" \| "outline" \| "subtle" \| "secondary" \| "glass" \| "destructive" \| "ghost" \| "muted"` | `"ghost"` | The look of the two arrows. |
| `loading` | `boolean` | `false` |  |

## Samples

### One day, or a range

A range needs two clicks; the days between them fill while the pointer moves.

```tsx
"use client"

import * as React from "react"
import type { DateRange } from "react-day-picker"
import { Calendar } from "ordinalui/calendar"

export function CalendarModesExample() {
  const [day, setDay] = React.useState<Date | undefined>(new Date(2026, 8, 18))
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: new Date(2026, 8, 7),
    to: new Date(2026, 8, 11),
  })
  return (
    <div className="flex flex-wrap gap-6">
      <Calendar mode="single" defaultMonth={day} selected={day} onSelect={setDay} className="rounded-xl border" />
      <Calendar
        mode="range"
        defaultMonth={range?.from}
        selected={range}
        onSelect={setRange}
        className="rounded-xl border"
      />
    </div>
  )
}
```

### Date picker

A button that looks like a field, with the calendar in a popover.

```tsx
"use client"

import * as React from "react"
import { Calendar03Icon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { Calendar } from "ordinalui/calendar"
import { Field, FieldLabel } from "ordinalui/field"
import { Icon } from "ordinalui/icon"
import { Popover, PopoverContent, PopoverTrigger } from "ordinalui/popover"

export function CalendarPickerExample() {
  const [open, setOpen] = React.useState(false)
  const [day, setDay] = React.useState<Date | undefined>(new Date(2026, 8, 18))
  return (
    <Field className="max-w-56">
      <FieldLabel htmlFor="c-due">Due date</FieldLabel>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button id="c-due" variant="outline" className="justify-between font-normal" />}>
          {day ? day.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long" }) : "Choose a day"}
          <Icon icon={Calendar03Icon} className="text-muted-foreground" />
        </PopoverTrigger>
        <PopoverContent align="start" className="w-auto p-1">
          <Calendar
            mode="single"
            defaultMonth={day}
            selected={day}
            onSelect={(next) => {
              setDay(next)
              setOpen(false)
            }}
          />
        </PopoverContent>
      </Popover>
    </Field>
  )
}
```

### Loading

The days are pale and cannot be picked yet, so the size never jumps.

```tsx
"use client"

import { Calendar } from "ordinalui/calendar"

export function CalendarLoadingExample() {
  return (
    <div className="w-fit rounded-lg border p-1">
      <Calendar mode="single" loading defaultMonth={new Date(2026, 8, 1)} />
    </div>
  )
}
```
