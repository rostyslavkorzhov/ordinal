# Count

A small number next to a label.

```tsx
import { Count } from "ordinalui/count"
```

## Do

- Show it only while there is something to count. Nobody needs a zero.
- Keep the filled looks for what waits for this person. Everything else is `secondary`.

## Accessibility

- Say in words what is counted, for example in the `aria-label` of the button around it.

## Parts

- `Count`: A number next to a label. It hides itself at zero unless you ask for it. Takes everything `<span>` takes.

### Count

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "secondary" \| "destructive" \| "outline"` | `"secondary"` | `default` asks for attention, `secondary` only informs, `destructive` is urgent. |
| `color` | `Hue` |  | Filled with a hue, or only outlined in it with `variant="outline"`. |
| `value` (required) | `number` |  |  |
| `max` | `number` | `999` | Shows "99+" above this number. |
| `size` | `"sm" \| "default"` | `"default"` | 16 or 18px high. |
| `placement` | `"top-start" \| "top-end" \| "bottom-start" \| "bottom-end"` |  | Pins the count to a corner of a `relative` parent, with a gap punched around it. |

## Samples

### Numbers

Next to a tab, on a button, at the end of a menu row.

```tsx
import { Count } from "ordinalui/count"

export function CountSizesExample() {
  return (
    <div className="flex items-center gap-4">
      <Count value={4} />
      <Count value={12} size="sm" />
      <Count value={3} variant="default" />
      <Count value={128} max={99} variant="secondary" />
    </div>
  )
}
```

### On a corner

In a hue, outlined, or on one of the four corners of a button or a picture.

```tsx
import { InboxIcon, Notification03Icon } from "@hugeicons/core-free-icons"
import { Avatar, AvatarFallback } from "ordinalui/avatar"
import { Button } from "ordinalui/button"
import { Count } from "ordinalui/count"
import { Icon } from "ordinalui/icon"

export function CountCornersExample() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Count value={7} color="blue" />
      <Count value={7} color="emerald" variant="outline" />
      <Count value={24} variant="outline" />
      <span className="relative">
        <Button variant="outline" size="icon" aria-label="Messages, 3 new">
          <Icon icon={Notification03Icon} />
        </Button>
        <Count value={3} size="sm" variant="destructive" placement="top-end" />
      </span>
      <span className="relative">
        <Avatar size="lg" color="violet" aria-label="Jonas Lind">
          <AvatarFallback>JL</AvatarFallback>
        </Avatar>
        <Count value={2} size="sm" color="violet" placement="bottom-end" />
      </span>
      <span className="relative">
        <Button variant="outline" size="icon" aria-label="Inbox, 5 new">
          <Icon icon={InboxIcon} />
        </Button>
        <Count value={5} size="sm" color="blue" placement="top-start" />
      </span>
    </div>
  )
}
```
