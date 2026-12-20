# Timeline

Steps in order, with the current one in front.

```tsx
import { Timeline, TimelineItem } from "ordinalui/timeline"
```

## Do

- Use it for steps that can be read like a story, with the current one larger.

## Avoid

- Every small change. That is the `activity`.

## Parts

- `Timeline`: Steps of a day or a process. `alternate` swings every second step to the other side. Takes everything `<ol>` takes.
- `TimelineItem`: Takes everything `<li>` takes.

### Timeline

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `alternate` | `boolean` | `false` |  |

### TimelineItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `state` | `"done" \| "current" \| "upcoming"` | `"upcoming"` | Draws the mark and the line behind it. |
| `icon` | `React.ReactNode` |  |  |
| `title` (required) | `React.ReactNode` |  |  |
| `meta` | `React.ReactNode` |  | Small badges under the title. |
| `aside` | `React.ReactNode` |  | Sits opposite the title, for a person or a duration. |
| `description` | `React.ReactNode` |  |  |
| `side` | `"start" \| "end"` | `"start"` | Set by Timeline. |
| `last` | `boolean` | `false` | Set by Timeline. |

## Samples

### Steps of a day

The current one is large. The line changes sides when there is room for it.

```tsx
import { Route01Icon, Tick02Icon, Wrench01Icon } from "@hugeicons/core-free-icons"
import { Badge } from "ordinalui/badge"
import { Icon } from "ordinalui/icon"
import { Timeline, TimelineItem } from "ordinalui/timeline"

const steps = [
  { title: "Checked in", text: "Photos taken, battery at 60%", icon: Tick02Icon, state: "done" },
  { title: "At the bench", text: "Drivetrain cleaned, pads replaced", icon: Wrench01Icon, state: "current" },
  { title: "Test ride", text: "10 minutes around the block", icon: Route01Icon, state: "upcoming" },
  { title: "Pickup", text: "Customer gets a message", icon: undefined, state: "upcoming" },
] as const

export function TimelineStepsExample() {
  return (
    <div className="grid gap-12 md:grid-cols-2">
      {[false, true].map((alternate) => (
        <Timeline key={String(alternate)} alternate={alternate} className="max-w-72">
          {steps.map((step) => (
            <TimelineItem
              key={step.title}
              state={step.state}
              title={step.title}
              description={step.text}
              icon={step.icon && <Icon icon={step.icon} />}
              meta={step.state === "current" && <Badge>1 h 20 left</Badge>}
            />
          ))}
        </Timeline>
      ))}
    </div>
  )
}
```
