# Input

One line of text.

```tsx
import { Input, ClearableInput } from "ordinalui/input"
```

## Do

- Make the field about as wide as what people type.
- Set `type`, `inputMode` and `autoComplete`. Phones show the right keyboard then.
- Use `type="file"` for one file. For several, or for dragging, there is the `drop-area`.

## Avoid

- Numbers with steps or units. That is a `number-field` or a `unit-input`.

## Accessibility

- It needs a label: `FieldLabel`, or `aria-label` in a toolbar.

## Parts

- `Input`: One line of text. For several lines take a `Textarea`, for a number with steps a `NumberField`. Takes everything `<input>` takes.
- `ClearableInput`: An input with a clear button that fades in once there is something to clear. The text dissolves when it goes. Takes everything `<input>` takes.

### Input

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `valid` | `boolean` |  | Marks a checked, correct value with the success border. |
| `variant` | `"outline" \| "base" \| "subtle" \| "ghost" \| "inline"` | `"outline"` | `outline`: In forms. `base`: Grey, on a white page without other borders. `subtle`: A light grey fill without a border. `ghost`: Looks like text until somebody points at it. For fields inside a record. `inline`: Only the text, without a height of its own. |
| `size` | `"xs" \| "sm" \| "default" \| "lg"` | `"default"` | 24, 28, 32 and 36px high. |

### ClearableInput

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"outline" \| "base" \| "subtle" \| "ghost" \| "inline"` | `"outline"` | `outline`: In forms. `base`: Grey, on a white page without other borders. `subtle`: A light grey fill without a border. `ghost`: Looks like text until somebody points at it. For fields inside a record. `inline`: Only the text, without a height of its own. |
| `size` | `"xs" \| "sm" \| "default" \| "lg"` | `"default"` | 24, 28, 32 and 36px high. |
| `valid` | `boolean` |  | Marks a checked, correct value with the success border. |
| `value` (required) | `string` |  |  |
| `onValueChange` (required) | `(value: string) => void` |  |  |
| `clearLabel` | `string` | `"Clear"` | The name of the cross. |

## Samples

### Variants

Outlined on a page, filled inside a panel, bare inside a table.

```tsx
import { Input } from "ordinalui/input"

export function InputVariantsExample() {
  return (
    <div className="grid max-w-xl gap-3 sm:grid-cols-2">
      <Input placeholder="Outline" aria-label="Outline" />
      <Input variant="base" placeholder="Base" aria-label="Base" />
      <Input variant="subtle" placeholder="Subtle" aria-label="Subtle" />
      <Input variant="ghost" placeholder="Ghost" aria-label="Ghost" />
      <Input aria-invalid defaultValue="Not an address" aria-label="Invalid" />
      <Input disabled defaultValue="Locked" aria-label="Disabled" />
    </div>
  )
}
```

### Clear button

It appears with the first letter.

```tsx
"use client"

import * as React from "react"
import { ClearableInput } from "ordinalui/input"

export function InputClearableExample() {
  const [value, setValue] = React.useState("Halden")
  return (
    <ClearableInput
      className="max-w-xs"
      value={value}
      onValueChange={setValue}
      placeholder="Search customers"
      aria-label="Search customers"
    />
  )
}
```

### A file

The button of the browser in the same clothes. For more than one file use a drop area.

```tsx
import { Field, FieldDescription, FieldLabel } from "ordinalui/field"
import { Input } from "ordinalui/input"

export function InputFileExample() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="input-file">Photo of the damage</FieldLabel>
      <Input id="input-file" type="file" accept="image/*" />
      <FieldDescription>A phone offers its camera here.</FieldDescription>
    </Field>
  )
}
```
