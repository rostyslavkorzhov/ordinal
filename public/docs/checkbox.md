# Checkbox

Turns options on and off, one by one or as a group.

```tsx
import { Checkbox, CheckboxGroup } from "ordinalui/checkbox"
```

## Do

- Use it for several choices, or for one that counts only after saving.

## Avoid

- Something that takes effect at once. That is a `switch`.
- One answer out of a few. That is a `radio-group`.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Space` | Ticks or clears the box. |

## Accessibility

- Put it into a `Field` with a `FieldLabel`. In a table, name it with `aria-label`.

## Parts

- `Checkbox`: Takes everything `Base UI Checkbox.Root` takes.
- `CheckboxGroup`: Shares one value across checkboxes, and gives you a "select all" parent for free. Takes everything `Base UI CheckboxGroup` takes.

### Checkbox

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "ghost"` | `"default"` | `ghost` shows only the tick, for lists where a box in every row is too much. |
| `color` | `Hue` |  | One of the 18 hues. |
| `strike` | `boolean` |  | Strikes the label of the same `Field` through once this is ticked. For to-dos. |
| `size` | `"2xs" \| "xs" \| "sm" \| "default" \| "lg" \| "xl"` | `"default"` | 12, 14, 16, 18, 20 and 24px. The default belongs to 14px text. |

## Samples

### States

The third state means: some of what is below is checked.

```tsx
import { Checkbox } from "ordinalui/checkbox"

export function CheckboxStatesExample() {
  return (
    <div className="flex items-center gap-4">
      <Checkbox aria-label="Off" />
      <Checkbox defaultChecked aria-label="On" />
      <Checkbox indeterminate aria-label="Partly" />
      <Checkbox disabled aria-label="Disabled" />
      <Checkbox aria-invalid aria-label="Required and empty" />
      <Checkbox aria-invalid defaultChecked aria-label="Wrong choice" />
    </div>
  )
}
```

### A list of them

The label is part of the target.

```tsx
import { Checkbox, CheckboxGroup } from "ordinalui/checkbox"

export function CheckboxGroupExample() {
  return (
    <CheckboxGroup defaultValue={["brakes", "lights"]} aria-label="Checked parts">
      {[
        ["brakes", "Brakes"],
        ["gears", "Gears"],
        ["lights", "Lights and reflectors"],
      ].map(([value, label]) => (
        <label key={value} className="flex w-fit cursor-pointer items-center gap-2 text-sm">
          <Checkbox value={value} />
          {label}
        </label>
      ))}
    </CheckboxGroup>
  )
}
```

### Sizes and colours

18px is the usual size, 12 and 14px are for pictures of an interface. A hue repeats the colour of what the box switches on.

```tsx
import { Checkbox } from "ordinalui/checkbox"
import type { Hue } from "ordinalui/lib/tokens"

export function CheckboxLooksExample() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      {(["2xs", "xs", "sm", "default", "lg", "xl"] as const).map((size) => (
        <Checkbox key={size} size={size} defaultChecked aria-label={`Size ${size}`} />
      ))}
      {(["emerald", "amber", "violet"] as Hue[]).map((color) => (
        <Checkbox key={color} color={color} defaultChecked aria-label={color} />
      ))}
      <Checkbox variant="ghost" defaultChecked aria-label="Only the tick" />
    </div>
  )
}
```

### To-dos

What is done is struck through, so the eye jumps to what is left.

```tsx
import { Checkbox } from "ordinalui/checkbox"
import { Field, FieldLabel } from "ordinalui/field"

export function CheckboxTodoExample() {
  return (
    <div className="flex flex-col gap-3">
      {["Check the brake pads", "True the front wheel", "Call Mara Ellison"].map((task, i) => (
        <Field key={task} orientation="horizontal">
          <Checkbox id={`todo-${i}`} strike defaultChecked={i === 0} />
          <FieldLabel htmlFor={`todo-${i}`}>{task}</FieldLabel>
        </Field>
      ))}
    </div>
  )
}
```
