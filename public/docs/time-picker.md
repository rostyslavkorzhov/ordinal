# Time picker

A time from a list, or hours and minutes in two columns.

```tsx
import { TimePicker } from "ordinalui/time-picker"
```

## Do

- Let people type. "8:30", "8.30" and "8" all work.
- Use `min`, `max` and `step` for opening hours. The list offers nothing else, and a typed time outside of `min` and `max` is marked like one that cannot be read.
- Set `invalid` on the field and show a `FieldError` while `onInvalidChange` says `true`. The value is still the one from before, so do not save it.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Enter` | Takes over what was typed. |
| `↓` | Opens the list. |
| `↑` `↓` `Home` `End` | Moves in the list. |
| `Tab` | Goes from the hours to the minutes, in columns. |

## Parts

- `TimePicker`: A time people type or pick. Values are "09:30" whatever the display. What cannot be read, or lies outside of `min` and `max`, stays as it was typed and is marked as wrong. `appearance="list"` offers every `step` minutes, `columns` splits hours and minutes. Takes everything `InputGroupInput` takes.

### TimePicker

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `placeholder` | `string` | `hourCycle === 24 ? "09:00" : "9:00 AM"` |  |
| `valid` | `boolean` |  | Marks a checked, correct value with the success border. |
| `value` (required) | `string` |  |  |
| `onValueChange` (required) | `(value: string) => void` |  |  |
| `step` | `number` | `30` |  |
| `hourCycle` | `12 \| 24` | `24` | 12 writes 2:05 PM, 24 writes 14:05. |
| `appearance` | `"list" \| "columns"` | `"list"` |  |
| `min` | `string` | `"00:00"` | The earliest time that can be typed or picked. |
| `max` | `string` | `"23:59"` | The latest time that can be typed or picked. |
| `openAt` | `string` | `"08:00"` | Where the list opens while the field is empty. |
| `onInvalidChange` | `(invalid: boolean) => void` |  | `true` when what was typed cannot be read. The value is then still the one from before. The same goes for a time outside of `min` and `max`. |
| `browseLabel` | `string` | `"Show times"` | The name of the button with the clock. |
| `hourLabel` | `string` | `"Hour"` | The name of the first column. |
| `minuteLabel` | `string` | `"Minute"` | The name of the second column. |
| `footer` | `React.ReactNode` |  |  |

## Samples

### As a list

Type a time in any common way or take one from the list.

```tsx
"use client"

import * as React from "react"
import { Field, FieldLabel } from "ordinalui/field"
import { TimePicker } from "ordinalui/time-picker"

export function TimePickerListExample() {
  const [start, setStart] = React.useState("08:30")
  const [end, setEnd] = React.useState("")
  return (
    <div className="flex flex-wrap gap-4">
      <Field className="w-40">
        <FieldLabel htmlFor="time-start">Start</FieldLabel>
        <TimePicker id="time-start" value={start} onValueChange={setStart} />
      </Field>
      <Field className="w-40">
        <FieldLabel htmlFor="time-end">End</FieldLabel>
        <TimePicker id="time-end" value={end} onValueChange={setEnd} min={start} openAt={start} step={15} />
      </Field>
    </div>
  )
}
```

### In columns

For exact minutes. With twelve hours, AM and PM stand next to the hour.

```tsx
"use client"

import * as React from "react"
import { TimePicker } from "ordinalui/time-picker"

export function TimePickerColumnsExample() {
  const [time, setTime] = React.useState("14:05")
  return (
    <div className="flex flex-wrap gap-4">
      <TimePicker
        className="w-40"
        aria-label="Pick-up, 24 hours"
        appearance="columns"
        step={5}
        value={time}
        onValueChange={setTime}
      />
      <TimePicker
        className="w-40"
        aria-label="Pick-up, 12 hours"
        appearance="columns"
        hourCycle={12}
        step={5}
        value={time}
        onValueChange={setTime}
      />
      <TimePicker className="w-40" aria-label="Pick-up, fixed" value={time} onValueChange={setTime} disabled />
    </div>
  )
}
```

### Within opening hours

What cannot be read, such as "25:00", and what is outside of `min` and `max` stays as it was typed and is marked.

```tsx
"use client"

import * as React from "react"
import { Field, FieldDescription, FieldError, FieldLabel } from "ordinalui/field"
import { TimePicker } from "ordinalui/time-picker"

export function TimePickerLimitsExample() {
  const [time, setTime] = React.useState("10:30")
  const [wrong, setWrong] = React.useState(false)
  return (
    <Field className="w-64" invalid={wrong}>
      <FieldLabel htmlFor="time-visit">Visit</FieldLabel>
      <TimePicker
        id="time-visit"
        value={time}
        onValueChange={setTime}
        min="08:00"
        max="18:00"
        onInvalidChange={setWrong}
      />
      {wrong ? (
        <FieldError>This is not a time we are open. Write one from 8:00 to 18:00.</FieldError>
      ) : (
        <FieldDescription>We are open from 8:00 to 18:00.</FieldDescription>
      )}
    </Field>
  )
}
```
