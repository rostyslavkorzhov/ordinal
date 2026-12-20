# Slider

A value, or two, on a line.

```tsx
import { Slider } from "ordinalui/slider"
```

## Do

- Use it when the rough place matters more than the number.

## Avoid

- Exact values. That is a `number-field`.

## Keyboard

| Keys | What they do |
| --- | --- |
| `←` `→` `↑` `↓` | One step. |
| `Shift ←` `Shift →` `Page Up` `Page Down` | Ten steps. |
| `Home` `End` | The two ends. |

## Accessibility

- Set `label`. `valueText` turns the number into words: "Firm".

## Parts

- `Slider`: Pass an array for a range. `showValue` prints the number next to the label. `steps` draws a dot on the track for every step, `marks` prints labels under it. Takes everything `Base UI Slider.Root` takes.

### Slider

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `defaultValue` | `number \| readonly number[]` |  | The value it starts with, when the part keeps it by itself. |
| `locale` | `string \| Locale \| readonly (string \| Locale)[]` | `"en"` | The language of dates and numbers, such as `"de"`. |
| `max` | `number` | `100` | The maximum allowed value of the slider. Should not be equal to min. |
| `min` | `number` | `0` | The minimum allowed value of the slider. Should not be equal to max. |
| `orientation` | `Orientation` | `"horizontal"` | The component orientation. |
| `step` | `number` | `1` | The granularity with which the slider can step through values. (A "discrete" slider.) The `min` prop serves as the origin for the valid values. We recommend (max - min) to be evenly divisible by the step. |
| `label` | `string` |  |  |
| `showValue` | `boolean` | `false` |  |
| `tone` | `"interactive" \| "neutral"` | `"interactive"` | `neutral` is black, and white in the dark, for a page where the blue is needed for something else. |
| `steps` | `boolean` | `false` |  |
| `marks` | `SliderMark[]` |  |  |
| `valueText` | `(value: number) => string` |  | What a screen reader says instead of the bare number, such as "Medium" or "3 days". |

## Types

`SliderMark` is `number | { value: number; label?: React.ReactNode }`.

## Samples

### A value where the direction matters more than the exact number

The thumb moves by arrow keys too.

```tsx
import { Slider } from "ordinalui/slider"

export function SliderBasicExample() {
  return (
    <div className="grid max-w-sm gap-6">
      <Slider
        defaultValue={0.4}
        label="Deposit"
        showValue
        format={{ style: "percent", maximumFractionDigits: 0 }}
        max={1}
        step={0.05}
      />
      <Slider defaultValue={[20, 70]} label="Price range" showValue />
    </div>
  )
}
```

### Steps, words and ranges

Dots show where the handle can stop. Screen readers hear the word, not the number.

```tsx
"use client"

import { Slider } from "ordinalui/slider"

const pressure = ["Soft", "Comfortable", "Firm", "Hard"]

export function SliderStepsExample() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <Slider
        label="Tyre pressure"
        defaultValue={1}
        max={3}
        steps
        valueText={(value) => pressure[value]}
        marks={pressure.map((label, value) => ({ value, label }))}
      />
      <Slider label="Price from and to" showValue defaultValue={[60, 240]} max={400} step={10} />
      <Slider label="Volume" tone="neutral" defaultValue={40} />
      <Slider label="Locked" defaultValue={70} disabled />
    </div>
  )
}
```
