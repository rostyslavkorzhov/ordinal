# Schedule

A day in lanes, or weeks and months as bars, small enough for a card.

```tsx
import { DaySchedule, RangeSchedule } from "ordinalui/schedule"
```

## Do

- Use it on a card. The full page is the `event-calendar` or the `gantt`.

## Parts

- `DaySchedule`: One day for a few people or rooms, a lane each. `now` draws the line people look for first. Takes everything `<div>` takes.
- `RangeSchedule`: A few periods under the same dates: phases of a project, time off, licences. For more than six use Gantt. Takes everything `<div>` takes.

### DaySchedule

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `from` (required) | `number` |  | The first hour. |
| `to` (required) | `number` |  | The last hour. |
| `lanes` (required) | `{ name: string; blocks: DayBlock[] }[]` |  |  |
| `now` | `number` |  |  |
| `every` | `number` | `2` | Hours between two labels. |
| `label` (required) | `string` |  | What the plan shows, for screen readers. |
| `rangeLabel` | `(from: string, to: string) => string` | `fromTo` | How screen readers hear from when to when. |

### RangeSchedule

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `from` (required) | `Date` |  |  |
| `to` (required) | `Date` |  |  |
| `ranges` (required) | `DateRange[]` |  |  |
| `today` | `Date` |  | Draws the line for today. |
| `todayLabel` | `string` | `"Today"` | The word next to it. |
| `marks` | `number` | `4` | How many dates are written above the bars. |
| `locale` | `string` | `"en"` | The language of dates and numbers, such as `"de"`. |
| `label` (required) | `string` |  | What the plan shows, for screen readers. |
| `rangeLabel` | `(from: string, to: string) => string` | `fromTo` | How screen readers hear from when to when. |

## Types

### DayBlock

| Field | Type |  |
| --- | --- | --- |
| `label` (required) | `string` |  |
| `start` (required) | `number` | Hours as numbers: 9.5 is half past nine. |
| `end` (required) | `number` |  |
| `color` | `Hue` |  |

### DateRange

| Field | Type |  |
| --- | --- | --- |
| `label` (required) | `React.ReactNode` |  |
| `start` (required) | `Date` |  |
| `end` (required) | `Date` | The last day, included. |
| `color` | `Hue` |  |

## Samples

### A day

One lane per person or place, with a line for now.

```tsx
import { Calendar03Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { DaySchedule } from "ordinalui/schedule"
import { Widget, WidgetHeader } from "ordinalui/widget"

export function ScheduleDayExample() {
  return (
    <Widget>
      <WidgetHeader
        icon={<Icon icon={Calendar03Icon} />}
        title="Today"
        description="Harbour Street"
        action="Thursday"
      />
      <DaySchedule
        label="Thursday, Harbour Street"
        from={8}
        to={18}
        now={13.25}
        lanes={[
          {
            name: "Tomasz",
            blocks: [
              { label: "Full service", start: 8.5, end: 12, color: "teal" },
              { label: "Brakes", start: 13, end: 14.5, color: "violet" },
              { label: "Drivetrain", start: 15, end: 17.5, color: "violet" },
            ],
          },
          {
            name: "Amara",
            blocks: [
              { label: "Child seat", start: 9, end: 10 },
              { label: "Bottom bracket", start: 10.5, end: 13, color: "violet" },
              { label: "Test rides", start: 14, end: 16, color: "amber" },
            ],
          },
        ]}
      />
    </Widget>
  )
}
```

### Weeks and months

For a few spans that overlap.

```tsx
"use client"

import { Calendar03Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { RangeSchedule } from "ordinalui/schedule"
import { Widget, WidgetHeader } from "ordinalui/widget"

export function ScheduleRangeExample() {
  const date = (text: string) => new Date(`${text}T00:00`)
  return (
    <Widget width="wide">
      <WidgetHeader icon={<Icon icon={Calendar03Icon} />} title="New shop on Mill Lane" action="On plan" />
      <RangeSchedule
        locale="en-GB"
        label="Plan for the new shop, September to December"
        from={date("2026-09-01")}
        to={date("2026-12-01")}
        today={date("2026-09-17")}
        ranges={[
          { label: "Lease and permits", start: date("2026-09-01"), end: date("2026-09-24"), color: "blue" },
          { label: "Building work", start: date("2026-09-21"), end: date("2026-10-30"), color: "orange" },
          { label: "Tools and stock", start: date("2026-10-19"), end: date("2026-11-13"), color: "teal" },
          { label: "Opening week", start: date("2026-11-16"), end: date("2026-11-22"), color: "violet" },
        ]}
      />
    </Widget>
  )
}
```
