# Time track

How much of a span has passed: a warranty, a shift, a certificate.

```tsx
import { TimeTrack } from "ordinalui/time-track"
```

## Do

- Write the remaining time at the mark: "9 days left".

## Accessibility

- It is a progress bar. Say in `label` what runs out.

## Parts

- `TimeTrack`: Where we are between a start and an end: access that runs out, a warranty, a delivery window. Takes everything `<div>` takes.

### TimeTrack

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` (required) | `number` |  | 0 to 100. |
| `label` (required) | `string` |  | Above the mark, such as "Today" or "14 days left". |
| `start` (required) | `React.ReactNode` |  | The words under the beginning. |
| `end` (required) | `React.ReactNode` |  | The words under the end. |
| `note` | `React.ReactNode` |  | Between the two ends. |
| `color` | `Hue` | `"blue"` | One of the 18 hues. |

## Samples

### How far along

The label never leaves the track, not even at either end.

```tsx
import * as React from "react"
import { Key01Icon, Shield01Icon } from "@hugeicons/core-free-icons"
import { Avatar, AvatarFallback } from "ordinalui/avatar"
import { Badge } from "ordinalui/badge"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"
import { TimeTrack } from "ordinalui/time-track"
import { Widget, WidgetBody, WidgetFooter, WidgetHeader } from "ordinalui/widget"
import { people, type Person } from "ordinalui/samples/data"

const [, , , jonas] = people

function Wall({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-start gap-6">{children}</div>
}

function Face({
  person,
  alone,
  size = "xs",
}: {
  person: Person
  alone?: boolean
  size?: "xs" | "sm" | "default" | "lg"
}) {
  return (
    <Avatar size={size} color={person.color} aria-label={alone ? person.name : undefined}>
      <AvatarFallback>{person.initials}</AvatarFallback>
    </Avatar>
  )
}

export function TimeTrackAccessExample() {
  return (
    <Wall>
      <Widget>
        <WidgetHeader
          icon={<Icon icon={Key01Icon} />}
          title="Key to the yard"
          action={<Badge variant="warning">Ends soon</Badge>}
        />
        <WidgetBody>
          <div className="flex items-center gap-2 text-sm">
            <Face person={jonas} /> Jonas Lind
          </div>
          <TimeTrack value={78} label="9 days left" start="1 September" end="30 September" color="amber" />
        </WidgetBody>
        <WidgetFooter>
          <span>Opens gate and container</span>
          <Button variant="outline" size="xs" className="text-foreground">
            Extend
          </Button>
        </WidgetFooter>
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={Shield01Icon} />} title="Warranty" description="Frame 8841-K" />
        <TimeTrack value={22} label="Today" start="March 2026" end="March 2031" note="5 years" />
      </Widget>
    </Wall>
  )
}
```
