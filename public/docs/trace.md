# Trace

One line per tool call.

```tsx
import {
  Trace,
  TraceLine,
  TraceIcon,
  TraceTitle,
  TraceDescription,
  TraceCollapsible,
  TraceCollapsibleTrigger,
  TraceCollapsibleContent,
} from "ordinalui/trace"
```

## Do

- Say what happened in words, with the result at the end: "Searched orders, 8 found".

## Parts

- `Trace`: What an assistant or a job has done, one quiet line per step. Takes everything `<div>` takes.
- `TraceLine`: One step. With `render` it is a link or a button. Takes everything `<span>` takes.
- `TraceIcon`: In front of the title, or behind it and a little closer. Takes everything `<span>` takes.
- `TraceTitle`: Takes everything `<span>` takes.
- `TraceDescription`: A number or a time behind the title. Takes everything `<span>` takes.
- `TraceCollapsible`: A step with more to read. Who passes `open` also has to pass `onOpenChange`. Takes everything `Collapsible` takes.
- `TraceCollapsibleTrigger`: Takes everything `CollapsibleTrigger` takes.
- `TraceCollapsibleContent`: The line at its side starts under the middle of the icon. Takes everything `CollapsibleContent` takes.

### TraceLine

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `status` | `"running" \| "error" \| "pending"` |  | `running`: A light passes over the title. `pending`: Not begun yet. |

### TraceCollapsible

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `open` | `undefined` |  | Whether the collapsible panel is currently open. To render an uncontrolled collapsible, use the `defaultOpen` prop instead. |
| `onOpenChange` | `React.ComponentProps<typeof Collapsible>["onOpenChange"]` |  | Event handler called when the panel is opened or closed. |

## Samples

### Tool calls in one line each

For people who want to see what ran.

```tsx
import { Package01Icon, Search01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { Trace, TraceDescription, TraceIcon, TraceLine, TraceTitle } from "ordinalui/trace"

export function TraceLinesExample() {
  return (
    <Trace className="max-w-md">
      <TraceLine>
        <TraceIcon>
          <Icon icon={Search01Icon} />
        </TraceIcon>
        <TraceTitle>Searched orders</TraceTitle>
        <TraceDescription>8 found</TraceDescription>
      </TraceLine>
      <TraceLine status="running">
        <TraceIcon>
          <Icon icon={Package01Icon} />
        </TraceIcon>
        <TraceTitle>Checking stock</TraceTitle>
      </TraceLine>
    </Trace>
  )
}
```

### Folded

The outer line sums it up, the steps are one click away.

```tsx
import { Package01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "ordinalui/trace"

export function TraceFoldedExample() {
  return (
    <Trace className="max-w-md">
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <Icon icon={Package01Icon} />
            </TraceIcon>
            <TraceTitle>Ordered the missing parts</TraceTitle>
            <TraceDescription>3 steps</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <TraceLine>
            <TraceTitle>Compared two suppliers</TraceTitle>
          </TraceLine>
          <TraceLine>
            <TraceTitle>Sent the order</TraceTitle>
            <TraceDescription>€84</TraceDescription>
          </TraceLine>
          <TraceLine status="pending">
            <TraceTitle>Add them to the stock</TraceTitle>
          </TraceLine>
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine status="error">
            <TraceTitle>Could not reach the supplier</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <TraceLine status="error">
            <TraceDescription>No answer after 30 seconds</TraceDescription>
          </TraceLine>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}
```
