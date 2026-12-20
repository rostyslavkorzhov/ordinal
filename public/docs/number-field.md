# Number field

A number with steps, limits and a format.

```tsx
import { NumberField } from "ordinalui/number-field"
```

## Do

- Pass `format` for money, percent and units. People type only the number.
- Set `min` and `max` where there are limits.
- Use `controls="stacked"` or `"none"` in a side panel, where the number should stand in line with the other values.

## Avoid

- Numbers nobody counts with, such as a postcode. That is an `input`.

## Keyboard

| Keys | What they do |
| --- | --- |
| `↑` `↓` | One step. |
| `Shift ↑` `Shift ↓` | Ten steps. |
| `Alt ↑` `Alt ↓` | A tenth of a step. |
| `Home` `End` | Smallest and largest value, where they are set. |

## Parts

- `NumberField`: A number with a minus and a plus in one field. People can also type it or use the arrow keys. While the buttons are in use the number counts to its new value. Takes everything `Base UI NumberField.Root` takes.

### NumberField

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"outline" \| "base" \| "subtle" \| "ghost" \| "inline"` | `"outline"` | `outline`: In forms. `base`: Grey, on a white page without other borders. `subtle`: A light grey fill without a border. `ghost`: Looks like text until somebody points at it. For fields inside a record. `inline`: Only the text, without a height of its own. |
| `size` | `"xs" \| "sm" \| "default" \| "lg"` | `"default"` | 24, 28, 32 and 36px high. |
| `controls` | `"split" \| "stacked" \| "none"` | `"split"` | `split` has a minus before the number and a plus after it. `stacked` adds two small arrows to a full-width field, `none` leaves them out. |
| `placeholder` | `string` |  |  |
| `decreaseLabel` | `string` | `"Decrease"` | The name of the minus. |
| `increaseLabel` | `string` | `"Increase"` | The name of the plus. |

## Samples

### Steppers

Beside each other, stacked, or none. Arrow keys work in all of them.

```tsx
import { NumberField } from "ordinalui/number-field"

export function NumberFieldSteppersExample() {
  return (
    <div className="flex flex-wrap gap-3">
      <NumberField defaultValue={4} min={0} aria-label="Quantity" />
      <NumberField className="w-32" defaultValue={12} min={0} controls="stacked" aria-label="Hours" />
      <NumberField
        className="w-28"
        defaultValue={248}
        controls="none"
        format={{ style: "currency", currency: "EUR" }}
        aria-label="Price"
      />
    </div>
  )
}
```

### Units

Money, per cent and weight come from the format, so they follow the language.

```tsx
import { NumberField } from "ordinalui/number-field"

export function NumberFieldUnitsExample() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <NumberField
        defaultValue={48}
        step={5}
        locale="en-IE"
        format={{ style: "currency", currency: "EUR", maximumFractionDigits: 0 }}
        aria-label="Rate per hour"
      />
      <NumberField
        defaultValue={0.15}
        step={0.05}
        min={0}
        max={1}
        format={{ style: "percent" }}
        aria-label="Discount"
      />
      <div className="w-32">
        <NumberField
          controls="stacked"
          defaultValue={21}
          format={{ style: "unit", unit: "kilogram" }}
          aria-label="Weight"
        />
      </div>
    </div>
  )
}
```
