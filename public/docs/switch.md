# Switch

Turns one thing on or off, at once.

```tsx
import { Switch } from "ordinalui/switch"
```

## Do

- Use it for something that takes effect at once.

## Avoid

- A choice that counts after "Save". That is a `checkbox`.
- A label that changes with the state. "Book online" is right for on and off.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Space` `Enter` | Turns it on or off. |

## Accessibility

- It needs a label: `FieldLabel`, or `aria-label` in a table.

## Parts

- `Switch`: Takes effect at once. If a change needs saving, use a checkbox. 32 by 20px, or 28 by 18px in a menu or a popover. The three smallest sizes are for pictures of an interface, not for people to hit. Takes everything `Base UI Switch.Root` takes.

### Switch

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `tone` | `"interactive" \| "neutral"` | `"interactive"` | `neutral` is black, and white in the dark, for a page where the blue is needed for something else. |
| `color` | `Hue` |  | One of the 18 hues. |
| `size` | `"3xs" \| "2xs" \| "xs" \| "sm" \| "default" \| "lg" \| "xl"` | `"default"` | 12, 14, 16, 18, 20, 24 and 28px high. |

## Samples

### Takes effect at once

If there is a save button, use a checkbox. The small one is for rows in a popover.

```tsx
import { Switch } from "ordinalui/switch"

export function SwitchBasicExample() {
  return (
    <div className="flex items-center gap-4">
      <Switch defaultChecked aria-label="On" />
      <Switch aria-label="Off" />
      <Switch disabled aria-label="Disabled" />
      <Switch size="sm" defaultChecked aria-label="Small, on" />
      <Switch size="sm" aria-label="Small, off" />
    </div>
  )
}
```

### Sizes and colours

32 by 20px on a page, 28 by 18px in a menu. The smallest three are for pictures of an interface.

```tsx
import { Switch } from "ordinalui/switch"

export function SwitchLooksExample() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4">
        {(["3xs", "2xs", "xs", "sm", "default", "lg", "xl"] as const).map((size) => (
          <Switch key={size} size={size} defaultChecked aria-label={`Size ${size}`} />
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Switch tone="neutral" defaultChecked aria-label="Neutral" />
        <Switch color="emerald" defaultChecked aria-label="Emerald" />
        <Switch readOnly defaultChecked aria-label="Cannot be changed here" />
      </div>
    </div>
  )
}
```
