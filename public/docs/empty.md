# Empty

What people see when there is nothing yet.

```tsx
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTiles,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "ordinalui/empty"
```

## Do

- Say what will appear here, and offer the first step.
- After a search or a filter, offer the way back: "Clear the filter".

## Avoid

- "No data".

## Parts

- `Empty`: Says what would be here and offers the first step. `plain` is quiet, `dashed` marks an area that can be filled, `subtle` has a fill, `inline` is one line in a list. Takes everything `<div>` takes.
- `EmptyHeader`: Picture, title and text, one under the other. Takes everything `<div>` takes.
- `EmptyMedia`: `icon` is a 32px tile, `plain` a bare 24px icon, `dot` a dashed circle for a one-line hint. Takes everything `<div>` takes.
- `EmptyTiles`: Three overlapping tiles that spread out and take on colour while the pointer is over the empty state. Takes everything `<div>` takes.
- `EmptyTitle`: What is missing, in a few words: "No orders yet". Takes everything `<div>` takes.
- `EmptyDescription`: Why it is empty, or what will show up here. Takes everything `<p>` takes.
- `EmptyContent`: The first step, or two next to each other. `vertical` stacks them, for a button with a link under it. Takes everything `<div>` takes.

### Empty

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"plain" \| "dashed" \| "subtle" \| "inline"` | `"plain"` | `plain` in the middle of a page or a table, `dashed` where something can be dropped or added, `subtle` on a grey field, `inline` as one line in a record. |

### EmptyMedia

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"icon" \| "plain" \| "dot"` | `"icon"` |  |

### EmptyTiles

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `left` (required) | `React.ReactNode` |  |  |
| `center` (required) | `React.ReactNode` |  | The large tile in front. `left` and `right` peek out behind it. |
| `right` (required) | `React.ReactNode` |  |  |
| `size` | `"sm" \| "default"` | `"default"` |  |
| `tone` | `"default" \| "success" \| "destructive"` | `"default"` |  |

### EmptyContent

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` |  |

## Samples

### Nothing yet

Say what belongs here and offer the first step.

```tsx
import { InboxIcon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "ordinalui/empty"
import { Icon } from "ordinalui/icon"

export function EmptyFirstUseExample() {
  return (
    <Empty variant="dashed" className="max-w-lg">
      <EmptyHeader>
        <EmptyMedia>
          <Icon icon={InboxIcon} />
        </EmptyMedia>
        <EmptyTitle>No orders today</EmptyTitle>
        <EmptyDescription>New bookings from the website appear here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Add an order</Button>
      </EmptyContent>
    </Empty>
  )
}
```

### Four looks

Quiet on a page, dashed where something can be dropped, filled in a card, one line in a list.

```tsx
import { Add01Icon, InboxIcon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "ordinalui/empty"
import { Icon } from "ordinalui/icon"

export function EmptyLooksExample() {
  return (
    <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-2">
      {(["plain", "dashed", "subtle"] as const).map((variant) => (
        <Empty key={variant} variant={variant}>
          <EmptyHeader>
            <EmptyMedia variant={variant === "plain" ? "plain" : "icon"}>
              <Icon icon={InboxIcon} />
            </EmptyMedia>
            <EmptyTitle>No messages</EmptyTitle>
            <EmptyDescription>Answers from customers land here.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ))}
      <Empty variant="inline" className="self-start">
        <EmptyMedia variant="dot" />
        <EmptyDescription>No parts on this order</EmptyDescription>
        <Button variant="ghost" size="xs">
          <Icon data-icon="inline-start" icon={Add01Icon} />
          Add
        </Button>
      </Empty>
    </div>
  )
}
```

### For a first visit

Three tiles spread out and take on colour while the pointer is over them.

```tsx
import { Calendar03Icon, Invoice01Icon, Wrench01Icon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTiles,
  EmptyTitle,
} from "ordinalui/empty"
import { Icon } from "ordinalui/icon"

export function EmptyTilesExample() {
  return (
    <Empty variant="subtle" className="max-w-lg">
      <EmptyHeader>
        <EmptyTiles
          left={<Icon icon={Calendar03Icon} />}
          center={<Icon icon={Wrench01Icon} />}
          right={<Icon icon={Invoice01Icon} />}
        />
        <EmptyTitle>Plan your first week</EmptyTitle>
        <EmptyDescription>Orders, hours and invoices come together here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Add an order</Button>
      </EmptyContent>
    </Empty>
  )
}
```

### With a way around

The second step is a link under the button, so it does not compete.

```tsx
import { Calendar03Icon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "ordinalui/empty"
import { Icon } from "ordinalui/icon"
import { Link } from "ordinalui/link"

export function EmptyStackedExample() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon icon={Calendar03Icon} />
        </EmptyMedia>
        <EmptyTitle>No appointments this week</EmptyTitle>
        <EmptyDescription>Customers can book one, or you add it here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent orientation="vertical">
        <Button size="sm">Add an appointment</Button>
        <Link href="#Empty" variant="muted">
          Let customers book
        </Link>
      </EmptyContent>
    </Empty>
  )
}
```
