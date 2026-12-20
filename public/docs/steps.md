# Steps

Where people are in a process with a fixed order.

```tsx
import { Steps, Step } from "ordinalui/steps"
```

## Do

- Use it when the order is fixed, with three to six steps.

## Avoid

- The history of a record. That is a `timeline`.

## Accessibility

- The current step is marked, and finished ones say so.

## Parts

- `Steps`: How far someone is in a task with a fixed order. `current` counts from 1. For events over time use Timeline, for what an assistant did use ChainOfThought. Takes everything `<ol>` takes.
- `Step`: One step. A check replaces the number once it is done. Takes everything `<li>` takes.

### Steps

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `current` (required) | `number` |  |  |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` |  |
| `tone` | `"default" \| "neutral" \| "success"` | `"default"` | The colour of the step someone is at and of what is done. `neutral`: Black, and white in the dark, for a page where the blue is needed for something else. `success`: What is done is green. |
| `doneLabel` | `string` | `"done"` | What screen readers hear after the title of a step that is done. |

### Step

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` (required) | `React.ReactNode` |  |  |
| `description` | `React.ReactNode` |  |  |
| `icon` | `React.ReactNode` |  | Instead of the number. |
| `index` | `number` |  | Set by `Steps`. |
| `state` | `"done" \| "active" \| "open"` | `"open"` | Set by `Steps`. |
| `last` | `boolean` | `false` | Set by `Steps`. |
| `doneLabel` | `string` |  | Set by `Steps`. |

## Samples

### In a row

Where someone is in a process with three to five steps.

```tsx
"use client"

import * as React from "react"
import { Button } from "ordinalui/button"
import { Step, Steps } from "ordinalui/steps"

export function StepsRowExample() {
  const [current, setCurrent] = React.useState(2)
  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      <Steps current={current}>
        <Step title="Bike" description="City bike, dark green" />
        <Step title="Work" description="What should be done" />
        <Step title="Price" description="Offer and date" />
        <Step title="Hand over" />
      </Steps>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" disabled={current === 1} onClick={() => setCurrent(current - 1)}>
          Back
        </Button>
        <Button size="sm" disabled={current === 4} onClick={() => setCurrent(current + 1)}>
          Next
        </Button>
      </div>
    </div>
  )
}
```

### In a column

With room for what belongs to the open step.

```tsx
import { Calendar03Icon } from "@hugeicons/core-free-icons"
import { Badge } from "ordinalui/badge"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"
import { Step, Steps } from "ordinalui/steps"

export function StepsColumnExample() {
  return (
    <Steps current={2} orientation="vertical" tone="success" className="max-w-sm">
      <Step title="Bike came in" description="Thursday, 08:15" />
      <Step title="Waiting for the price" description="Sent to Halden Couriers">
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Badge variant="warning">Open since yesterday</Badge>
          <Button variant="outline" size="xs">
            Send again
          </Button>
        </div>
      </Step>
      <Step title="Repair" description="3.5 hours, Tomasz Reid" icon={<Icon icon={Calendar03Icon} />} />
      <Step title="Ready" />
    </Steps>
  )
}
```
