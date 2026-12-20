# Run

An automation at work, step by step.

```tsx
import { Run, RunStep } from "ordinalui/run"
```

## Do

- Say for a failed step what happened and what was done anyway.

## Accessibility

- The state of a step is read out with its title.

## Parts

- `Run`: An automation at work, step by step. Say the state of the whole run next to it, for example in a `Badge`. Takes everything `<ol>` takes.
- `RunStep`: Its icon rolls over to a spinner and then to a check; the line below fills up once the next step begins. Takes everything `<li>` takes.

### RunStep

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `icon` (required) | `React.ReactNode` |  |  |
| `title` (required) | `React.ReactNode` |  |  |
| `time` | `React.ReactNode` |  |  |
| `state` | `"waiting" \| "running" \| "done" \| "failed"` | `"waiting"` | Draws the mark and is read out with the title. |
| `labels` | `Partial<{ done, waiting, running, failed }>` | `words` | The words inside, for other languages. |

## Samples

### Plays once

Each step turns from its icon to a spinner to a check.

```tsx
"use client"

import * as React from "react"
import {
  Mail01Icon,
  Package01Icon,
  PackageReceive01Icon,
  PlayIcon,
  Search01Icon,
} from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"
import { Run, RunStep, type RunState } from "ordinalui/run"
import { StageRing } from "ordinalui/stage-ring"
import { Widget, WidgetFooter, WidgetHeader } from "ordinalui/widget"

const steps = [
  { title: "Read the delivery note", body: "12 lines, all legible", icon: Search01Icon },
  { title: "Match it with the order", body: "PO-311, one line is short by two", icon: Package01Icon },
  { title: "Tell the front desk", body: "Message to Priya Nair", icon: Mail01Icon },
]

export function RunAutomationExample() {
  const [at, setAt] = React.useState(-1)
  React.useEffect(() => {
    if (at < 0 || at >= steps.length) return
    const timer = setTimeout(() => setAt(at + 1), 1400)
    return () => clearTimeout(timer)
  }, [at])
  const state = (index: number): RunState => (index < at ? "done" : index === at ? "running" : "waiting")
  return (
    <Widget>
      <WidgetHeader
        icon={<Icon icon={PackageReceive01Icon} />}
        title="New delivery"
        action={
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground" aria-live="polite">
            <StageRing value={at + 0.5} max={steps.length} color={at < 0 ? "gray" : "emerald"} />
            {at < 0 ? "Waiting" : at < steps.length ? "Running" : "Completed"}
          </span>
        }
      />
      <Run>
        {steps.map((step, index) => (
          <RunStep key={step.title} icon={<Icon icon={step.icon} />} title={step.title} state={state(index)}>
            {step.body}
          </RunStep>
        ))}
      </Run>
      <WidgetFooter>
        <span>Starts by itself when mail arrives</span>
        <Button
          variant="outline"
          size="xs"
          className="text-foreground"
          disabled={at >= 0 && at < steps.length}
          onClick={() => setAt(0)}
        >
          <Icon icon={PlayIcon} /> Run
        </Button>
      </WidgetFooter>
    </Widget>
  )
}
```

### When something fails

The step says what happened and what people can do.

```tsx
import { Mail01Icon, PencilEdit02Icon, Search01Icon } from "@hugeicons/core-free-icons"
import { Badge } from "ordinalui/badge"
import { Icon } from "ordinalui/icon"
import { Run, RunStep } from "ordinalui/run"
import { Widget, WidgetHeader } from "ordinalui/widget"

export function RunFailedExample() {
  return (
    <Widget>
      <WidgetHeader
        icon={<Icon icon={Mail01Icon} />}
        title="Send the reminders"
        action={<Badge variant="destructive">Stopped</Badge>}
      />
      <Run>
        <RunStep icon={<Icon icon={Search01Icon} />} title="Find open invoices" time="0.4 s" state="done">
          7 invoices, €1,204
        </RunStep>
        <RunStep icon={<Icon icon={Mail01Icon} />} title="Send 7 messages" time="2 s" state="failed">
          <span className="text-destructive">2 addresses do not exist.</span> The other five were sent.
        </RunStep>
        <RunStep icon={<Icon icon={PencilEdit02Icon} />} title="Write it into the record" />
      </Run>
    </Widget>
  )
}
```
