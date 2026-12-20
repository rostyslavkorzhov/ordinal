# Progress

How much is done.

```tsx
import { Progress, ProgressLabel, ProgressValue } from "ordinalui/progress"
```

## Do

- Use it when you know how far it is. Otherwise take a `spinner`.
- Say the number, too: "60%".

## Accessibility

- `ProgressLabel` is its name.

## Parts

- `Progress`: How far something is. `value={null}` runs without an end, for work nobody can measure. Children go above the bar. Takes everything `Base UI Progress.Root` takes.
- `ProgressLabel`: What is running, at the start of the row above the bar. Takes everything `Base UI Progress.Label` takes.
- `ProgressValue`: The percentage at the end of the row, or what the function between the tags makes of it. Takes everything `Base UI Progress.Value` takes.

### Progress

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `locale` | `string \| Locale \| readonly (string \| Locale)[]` | `"en"` | The language of dates and numbers, such as `"de"`. |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | 2, 6 and 8px high. |
| `tone` | `"default" \| "success" \| "warning" \| "destructive" \| "hue"` | `"default"` | What the bar says. `hue` follows the `hue-*` class around it. |
| `trackClassName` | `string` |  | Classes for the grey line behind the bar. |

## Samples

### How far along

With a label and the number, because a bar alone says little.

```tsx
import { Progress, ProgressLabel, ProgressValue } from "ordinalui/progress"

export function ProgressLabelledExample() {
  return (
    <div className="grid max-w-sm gap-5">
      <Progress value={60}>
        <ProgressLabel>Checklist</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Progress value={88} tone="warning">
        <ProgressLabel>Bench time used</ProgressLabel>
        <ProgressValue />
      </Progress>
    </div>
  )
}
```
