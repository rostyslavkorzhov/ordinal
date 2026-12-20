# Unit input

A number with a unit. Changing the unit converts the number.

```tsx
import { UnitInput } from "ordinalui/unit-input"
```

## Do

- Give every unit its `factor`. Changing the unit then keeps the length and not the number.

## Keyboard

| Keys | What they do |
| --- | --- |
| `↑` `↓` | One step. |
| `Shift ↑` `Shift ↓` | Ten steps. |
| `Enter` | Takes over what was typed, also with the unit: "2 m". |

## Parts

- `UnitInput`: A number and its unit in one field. People can type "12 cm" and the unit follows. Arrow keys change the number. Takes everything `InputGroupInput` takes.

### UnitInput

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `valid` | `boolean` |  | Marks a checked, correct value with the success border. |
| `value` (required) | `number \| null` |  |  |
| `onValueChange` (required) | `(value: number \| null) => void` |  |  |
| `unit` (required) | `string` |  | The unit that is chosen. |
| `onUnitChange` | `(unit: string) => void` |  |  |
| `units` (required) | `Unit[]` |  | The units, with the factor that turns one into another. |
| `step` | `number` | `1` | How far an arrow key changes the number. |
| `min` | `number` | `-Infinity` |  |
| `max` | `number` | `Infinity` |  |
| `unitLabel` | `string` | `"Unit"` | The name of the menu with the units. |

## Types

### Unit

| Field | Type |  |
| --- | --- | --- |
| `value` (required) | `string` |  |
| `label` | `string` |  |
| `factor` | `number` | How many of the smallest unit one of these is. With it, changing the unit converts the number. |
| `digits` | `number` | Decimals to keep after converting. |

## Samples

### A number with its unit

Changing the unit converts the number.

```tsx
"use client"

import * as React from "react"
import { Field, FieldLabel } from "ordinalui/field"
import { UnitInput } from "ordinalui/unit-input"

export function UnitInputLengthExample() {
  const [length, setLength] = React.useState<number | null>(1250)
  const [unit, setUnit] = React.useState("mm")
  const [pressure, setPressure] = React.useState<number | null>(4.5)
  return (
    <div className="flex flex-wrap gap-4">
      <Field className="w-52">
        <FieldLabel htmlFor="unit-length">Length of the cable</FieldLabel>
        <UnitInput
          id="unit-length"
          value={length}
          onValueChange={setLength}
          unit={unit}
          onUnitChange={setUnit}
          units={[
            { value: "mm", label: "mm", factor: 1, digits: 0 },
            { value: "cm", label: "cm", factor: 10, digits: 1 },
            { value: "m", label: "m", factor: 1000, digits: 3 },
          ]}
        />
      </Field>
      <Field className="w-52">
        <FieldLabel htmlFor="unit-pressure">Tyre pressure</FieldLabel>
        <UnitInput
          id="unit-pressure"
          value={pressure}
          onValueChange={setPressure}
          step={0.5}
          min={0}
          max={8}
          unit="bar"
          units={[{ value: "bar", label: "bar", factor: 1, digits: 1 }]}
        />
      </Field>
    </div>
  )
}
```
