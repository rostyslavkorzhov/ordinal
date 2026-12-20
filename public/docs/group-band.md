# Group band

The row above a group of records. It names, counts and folds them.

```tsx
import { GroupBand } from "ordinalui/group-band"
```

## Do

- Show the number of records, also when the group is folded.
- Take the default above rows, so that the title lines up with them, and `plain` above cards and fields.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Space` `Enter` | Turns it on or off. |

## Accessibility

- The title is the button that folds the group, and says whether it is open.
- It is a heading. Set `level` to the one that fits the page.

## Parts

- `GroupBand`: The heading of a group of rows, cards or fields, 32px high. Above rows it has a pale ground, the only one in a list at rest. With `onOpenChange` the title folds the group, and an `icon` gives its place to the arrow while the pointer is on it. Takes everything `<div>` takes.

### GroupBand

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `icon` | `React.ReactNode` |  |  |
| `title` (required) | `React.ReactNode` |  |  |
| `meta` | `React.ReactNode` |  | The count or the sum of the group. |
| `actions` | `React.ReactNode` |  |  |
| `variant` | `"default" \| "plain"` | `"default"` | `default` stands above rows, has a pale ground and lines up with their words. `plain` is for cards and fields. |
| `level` | `2 \| 3 \| 4 \| 5 \| 6` | `3` | The level of the heading, for the outline of the page. |
| `open` | `boolean` | `true` |  |
| `onOpenChange` | `(open: boolean) => void` |  |  |

## Samples

### The head of a group

It stays in view while its rows scroll, and folds them away.

```tsx
"use client"

import * as React from "react"
import { PlusSignIcon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { GroupBand } from "ordinalui/group-band"
import { Icon } from "ordinalui/icon"
import { orders, stages } from "ordinalui/samples/data"
import { DuePill, StageMark } from "ordinalui/samples/order-pills"

export function GroupBandStagesExample() {
  const [open, setOpen] = React.useState<Record<string, boolean>>({ progress: true, waiting: true })
  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      {(["progress", "waiting"] as const).map((stage) => {
        const rows = orders.filter((order) => order.stage === stage)
        return (
          <div key={stage}>
            <GroupBand
              icon={<StageMark stage={stage} />}
              title={stages[stage].label}
              meta={rows.length}
              open={open[stage]}
              onOpenChange={(value) => setOpen({ ...open, [stage]: value })}
              actions={
                <Button variant="muted" size="icon-xs" aria-label={`New order, ${stages[stage].label}`}>
                  <Icon icon={PlusSignIcon} />
                </Button>
              }
            />
            {open[stage] && (
              <ul className="rows">
                {rows.map((order) => (
                  <li key={order.id} className="flex h-9 items-center gap-2.5 row-ground ps-2.5 pe-3 text-sm">
                    <span className="w-16 shrink-0 text-xs whitespace-nowrap text-muted-foreground">{order.id}</span>
                    <span className="min-w-0 flex-1 truncate font-medium">{order.title}</span>
                    <DuePill order={order} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        )
      })}
    </div>
  )
}
```

### At the edge of the page

Above cards or fields, which have no tick in front that the title could line up with.

```tsx
"use client"

import * as React from "react"
import { PlusSignIcon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { GroupBand } from "ordinalui/group-band"
import { Icon } from "ordinalui/icon"
import { people } from "ordinalui/samples/data"

export function GroupBandPlainExample() {
  const [open, setOpen] = React.useState(true)
  return (
    <div className="max-w-md">
      <GroupBand
        variant="plain"
        title="Contact"
        meta={2}
        open={open}
        onOpenChange={setOpen}
        actions={
          <Button variant="muted" size="icon-xs" aria-label="Add a contact">
            <Icon icon={PlusSignIcon} />
          </Button>
        }
      />
      {open && (
        <div className="grid grid-cols-2 gap-3 pt-2">
          {people.slice(0, 2).map((person) => (
            <div key={person.id} className="rounded-2xl p-3 text-sm ring-1 ring-border ring-inset">
              {person.name}
              <div className="text-xs text-muted-foreground">{person.role}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
```
