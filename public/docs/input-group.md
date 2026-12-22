# Input group

An input with icons, units or buttons inside its border.

```tsx
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
} from "ordinalui/input-group"
```

## Do

- Put units at the end and icons at the start.

## Avoid

- More than two buttons inside one field.

## Accessibility

- Only the input needs a label. Buttons inside need their own.

## Parts

- `InputGroup`: One border around an input and everything that belongs to it: icons, units, buttons. Takes everything `<div>` takes.
- `InputGroupAddon`: Something next to the text. A click on it goes to the input, unless it hits a button or a link. Takes everything `<div>` takes.
- `InputGroupButton`: A button inside the border, 4px smaller on every side, and its corners 4px tighter. Takes everything `Button` takes.
- `InputGroupText`: A unit, a prefix or a counter. Takes everything `<span>` takes.
- `InputGroupInput`: The field itself, without a border of its own. Takes everything `Input` takes.
- `InputGroupTextarea`: Several lines. The group grows with them. Takes everything `Textarea` takes.

### InputGroup

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"outline" \| "base" \| "subtle" \| "ghost" \| "inline" \| "raised"` | `"outline"` | `raised`: A white sheet with round corners, for the question to an assistant. |
| `size` | `"xs" \| "sm" \| "default" \| "lg"` | `"default"` | 24, 28, 32 and 36px high. |

### InputGroupAddon

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `align` | `"inline-start" \| "inline-end" \| "block-start" \| "block-end"` | `"inline-start"` | Before or after the text, or on a line of its own above or under it. |

### InputGroupButton

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` |  |
| `variant` | `"default" \| "outline" \| "subtle" \| "secondary" \| "glass" \| "destructive" \| "ghost" \| "muted" \| "link"` | `"ghost"` | `default`: The main action. One per view. `outline`: The other actions next to it. `subtle`: A quiet filled button, for toolbars on a white page. `secondary`: Filled in grey. For an action that stands alone but is not the main one. `glass`: See-through with a blur, for pictures and maps. `destructive`: Deletes or ends something. `ghost`: Only a background on hover. For icon buttons and rows of tools. `muted`: Like `ghost`, in grey until the pointer is on it. `link`: Looks like a link, acts like a button. |
| `size` | `"xs" \| "sm" \| "icon-3xs" \| "icon-2xs" \| "icon-xs" \| "icon-sm"` | `"xs"` | 24px, or 32px in a group with lines of its own. `icon-3xs` and `icon-2xs`, 16 and 20px, are for a group in `xs` and `sm`. |

## Samples

### Icons, units and buttons

One border around everything that belongs together.

```tsx
import { Mail01Icon, Search01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "ordinalui/input-group"

export function InputGroupAddonsExample() {
  return (
    <div className="grid max-w-xl gap-3 sm:grid-cols-2">
      <InputGroup>
        <InputGroupAddon>
          <Icon icon={Search01Icon} />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search orders" aria-label="Search orders" />
      </InputGroup>
      <InputGroup>
        <InputGroupInput defaultValue="248" inputMode="decimal" aria-label="Price" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>EUR</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup className="sm:col-span-2">
        <InputGroupAddon>
          <Icon icon={Mail01Icon} />
        </InputGroupAddon>
        <InputGroupInput placeholder="name@example.com" type="email" aria-label="Email" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="secondary">Invite</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
```

### A longer text with its own tools

The whole frame is one field, and a click anywhere in it starts writing.

```tsx
import { File01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "ordinalui/input-group"
import { Text } from "ordinalui/typography"

export function InputGroupTextExample() {
  return (
    <InputGroup className="max-w-md">
      <InputGroupTextarea placeholder="Write a note for the mechanic…" aria-label="Note" rows={3} />
      <InputGroupAddon align="block-end">
        <InputGroupButton size="icon-xs" aria-label="Attach a file">
          <Icon icon={File01Icon} />
        </InputGroupButton>
        <Text size="xs" tone="muted" className="ms-auto">
          0 of 500
        </Text>
        <InputGroupButton variant="default" size="xs">
          Save
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}
```
