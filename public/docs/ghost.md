# Ghost

The faint shape of content that is not there yet, with the empty message on top.

```tsx
import { GhostFade, GhostRows, GhostChart } from "ordinalui/ghost"
```

## Do

- Show the shape of what will be there, with one sentence and one button on top.

## Avoid

- Using it while something loads. That is a `skeleton`.

## Accessibility

- The shapes are hidden from screen readers.

## Parts

- `GhostFade`: An empty table, board or chart: its outline fades out downwards and the message sits below. The outline comes alive a little while the pointer is over it. Takes everything `<div>` takes.
- `GhostRows`: Rows of a table without any words in them. Takes everything `<div>` takes.
- `GhostChart`: Bars of a chart that has no numbers yet. Takes everything `<div>` takes.

### GhostFade

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `ghost` (required) | `React.ReactNode` |  | A `GhostRows`, `GhostChart` or anything of your own. |

### GhostRows

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `columns` | `number` | `4` |  |
| `rows` | `number` | `5` |  |

### GhostChart

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `bars` | `number` | `14` | How many bars. |

## Samples

### Before there is data

A pale outline of what will be here, with one sentence and one button on top.

```tsx
import { Button } from "ordinalui/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "ordinalui/empty"
import { GhostChart, GhostFade, GhostRows } from "ordinalui/ghost"

export function GhostTableExample() {
  return (
    <div className="grid w-full gap-6 lg:grid-cols-2">
      <GhostFade ghost={<GhostRows />}>
        <Empty variant="plain">
          <EmptyHeader>
            <EmptyTitle>No orders yet</EmptyTitle>
            <EmptyDescription>The first one shows up here as soon as a bike comes in.</EmptyDescription>
          </EmptyHeader>
          <Button size="sm">New order</Button>
        </Empty>
      </GhostFade>
      <GhostFade ghost={<GhostChart />}>
        <Empty variant="plain">
          <EmptyHeader>
            <EmptyTitle>Nothing to draw</EmptyTitle>
            <EmptyDescription>A chart needs at least one week with orders.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      </GhostFade>
    </div>
  )
}
```
