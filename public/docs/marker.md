# Marker

A line between messages: a day, a change, a person who joined.

```tsx
import { Marker, MarkerIcon, MarkerContent } from "ordinalui/marker"
```

## Do

- Use it between messages, for a new day or for what happened in between.

## Parts

- `Marker`: A line between messages or entries: a date, "Anna joined", "New since yesterday". Takes everything `<div>` takes.
- `MarkerIcon`: Takes everything `<span>` takes.
- `MarkerContent`: Takes everything `<span>` takes.

### Marker

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "separator" \| "border"` | `"default"` | `separator`: The words in the middle of a line. `border`: A line under the words. |
| `align` | `"center" \| "start"` | `"center"` | Which edge of the trigger it lines up with. |
| `tone` | `"default" \| "strong" \| "subtle"` | `"default"` |  |

## Samples

### Between messages

A day, a change of topic, a person joining.

```tsx
import { Marker, MarkerContent } from "ordinalui/marker"

export function MarkerDaysExample() {
  return (
    <div className="flex max-w-xl flex-col gap-4">
      <Marker variant="separator">
        <MarkerContent>Today</MarkerContent>
      </Marker>
      <Marker>
        <MarkerContent>Jonas joined the conversation</MarkerContent>
      </Marker>
    </div>
  )
}
```

### With an icon

For things that happened in between, not for messages.

```tsx
import { CheckmarkCircle02Icon, UserAdd01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { Marker, MarkerContent, MarkerIcon } from "ordinalui/marker"

export function MarkerEventsExample() {
  return (
    <div className="flex max-w-xl flex-col gap-3">
      <Marker>
        <MarkerIcon>
          <Icon icon={UserAdd01Icon} />
        </MarkerIcon>
        <MarkerContent>
          Priya joined from <a href="#Marker">the front desk</a>
        </MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerIcon>
          <Icon icon={CheckmarkCircle02Icon} />
        </MarkerIcon>
        <MarkerContent>The order was closed at 16:20</MarkerContent>
      </Marker>
    </div>
  )
}
```

### Strong and subtle

Strong for something new, subtle for a date people only skim past.

```tsx
import { Marker } from "ordinalui/marker"

export function MarkerTonesExample() {
  return (
    <div className="flex max-w-md flex-col gap-4">
      <Marker variant="separator" tone="strong">
        New since yesterday
      </Marker>
      <Marker variant="separator">Today</Marker>
      <Marker variant="separator" tone="subtle">
        14 September
      </Marker>
    </div>
  )
}
```
