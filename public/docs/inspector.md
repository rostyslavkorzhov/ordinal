# Inspector

The facts of one record in a side panel, with the labels in their own column.

```tsx
import {
  Inspector,
  InspectorIdentityHeader,
  InspectorSection,
  InspectorRow,
  InspectorActionRow,
  InspectorStackedRow,
  InspectorReadOnly,
  InspectorDrillRow,
  InspectorDrillPanel,
} from "ordinalui/inspector"
```

## Do

- Use it for the facts of one record, in the order people look for them.
- Let people change a value where it stands. `InspectorReadOnly` is for what comes from elsewhere.
- Take `density="record"` for the facts of a record, and the default for a panel full of settings.
- Put settings that belong together behind an `InspectorDrillRow`, and say in the row what is set.
- When a label needs more room, make the column wider for the whole panel, such as `className="[--inspector-label:--spacing(28)]"`. The values then still stand in one line.

## Avoid

- A long form. That is `field` with `density="form"`.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Esc` | Leads back from a panel to its row. |

## Accessibility

- The focus goes into the panel that opens, and back to its row afterwards.

## Parts

- `Inspector`: The panel next to a canvas or a record: sections with a label on the left and its value or control on the right. Rows keep 12px to the sides, and the labels stand in a column of 5.25rem. Set `--inspector-inset` or `--inspector-label` on the panel around it to change that. Takes everything `<div>` takes.
- `InspectorIdentityHeader`: Names what is selected. 44px, so it lines up with the page header next to it. With an `eyebrow` it says what kind of thing it is, too, and the icon grows. Takes everything `<div>` takes.
- `InspectorSection`: A titled group. `collapsible` turns the title into a toggle. Takes everything `<section>` takes.
- `InspectorRow`: Label on the left, control on the right. `label` gets the `htmlFor` you pass. Takes everything `<div>` takes.
- `InspectorActionRow`: A row that runs something. Takes everything `<button>` takes.
- `InspectorStackedRow`: Label above the control, for anything that needs the full width. Takes everything `<div>` takes.
- `InspectorReadOnly`: A value that cannot be changed here. It lines up with the text inside the fields around it. Takes everything `<div>` takes.
- `InspectorDrillRow`: Opens a panel with more settings. It looks like the fields around it and shows what is set in there. Takes everything `<button>` takes.
- `InspectorDrillPanel`: Takes over the inspector while it is open. Put it after the sections: they only hide, so nothing typed there is lost and the focus finds its row again. Takes everything `<div>` takes.

### Inspector

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `density` | `"settings" \| "record"` | `"settings"` | `settings` is small text with room for fields. `record` is a close list of facts, whose values are pills or words. |

### InspectorIdentityHeader

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `icon` | `React.ReactNode` |  |  |
| `color` | `Hue` |  | Tints the field behind the icon. |
| `parent` | `React.ReactNode` |  | What it belongs to, usually a button that selects it. An arrow follows. |
| `eyebrow` | `React.ReactNode` |  | A small line above the title. |
| `title` | `React.ReactNode` |  |  |
| `readOnly` | `string` |  | Why nothing here can be changed. Shows a lock that tells. |
| `actions` | `React.ReactNode` |  |  |

### InspectorSection

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` |  |  |
| `actions` | `React.ReactNode` |  |  |
| `collapsible` | `boolean` | `false` |  |
| `defaultOpen` | `boolean` | `true` | Whether it starts open. |

### InspectorRow

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `label` (required) | `React.ReactNode` |  |  |
| `htmlFor` | `string` |  |  |

### InspectorActionRow

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `icon` | `React.ReactNode` |  |  |
| `variant` | `"default" \| "destructive"` | `"default"` | `destructive` for what deletes something. Put it last. |

### InspectorStackedRow

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `label` (required) | `React.ReactNode` |  |  |
| `htmlFor` | `string` |  | The `id` of the control the label belongs to. |
| `aside` | `React.ReactNode` |  | Opposite the label: a few words or a small button. |

### InspectorDrillRow

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `label` (required) | `React.ReactNode` |  |  |
| `value` (required) | `React.ReactNode` |  |  |

### InspectorDrillPanel

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` (required) | `React.ReactNode` |  |  |
| `onBack` (required) | `() => void` |  | The arrow, or Escape. |
| `backLabel` | `string` | `"Back"` | The name of the arrow that leads back. |
| `actions` | `React.ReactNode` |  |  |

## Samples

### Facts of one record

What can be changed is a pill. What cannot is plain text, and lines up with the words in the pills.

```tsx
"use client"

import * as React from "react"
import { Wrench01Icon } from "@hugeicons/core-free-icons"
import { Chip, ChipLabel, ChipOpenLink, ChipTile } from "ordinalui/chip"
import { Icon } from "ordinalui/icon"
import {
  Inspector,
  InspectorIdentityHeader,
  InspectorReadOnly,
  InspectorRow,
  InspectorSection,
} from "ordinalui/inspector"
import { Segment, SegmentItem } from "ordinalui/segment"
import { orders, type Order } from "ordinalui/samples/data"
import { DuePill, PersonPill, StagePill } from "ordinalui/samples/order-pills"

export function InspectorRecordExample() {
  const [order, setOrder] = React.useState(orders[0])
  const change = (patch: Partial<Order>) => setOrder({ ...order, ...patch })
  return (
    <div className="w-80 max-w-full overflow-hidden rounded-xl border">
      <Inspector density="record">
        <InspectorIdentityHeader icon={<Icon icon={Wrench01Icon} />} title={order.id} />
        <InspectorSection title="Order">
          <InspectorRow label="Stage">
            <StagePill order={order} onChange={change} />
          </InspectorRow>
          <InspectorRow label="Customer">
            <Chip>
              <ChipTile color="violet">H</ChipTile>
              <ChipLabel>{order.customer}</ChipLabel>
              <ChipOpenLink href="#Inspector" aria-label={`Open ${order.customer}`} />
            </Chip>
          </InspectorRow>
          <InspectorRow label="Mechanic">
            <PersonPill order={order} onChange={change} />
          </InspectorRow>
        </InspectorSection>
        <InspectorSection title="Time" collapsible>
          <InspectorRow label="Due">
            <DuePill order={order} onChange={change} />
          </InspectorRow>
          <InspectorRow label="Estimate">
            <InspectorReadOnly>{order.hours} hours</InspectorReadOnly>
          </InspectorRow>
          <InspectorRow label="Priority">
            <Segment variant="field" defaultValue="normal" aria-label="Priority">
              <SegmentItem value="low">Low</SegmentItem>
              <SegmentItem value="normal">Normal</SegmentItem>
              <SegmentItem value="high">High</SegmentItem>
            </Segment>
          </InspectorRow>
        </InspectorSection>
      </Inspector>
    </div>
  )
}
```

### One level deeper

The row looks like a field and says what is set inside. Its panel takes the place of the rows; the arrow or Escape leads back to the row.

```tsx
"use client"

import * as React from "react"
import { Wrench01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import {
  Inspector,
  InspectorDrillPanel,
  InspectorDrillRow,
  InspectorIdentityHeader,
  InspectorReadOnly,
  InspectorRow,
  InspectorSection,
  InspectorStackedRow,
} from "ordinalui/inspector"
import { Input } from "ordinalui/input"
import { NumberField } from "ordinalui/number-field"
import { Switch } from "ordinalui/switch"

export function InspectorDrillExample() {
  const [panel, setPanel] = React.useState<"customer" | "reminder">()
  const back = { onBack: () => setPanel(undefined), backLabel: "Back to the order" }
  return (
    <div className="flex h-96 w-80 max-w-full flex-col overflow-hidden rounded-2xl border border-border">
      <Inspector className="min-h-0 flex-1">
        <InspectorIdentityHeader icon={<Icon icon={Wrench01Icon} />} eyebrow="Order" title="WO-1042" />
        <InspectorSection title="General">
          <InspectorStackedRow label="Title" htmlFor="drill-title" aside="Seen by the customer">
            <Input id="drill-title" defaultValue="Full service" />
          </InspectorStackedRow>
        </InspectorSection>
        <InspectorSection title="Settings">
          <InspectorDrillRow label="Customer" value="Halden Couriers" onClick={() => setPanel("customer")} />
          <InspectorDrillRow label="Reminder" value="One day before, by email" onClick={() => setPanel("reminder")} />
        </InspectorSection>
        {panel === "customer" && (
          <InspectorDrillPanel title="Customer" {...back}>
            <InspectorSection title="Contact">
              <InspectorRow label="Name">
                <InspectorReadOnly>Halden Couriers</InspectorReadOnly>
              </InspectorRow>
              <InspectorRow label="Phone">
                <InspectorReadOnly>+49 30 5550 142</InspectorReadOnly>
              </InspectorRow>
            </InspectorSection>
          </InspectorDrillPanel>
        )}
        {panel === "reminder" && (
          <InspectorDrillPanel title="Reminder" {...back}>
            <InspectorSection title="When and how">
              <InspectorRow label="Days before" htmlFor="drill-days">
                <NumberField id="drill-days" variant="base" size="sm" defaultValue={1} min={0} max={14} />
              </InspectorRow>
              <InspectorRow label="By email" htmlFor="drill-email">
                <Switch id="drill-email" size="sm" defaultChecked />
              </InspectorRow>
            </InspectorSection>
          </InspectorDrillPanel>
        )}
      </Inspector>
    </div>
  )
}
```

### Things to do with it

Rows that run something stand in a section of their own, at the end.

```tsx
import { Copy01Icon, Delete02Icon, PrinterIcon, Wrench01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import {
  Inspector,
  InspectorActionRow,
  InspectorIdentityHeader,
  InspectorSection,
} from "ordinalui/inspector"

export function InspectorActionsExample() {
  return (
    <div className="w-80 max-w-full overflow-hidden rounded-xl border">
      <Inspector>
        <InspectorIdentityHeader icon={<Icon icon={Wrench01Icon} />} title="WO-1042" />
        <InspectorSection title="Actions">
          <InspectorActionRow icon={<Icon icon={Copy01Icon} />}>Duplicate</InspectorActionRow>
          <InspectorActionRow icon={<Icon icon={PrinterIcon} />}>Print the label</InspectorActionRow>
          <InspectorActionRow icon={<Icon icon={Delete02Icon} />} variant="destructive">
            Delete
          </InspectorActionRow>
        </InspectorSection>
      </Inspector>
    </div>
  )
}
```
