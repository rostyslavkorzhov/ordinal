# Gantt chart

A schedule: work as bars on a row of days.

```tsx
import { Gantt } from "ordinalui/gantt"
```

## Do

- Use it when the order and the length of work matter.
- Give it a height. On a page from a server the bars come in the browser, which alone knows the time zone.

## Avoid

- Appointments with a time of day. That is an `event-calendar`.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Enter` | Opens the task. |
| `Alt ←` `Alt →` | Moves the task by a day. |
| `Alt Shift ←` `Alt Shift →` | Changes its end. |
| `+` `-` | Zooms in and out. |

## Accessibility

- Every task is a button with its dates. Moves are read out.

## Parts

- `Gantt`: A schedule with 100px days, shaded weekends and 28px bars. `from` and `to` are both included. A month without room for its whole name shows a shorter one, such as "Sep". With `onChange` bars can be dragged and stretched by whole days, with `onDayWidthChange` people can zoom: pinch, hold ⌘ or Ctrl and scroll, or press plus and minus.

### Gantt

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `tasks` (required) | `GanttTask[]` |  |  |
| `from` (required) | `Date` |  |  |
| `to` (required) | `Date` |  |  |
| `dayWidth` | `number` | `100` | The width of a day in pixels. Pass it together with `onDayWidthChange` to let people zoom. |
| `minDayWidth` | `number` | `14` | How far people can zoom out. |
| `maxDayWidth` | `number` | `200` | How far people can zoom in. |
| `onDayWidthChange` | `(width: number) => void` |  |  |
| `marker` | `{ date: Date; label: string; color?: Hue }` |  | A vertical line with a flag, for today or a deadline. Without a colour it is red, like today in a calendar. |
| `selectedId` | `string \| null` |  | The task that is open next to the plan. |
| `onSelect` | `(id: string) => void` |  | Runs when somebody clicks a task. |
| `onChange` | `(id: string, span: Span) => void` |  |  |
| `onCreate` | `(day: Date) => void` |  | Adds a row at the end where a click on a day starts a new task. |
| `locale` | `string` | `"en"` | The language of dates and numbers, such as `"de"`. |
| `label` | `string` | `"Schedule"` | The name of the plan for screen readers. |
| `labels` | `Partial<{ instructions, create, range }>` |  | The words inside, for other languages. |

## Types

### GanttTask

| Field | Type |  |
| --- | --- | --- |
| `id` (required) | `string` |  |
| `title` (required) | `string` |  |
| `detail` | `string` |  |
| `start` (required) | `Date` |  |
| `end` (required) | `Date` | The last day, included. |
| `icon` | `React.ReactNode` |  |
| `color` | `Hue` |  |
| `tentative` | `boolean` | Not confirmed yet: dashed outline and stripes. |

`Span` is `Pick<GanttTask, "start" | "end">`.

## Samples

### Days across, work down

Drag a bar or stretch its ends. Closed days are shaded, a dashed bar is not confirmed yet.

```tsx
"use client"

import * as React from "react"
import { Package01Icon, UserIcon, Wrench01Icon } from "@hugeicons/core-free-icons"
import { Gantt, type GanttTask } from "ordinalui/gantt"
import { Icon } from "ordinalui/icon"

const september = (date: number) => new Date(2026, 8, date)

const schedule: GanttTask[] = [
  {
    id: "1",
    title: "Halden Couriers",
    detail: "8 services",
    start: september(14),
    end: september(16),
    icon: <Icon icon={Wrench01Icon} />,
    color: "teal",
  },
  {
    id: "2",
    title: "New drivetrain",
    detail: "Ben Castell",
    start: september(15),
    end: september(17),
    icon: <Icon icon={Wrench01Icon} />,
    color: "violet",
  },
  {
    id: "3",
    title: "School visit",
    detail: "Riverside, 30 bikes",
    start: september(17),
    end: september(21),
    icon: <Icon icon={UserIcon} />,
    color: "amber",
  },
  {
    id: "4",
    title: "Stock count",
    detail: "Both shops",
    start: september(18),
    end: september(19),
    icon: <Icon icon={Package01Icon} />,
    tentative: true,
  },
]

export function GanttWeekExample() {
  const [tasks, setTasks] = React.useState(schedule)
  const [selected, setSelected] = React.useState<string | null>("2")
  return (
    <div className="h-72 overflow-hidden rounded-3xl border">
      <Gantt
        tasks={tasks}
        onChange={(id, span) => setTasks(tasks.map((task) => (task.id === id ? { ...task, ...span } : task)))}
        from={september(14)}
        to={september(27)}
        marker={{ date: september(17), label: "Today" }}
        selectedId={selected}
        onSelect={setSelected}
        locale="en-GB"
      />
    </div>
  )
}
```

### Zoom and add

Pinch, or hold ⌘ and scroll: the day under the pointer stays in place. The last row starts new work.

```tsx
"use client"

import * as React from "react"
import { Add01Icon, Package01Icon, UserIcon, Wrench01Icon } from "@hugeicons/core-free-icons"
import { Gantt, type GanttTask } from "ordinalui/gantt"
import { Icon } from "ordinalui/icon"
import { Slider } from "ordinalui/slider"

const september = (date: number) => new Date(2026, 8, date)

const schedule: GanttTask[] = [
  {
    id: "1",
    title: "Halden Couriers",
    detail: "8 services",
    start: september(14),
    end: september(16),
    icon: <Icon icon={Wrench01Icon} />,
    color: "teal",
  },
  {
    id: "2",
    title: "New drivetrain",
    detail: "Ben Castell",
    start: september(15),
    end: september(17),
    icon: <Icon icon={Wrench01Icon} />,
    color: "violet",
  },
  {
    id: "3",
    title: "School visit",
    detail: "Riverside, 30 bikes",
    start: september(17),
    end: september(21),
    icon: <Icon icon={UserIcon} />,
    color: "amber",
  },
  {
    id: "4",
    title: "Stock count",
    detail: "Both shops",
    start: september(18),
    end: september(19),
    icon: <Icon icon={Package01Icon} />,
    tentative: true,
  },
]

export function GanttZoomExample() {
  const [dayWidth, setDayWidth] = React.useState(32)
  const [tasks, setTasks] = React.useState(schedule)
  return (
    <div className="flex flex-col gap-3">
      <Slider
        label="Width of a day"
        showValue
        min={14}
        max={140}
        value={dayWidth}
        onValueChange={(width) => setDayWidth(width as number)}
        valueText={(width) => `${width} px`}
        className="max-w-60"
      />
      <div className="h-80 overflow-hidden rounded-3xl border">
        <Gantt
          tasks={tasks}
          onChange={(id, span) => setTasks(tasks.map((task) => (task.id === id ? { ...task, ...span } : task)))}
          onCreate={(start) =>
            setTasks([
              ...tasks,
              { id: String(tasks.length + 1), title: "New", start, end: start, icon: <Icon icon={Add01Icon} /> },
            ])
          }
          dayWidth={dayWidth}
          onDayWidthChange={setDayWidth}
          from={september(7)}
          to={new Date(2026, 9, 18)}
          locale="en-GB"
        />
      </div>
    </div>
  )
}
```
