# Toggle group

Toggles side by side, one or several at a time.

```tsx
import { ToggleGroup, ToggleGroupItem } from "ordinalui/toggle-group"
```

## Do

- Use it for tools that work together, such as bold, italic and underlined.

## Avoid

- One choice out of a few. That is a `segment`.

## Keyboard

| Keys | What they do |
| --- | --- |
| `←` `→` | Moves between the toggles. |
| `Space` `Enter` | Turns it on or off. |

## Parts

- `ToggleGroup`: One choice, or several, from a short visible list. The items touch and share their borders; `spacing` sets them apart, in steps of 4px. Takes everything `Base UI ToggleGroup` takes.
- `ToggleGroupItem`: One of them. It looks as the group says; set `variant` and `size` there. Takes everything `Toggle` takes.

### ToggleGroup

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` |  |
| `variant` | `"default" \| "outline"` | `"default"` | `outline` has a border, for a toggle that stands alone. |
| `size` | `"xs" \| "sm" \| "default" \| "lg"` | `"default"` | 24, 28, 32 and 36px high. |
| `spacing` | `number` | `0` |  |
| `fullWidth` | `boolean` | `false` | Fills the row and shares it evenly. |

### ToggleGroupItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "outline"` | `"default"` | `outline` has a border, for a toggle that stands alone. |
| `size` | `"xs" \| "sm" \| "default" \| "lg"` | `"default"` | 24, 28, 32 and 36px high. |

## Samples

### Groups

Several on at once, or one at a time.

```tsx
import {
  GridViewIcon,
  LeftToRightListBulletIcon,
  TextBoldIcon,
  TextItalicIcon,
  TextUnderlineIcon,
} from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { ToggleGroup, ToggleGroupItem } from "ordinalui/toggle-group"

export function ToggleGroupModesExample() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ToggleGroup multiple defaultValue={["bold"]}>
        <ToggleGroupItem value="bold" aria-label="Bold">
          <Icon icon={TextBoldIcon} />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic">
          <Icon icon={TextItalicIcon} />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="Underline">
          <Icon icon={TextUnderlineIcon} />
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup variant="outline" defaultValue={["list"]}>
        <ToggleGroupItem value="list" aria-label="List">
          <Icon flip icon={LeftToRightListBulletIcon} />
        </ToggleGroupItem>
        <ToggleGroupItem value="board" aria-label="Board">
          <Icon icon={GridViewIcon} />
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}
```
