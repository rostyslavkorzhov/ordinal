# Stage ring

How far a piece of work has come: dotted, a ring that closes, then a tick.

```tsx
import { StageRing } from "ordinalui/stage-ring"
```

## Do

- Put it in front of the word of a stage: in a pill, above a column, in a legend.
- Give a stage the same place and the same colour everywhere.

## Avoid

- The share of one task. That is `progress`.

## Accessibility

- It is skipped next to its word. Where it stands alone, it needs a `label`.

## Parts

- `StageRing`: How far a piece of work has come: dotted before it starts, then a ring that closes, then a disc with a tick. So a stage can be told from the next one without its colour. The word belongs next to it. Takes everything `<svg>` takes.

### StageRing

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` (required) | `number` |  | How many steps are behind it. At 0 it waits, at `max` it is done. |
| `max` | `number` | `3` | How many steps there are. |
| `color` | `Hue` | `"gray"` | The colour of the stage. The same one that its pill, its column and its bar in a chart have. |
| `label` | `string` |  | For screen readers. Leave it out when the word stands next to the ring. |

## Samples

### Steps of a piece of work

Dotted while it waits, a ring that closes while it runs, a tick when it is done.

```tsx
import { StageRing } from "ordinalui/stage-ring"
import { stages, steps } from "ordinalui/samples/data"

export function StageRingStepsExample() {
  return (
    <div className="flex flex-wrap items-center gap-5 text-sm">
      {steps.map((step) => (
        <span key={step} className="flex items-center gap-1.5">
          <StageRing value={stages[step].at} color={stages[step].color} /> {stages[step].label}
        </span>
      ))}
    </div>
  )
}
```

### More steps and sizes

Say how many there are with `max`. Alone, the ring needs a `label`.

```tsx
import { StageRing } from "ordinalui/stage-ring"

export function StageRingMoreExample() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      {[0, 1, 2, 3, 4, 5, 6].map((value) => (
        <StageRing key={value} value={value} max={6} color="violet" label={`${value} of 6 steps done`} />
      ))}
      <StageRing value={2} max={3} color="emerald" label="2 of 3 checks passed" className="size-5" />
    </div>
  )
}
```
