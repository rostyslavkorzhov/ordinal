# Colour picker

Any colour with a field, a slider and a code, or one of the eighteen hues.

```tsx
import { ColorPicker, HuePicker } from "ordinalui/color-picker"
```

## Do

- Offer the eighteen hues first (`HuePicker`). They work in both themes.

## Avoid

- Free colours for meaning. Nobody can tell which of two reds is the important one.

## Keyboard

| Keys | What they do |
| --- | --- |
| `←` `→` `↑` `↓` | Moves the colour by 1 percent. With Shift, by 10. |
| `Home` `End` | The two ends. |

## Accessibility

- Every field says its value in words, and the code can be typed.

## Parts

- `ColorPicker`: A free colour: a field for saturation and brightness, a track for the hue, an optional one for opacity, and the value as text. For tags and statuses use `HuePicker`, which only offers the hues of the system. Takes everything `<div>` takes.
- `HuePicker`: The hues of the system as 24px swatches. Arrow keys move and choose, like any radio group. Takes everything `<div>` takes.

### ColorPicker

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` | `string` |  |  |
| `defaultValue` | `string` | `"#615fff"` | The value it starts with, when the part keeps it by itself. |
| `onValueChange` | `(value: string) => void` |  |  |
| `alpha` | `boolean` | `false` | Adds the slider for transparency. |
| `disabled` | `boolean` | `false` |  |
| `labels` | `Partial<{ field, saturation, brightness, hue, opacity, eyedropper, format, value }>` |  | The words inside, for other languages. |

### HuePicker

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` | `Hue` |  |  |
| `onValueChange` | `(value: Hue) => void` |  |  |
| `options` | `readonly Hue[]` | `hues` | The hues to choose from. All 18 unless it is set. |
| `columns` | `number` | `9` |  |
| `disabled` | `boolean` | `false` |  |

## Samples

### Any colour

Drag in the field, use the arrow keys or type the value.

```tsx
"use client"

import * as React from "react"
import { Button } from "ordinalui/button"
import { ColorPicker } from "ordinalui/color-picker"
import { Popover, PopoverContent, PopoverTrigger } from "ordinalui/popover"

export function ColorPickerFreeExample() {
  const [color, setColor] = React.useState("#615fff")
  return (
    <div className="flex flex-wrap items-start gap-8">
      <ColorPicker className="w-64" value={color} onValueChange={setColor} />
      <ColorPicker className="w-64" defaultValue="#f6339a" alpha />
      <Popover>
        <PopoverTrigger render={<Button variant="outline" />}>
          <span className="size-4 rounded-sm" style={{ background: color }} /> {color}
        </PopoverTrigger>
        <PopoverContent>
          <ColorPicker value={color} onValueChange={setColor} />
        </PopoverContent>
      </Popover>
    </div>
  )
}
```

### One of the set

Labels and tags only take a hue of the system, so dark mode always works.

```tsx
"use client"

import * as React from "react"
import { HuePicker } from "ordinalui/color-picker"
import { hues, type Hue } from "ordinalui/lib/tokens"

export function ColorPickerHuesExample() {
  const [hue, setHue] = React.useState<Hue>("indigo")
  return (
    <div className="flex flex-wrap items-start gap-10">
      <HuePicker value={hue} onValueChange={setHue} aria-label="Colour of the label" />
      <HuePicker value={hue} onValueChange={setHue} options={hues.slice(0, 6)} columns={6} aria-label="Short list" />
    </div>
  )
}
```
