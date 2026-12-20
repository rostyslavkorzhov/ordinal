# Copyable

Values people take elsewhere: a number, an address, a key.

```tsx
import { CopyButton, Copyable } from "ordinalui/copyable"
```

## Do

- Use it for numbers and addresses people type into other programs.

## Accessibility

- The buttons name the value they copy, and say when it is done.

## Parts

- `CopyButton`: Copies text and says so for two seconds. Takes everything `Button` takes.
- `Copyable`: A value with a copy button, and a link button when there is a place to go. They show on hover and on focus. With `whole` a click anywhere on the value copies it, for numbers people take along all day. Takes everything `<span>` takes.

### CopyButton

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` (required) | `string` |  |  |
| `label` | `string` | `"Copy"` | The name of the button, such as "Copy the number". |
| `copiedLabel` | `string` | `"Copied"` | What the tooltip says after a click. |
| `onCopied` | `() => void` |  | Runs after the value is in the clipboard. |

### Copyable

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` (required) | `string` |  |  |
| `href` | `string` |  | Adds a second button that opens the value: `tel:`, `mailto:` or an address. |
| `align` | `"start" \| "end"` | `"start"` | `end` puts the buttons in front of the value, for numbers at the right edge. |
| `multiline` | `boolean` | `false` | Lets the value break, for addresses. |
| `whole` | `boolean` | `false` |  |
| `copyLabel` | `string` |  | The name of the copy button. |
| `openLabel` | `string` | `"Open"` | The name of the button that opens the value. |

## Samples

### Values people need elsewhere

The button shows on hover and focus and says when it worked.

```tsx
import { Copyable, CopyButton } from "ordinalui/copyable"

export function CopyableValuesExample() {
  return (
    <dl className="grid max-w-md grid-cols-[7rem_minmax(0,1fr)] items-baseline gap-y-2 text-sm">
      <dt className="text-muted-foreground">Frame number</dt>
      <dd>
        <Copyable value="HX-8841-K" />
      </dd>
      <dt className="text-muted-foreground">Phone</dt>
      <dd>
        <Copyable value="+49 30 5550 142" href="tel:+49305550142" />
      </dd>
      <dt className="text-muted-foreground">Address</dt>
      <dd>
        <Copyable multiline value="Harbour Street 14, 2nd yard, 10115 Halden" />
      </dd>
      <dt className="self-center text-muted-foreground">On its own</dt>
      <dd>
        <CopyButton variant="outline" size="sm" value="WO-1042">
          Copy the number
        </CopyButton>
      </dd>
    </dl>
  )
}
```

### The whole value

A click anywhere on it copies, for numbers people take along all day.

```tsx
import { Copyable } from "ordinalui/copyable"

export function CopyableWholeExample() {
  return (
    <div className="max-w-60">
      <Copyable whole value="FH-28841" copyLabel="Copy the frame number" />
    </div>
  )
}
```
