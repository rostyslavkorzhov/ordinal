# Native select

The list of the operating system in the look of this one.

```tsx
import { NativeSelect, NativeSelectOption, NativeSelectOptGroup } from "ordinalui/native-select"
```

## Do

- Use it on phones and in long forms, where the list of the system is quicker.

## Avoid

- Options with icons or descriptions. That is a `select`.

## Parts

- `NativeSelect`: The select of the browser in our clothes. On a phone it opens the list people know from there. Takes everything `<select>` takes.
- `NativeSelectOption`: Takes everything `<option>` takes.
- `NativeSelectOptGroup`: Takes everything `<optgroup>` takes.

### NativeSelect

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"default" \| "sm"` | `"default"` | 32 or 28px high. |

## Samples

### The system's own list

The best choice on a phone, and in a dense form.

```tsx
import { NativeSelect, NativeSelectOption } from "ordinalui/native-select"
import { people } from "ordinalui/samples/data"

export function NativeSelectBasicExample() {
  return (
    <NativeSelect defaultValue="tomasz" aria-label="Mechanic">
      {people.map((person) => (
        <NativeSelectOption key={person.id} value={person.id}>
          {person.name}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  )
}
```

### With groups

The phone shows its own picker, headings included.

```tsx
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "ordinalui/native-select"

const places = [
  { value: "Harbour Street", items: ["Stand 1", "Stand 2", "Wheel bench"] },
  { value: "Mill Lane", items: ["Stand A", "Stand B", "Battery bench"] },
]

export function NativeSelectGroupsExample() {
  return (
    <NativeSelect className="w-56" aria-label="Place" defaultValue="stand-1">
      {places.map((group) => (
        <NativeSelectOptGroup key={group.value} label={group.value}>
          {group.items.map((item) => (
            <NativeSelectOption key={item} value={item.toLowerCase().replaceAll(" ", "-")}>
              {item}
            </NativeSelectOption>
          ))}
        </NativeSelectOptGroup>
      ))}
    </NativeSelect>
  )
}
```
