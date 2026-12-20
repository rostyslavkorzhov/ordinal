# Toggle

A button that stays pressed.

```tsx
import { Toggle } from "ordinalui/toggle"
```

## Do

- Use it for a tool that stays on, such as "Bold" or "Inspect".

## Avoid

- A setting. That is a `switch`.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Space` `Enter` | Turns it on or off. |

## Accessibility

- The name stays the same when it is on. Icons alone need an `aria-label`.

## Parts

- `Toggle`: A button that stays on until pressed again. Takes everything `Base UI Toggle` takes.

### Toggle

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "outline"` | `"default"` | `outline` has a border, for a toggle that stands alone. |
| `size` | `"xs" \| "sm" \| "default" \| "lg"` | `"default"` | 24, 28, 32 and 36px high. |

## Samples

### On and off

A toggle keeps its state; a button does not.

```tsx
import { PinIcon, TextBoldIcon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { Toggle } from "ordinalui/toggle"

export function ToggleStatesExample() {
  return (
    <div className="flex items-center gap-2">
      <Toggle aria-label="Pin" defaultPressed>
        <Icon icon={PinIcon} />
      </Toggle>
      <Toggle aria-label="Bold">
        <Icon icon={TextBoldIcon} />
      </Toggle>
      <Toggle variant="outline">Show done</Toggle>
    </div>
  )
}
```
