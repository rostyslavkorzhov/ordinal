# Radio group

One answer out of a few.

```tsx
import { RadioGroup, RadioGroupItem } from "ordinalui/radio-group"
```

## Do

- Use it for two to six choices that need more than a word.
- Preselect the usual one.

## Avoid

- Short words next to each other. That is a `segment`.

## Keyboard

| Keys | What they do |
| --- | --- |
| `←` `→` `↑` `↓` | Picks the next choice. |
| `Tab` | Enters and leaves the group as one. |

## Accessibility

- Name the group with a `FieldLegend` or an `aria-label`.

## Parts

- `RadioGroup`: One of a few. Show two to five, all at once; for more take a select. Takes everything `Base UI RadioGroup` takes.
- `RadioGroupItem`: An 18px circle with a dot. It belongs to 14px text. Takes everything `Base UI Radio.Root` takes.

## Samples

### One of a few

Use Segment when the answers are single words.

```tsx
import { RadioGroup, RadioGroupItem } from "ordinalui/radio-group"

export function RadioGroupBasicExample() {
  return (
    <RadioGroup defaultValue="call" aria-label="How to reach the customer">
      {[
        ["call", "Call"],
        ["message", "Send a message"],
        ["none", "Wait for them to come in"],
      ].map(([value, label]) => (
        <label key={value} className="flex w-fit cursor-pointer items-center gap-2 text-sm">
          <RadioGroupItem value={value} />
          {label}
        </label>
      ))}
    </RadioGroup>
  )
}
```
