# Textarea

Several lines of text.

```tsx
import { Textarea } from "ordinalui/textarea"
```

## Do

- Set `maxRows`, so that it grows with the text and then scrolls.

## Accessibility

- It needs a label, like an `input`.

## Parts

- `Textarea`: Grows with its content. `rows` sets the smallest height. Takes everything `<textarea>` takes.

### Textarea

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `valid` | `boolean` |  | Turns the border green. Say why under the field. |
| `maxRows` | `number` |  | Grows up to this many lines, then scrolls. |
| `rows` | `number` | `3` |  |
| `variant` | `"outline" \| "base" \| "subtle" \| "ghost" \| "inline"` | `"outline"` | The same looks as `Input`. |
| `size` | `"sm" \| "default"` | `"default"` | For 12 or 14px text. |
| `resizable` | `"true" \| "false" \| "quiet"` | `true` | `quiet` still resizes, without drawing the handle. |

## Samples

### Long text

It grows with what you write.

```tsx
import { Textarea } from "ordinalui/textarea"

export function TextareaGrowsExample() {
  return <Textarea className="max-w-md" placeholder="What did the customer notice?" aria-label="Notes" />
}
```

### A limit

It grows to four lines, then it scrolls. The second one can be resized, but shows no handle.

```tsx
import { Textarea } from "ordinalui/textarea"

export function TextareaLimitExample() {
  return (
    <div className="flex max-w-sm flex-col gap-4">
      <Textarea
        rows={1}
        maxRows={4}
        aria-label="Note"
        defaultValue={
          "Front light flickers on cobbles.\nCustomer rides 14 km a day.\nBattery 60% on arrival.\nCall before ordering parts.\nPick up after 17:00."
        }
      />
      <Textarea rows={2} resizable="quiet" aria-label="Message" placeholder="Write a message" />
    </div>
  )
}
```
