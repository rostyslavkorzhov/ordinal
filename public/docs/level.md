# Level

Low, medium or high as three short bars, always with the word.

```tsx
import { Level } from "ordinalui/level"
```

## Do

- Always write the word next to it.

## Avoid

- More than three steps. That is a `progress` bar or a number.

## Parts

- `Level`: A few short bars: impact, priority, confidence. Always say the level in words as well. Takes everything `<span>` takes.

### Level

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` (required) | `number` |  |  |
| `max` | `number` | `3` |  |
| `tone` | `"default" \| "warning" \| "destructive" \| "success" \| "interactive"` | `"default"` | What the bars say. Keep `default` when more is neither good nor bad. |
| `label` | `string` |  | For screen readers. Leave it out when the word stands next to the bars. |

## Samples

### Three steps

The word is always there; the bars only make it quicker to find.

```tsx
import * as React from "react"
import { Level } from "ordinalui/level"

const levels = [
  ["Wait for the original part", "Low risk", 1, "success"],
  ["Use a part from another brand", "Some risk", 2, "warning"],
  ["Ride it as it is", "High risk", 3, "destructive"],
  ["Effort", "Medium", 2, "default"],
] as const

export function LevelTonesExample() {
  return (
    <dl className="grid w-full max-w-xs grid-cols-[1fr_auto] gap-x-6 gap-y-3 text-sm">
      {levels.map(([name, word, value, tone]) => (
        <React.Fragment key={name}>
          <dt>{name}</dt>
          <dd className="flex items-center gap-1.5 text-muted-foreground">
            <Level value={value} tone={tone} />
            {word}
          </dd>
        </React.Fragment>
      ))}
    </dl>
  )
}
```
