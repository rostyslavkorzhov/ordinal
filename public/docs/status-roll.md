# Status roll

A value that is read again and again; the latest reading is on top.

```tsx
import { StatusRoll } from "ordinalui/status-roll"
```

## Do

- Use it for a value that is read again and again.

## Avoid

- Anything people have to act on. It moves on.

## Accessibility

- It rests under the pointer, with the focus and with reduced motion.

## Parts

- `StatusRoll`: A field that changes over time, read again and again: every new reading pushes the last one away. It rests while the pointer or the focus is on it, and does not move at all for people who ask for less motion. Takes everything `<div>` takes.

### StatusRoll

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `label` (required) | `string` |  | What the list shows, for screen readers. |
| `playing` | `boolean` | `true` | Turn it off to stop the list. It also rests under the pointer and with reduced motion. |
| `interval` | `number` | `2600` | Milliseconds each reading stays. |

## Samples

### The latest on top

It rests while the pointer or the focus is on it and stands still with reduced motion.

```tsx
import { AlertCircleIcon, Tick02Icon, Wrench01Icon } from "@hugeicons/core-free-icons"
import { Badge } from "ordinalui/badge"
import { Icon } from "ordinalui/icon"
import { StatusRoll } from "ordinalui/status-roll"
import { Widget, WidgetHeader } from "ordinalui/widget"

const readings = [
  { time: "09:40", good: true, text: "Compressor at 8 bar. Nothing to do." },
  { time: "09:20", good: false, text: "Pressure fell to 5 bar for two minutes. The valve on line 2 was open." },
  { time: "09:00", good: true, text: "Started. All four lines reached 8 bar within a minute." },
]

export function StatusRollReadingsExample() {
  return (
    <Widget className="overflow-hidden">
      <WidgetHeader icon={<Icon icon={Wrench01Icon} />} title="Compressor" description="Read every 20 minutes" />
      <StatusRoll label="Last readings of the compressor">
        {readings.map((reading) => (
          <div key={reading.time} className="rounded-xl bg-band p-3">
            <div className="flex items-center">
              <Badge variant={reading.good ? "success" : "warning"}>
                <Icon icon={reading.good ? Tick02Icon : AlertCircleIcon} />
                {reading.good ? "Normal" : "Look at it"}
              </Badge>
              <span className="ms-auto text-xs text-subtle-foreground">{reading.time}</span>
            </div>
            <p className="mt-2 text-sm text-pretty">{reading.text}</p>
          </div>
        ))}
      </StatusRoll>
    </Widget>
  )
}
```
