# Spinner

Something is happening.

```tsx
import { Spinner, InlineSpinner } from "ordinalui/spinner"
```

## Do

- Use it inside a button or a line of text.

## Avoid

- A whole page. Use a `skeleton` there.

## Accessibility

- It says `label`. Leave that out when the words stand next to it.

## Parts

- `Spinner`: A quarter arc on a faint ring, in the colour of the text around it. Add `text-interactive` when it stands alone. `size={null}` follows the icon size of whatever it sits in. `variant="rays"` is the eight fading spokes. Takes everything `<svg>` takes.
- `InlineSpinner`: A spinner inside a sentence, as high as the text around it. Takes everything `Spinner` takes.

### Spinner

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"xs" \| "sm" \| "default" \| "md" \| "lg"` | `"default"` |  |
| `variant` | `"circle" \| "rays"` | `"circle"` |  |
| `label` | `string` | `"Loading"` | What is loading, for screen readers. Leave out when the words are next to it. |

### InlineSpinner

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"xs" \| "sm" \| "default" \| "md" \| "lg"` | `"default"` |  |
| `variant` | `"circle" \| "rays"` |  |  |
| `label` | `string` |  | What is loading, for screen readers. Leave out when the words are next to it. |

## Samples

### Short waits

Anything longer than a second deserves a skeleton or a progress bar.

```tsx
import { Spinner } from "ordinalui/spinner"

export function SpinnerSizesExample() {
  return (
    <div className="flex items-center gap-4 text-muted-foreground">
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" />
    </div>
  )
}
```

### In a sentence

As high as the words around it.

```tsx
import { InlineSpinner } from "ordinalui/spinner"
import { Text } from "ordinalui/typography"

export function SpinnerInlineExample() {
  return (
    <Text>
      <InlineSpinner /> Sending 14 invoices. You can leave this page.
    </Text>
  )
}
```
