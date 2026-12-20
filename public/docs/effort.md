# Effort

How long the assistant may think, as a small picture and as a menu.

```tsx
import { EffortMatrix, EffortPicker } from "ordinalui/effort"
```

## Do

- Describe every level in one sentence. People choose by what they get, not by the name.

## Keyboard

| Keys | What they do |
| --- | --- |
| `←` `→` `↑` `↓` | One step. |
| `Shift ←` `Shift →` `Page Up` `Page Down` | Ten steps. |
| `Home` `End` | The two ends. |

## Accessibility

- The picture is decoration. The slider next to it says the level.

## Parts

- `EffortMatrix`: A field of dots that fills up with the level. It is a picture; the control next to it carries the meaning. Takes everything `<div>` takes.
- `EffortPicker`: How long an assistant may think before it answers. Put it in a popover next to the prompt. Takes everything `<div>` takes.

### EffortMatrix

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `level` (required) | `number` |  | The level that is chosen, from 0. |
| `levels` (required) | `number` |  | How many levels there are. |
| `color` | `Hue` | `"blue"` | One of the 18 hues. |

### EffortPicker

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `levels` (required) | `EffortLevel[]` |  |  |
| `value` (required) | `string` |  |  |
| `onValueChange` (required) | `(value: string) => void` |  |  |
| `label` | `string` | `"Effort"` | The name of the slider. |
| `color` | `Hue` |  | One of the 18 hues. |

## Types

### EffortLevel

| Field | Type |  |
| --- | --- | --- |
| `value` (required) | `string` |  |
| `label` (required) | `string` |  |
| `description` | `string` | What people get and what it costs them. |

## Samples

### How much the work takes

The dots grow with the level.

```tsx
"use client"

import * as React from "react"
import { EffortPicker } from "ordinalui/effort"

export function EffortLevelsExample() {
  const [value, setValue] = React.useState("medium")
  return (
    <EffortPicker
      className="max-w-72"
      value={value}
      onValueChange={setValue}
      levels={[
        { value: "small", label: "Small", description: "Under an hour, one person." },
        { value: "medium", label: "Medium", description: "Half a day, one stand." },
        { value: "large", label: "Large", description: "A day or more, needs a plan." },
      ]}
    />
  )
}
```

### Only the picture

It needs a control or a word beside it that says the same.

```tsx
import { EffortMatrix } from "ordinalui/effort"
import { Text } from "ordinalui/typography"

export function EffortPictureExample() {
  return (
    <div className="flex flex-wrap gap-6">
      {["Quick", "Careful", "Thorough"].map((name, i) => (
        <div key={name} className="flex flex-col items-center gap-2">
          <EffortMatrix level={i + 1} levels={3} className="h-16 w-40" />
          <Text size="xs" tone="muted">
            {name}
          </Text>
        </div>
      ))}
    </div>
  )
}
```
