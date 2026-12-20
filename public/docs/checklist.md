# Checklist

What is done, what is open and what is blocked, with the sum on top.

```tsx
import { Checklist, ChecklistSection, ChecklistTile } from "ordinalui/checklist"
```

## Do

- Say under a blocked tile what it waits for.

## Avoid

- Things people tick off here. That is a `checkbox` with `strike`.

## Accessibility

- The sum on top is a progress bar with the same words.

## Parts

- `Checklist`: Work that is made of many small checks, grouped. Shows at a glance how far it is and what is missing. Takes everything `<div>` takes.
- `ChecklistSection`: Takes everything `<section>` takes.
- `ChecklistTile`: Done tiles step back; open ones carry a border and a dot. With `onClick` a tile is a button.

### Checklist

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `label` (required) | `React.ReactNode` |  |  |
| `value` (required) | `number` |  |  |
| `total` (required) | `number` |  | How many things there are to do. |
| `note` | `React.ReactNode` | ``${value} of ${total}`` | The text on the right. "3 of 6" unless it is set. |

### ChecklistSection

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` (required) | `React.ReactNode` |  |  |
| `count` | `React.ReactNode` |  | How far this part is: "2/2". |

### ChecklistTile

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` (required) | `React.ReactNode` |  |  |
| `note` | `React.ReactNode` |  | A few words under the name. |
| `state` | `"done" \| "open" \| "blocked"` | `"done"` | `blocked` is waiting for something. Say what in `note`. |
| `onClick` | `() => void` |  |  |

## Samples

### Done, open, blocked

Tiles can be buttons that open the check.

```tsx
"use client"

import * as React from "react"
import { Task01Icon } from "@hugeicons/core-free-icons"
import { Checklist, ChecklistSection, ChecklistTile } from "ordinalui/checklist"
import { Icon } from "ordinalui/icon"
import { Widget, WidgetHeader } from "ordinalui/widget"

export function ChecklistInspectionExample() {
  const [done, setDone] = React.useState(["frame", "fork", "wheels"])
  const tile = (id: string, title: string, note?: string) => (
    <ChecklistTile
      title={title}
      note={note}
      state={done.includes(id) ? "done" : "open"}
      onClick={() => setDone(done.includes(id) ? done.filter((one) => one !== id) : [...done, id])}
    />
  )
  return (
    <Widget>
      <WidgetHeader icon={<Icon icon={Task01Icon} />} title="Inspection" description="Cargo bike, Halden Couriers" />
      <Checklist label="Before the test ride" value={done.length} total={6}>
        <ChecklistSection title="Frame" count={`${done.filter((id) => ["frame", "fork"].includes(id)).length}/2`}>
          {tile("frame", "Frame", "No cracks")}
          {tile("fork", "Fork")}
        </ChecklistSection>
        <ChecklistSection title="Moving parts" count="1 blocked">
          {tile("wheels", "Wheels")}
          {tile("chain", "Chain")}
          {tile("bearings", "Bearings")}
          <ChecklistTile title="Brakes" note="Waits for pads" state="blocked" />
        </ChecklistSection>
      </Checklist>
    </Widget>
  )
}
```
