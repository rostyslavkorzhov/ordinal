# Skeleton

The outline of what is still loading.

```tsx
import { Skeleton, TextSkeleton, SkeletonReveal } from "ordinalui/skeleton"
```

## Do

- Draw the shape of what will come, and only when it takes longer than half a second.

## Avoid

- A skeleton for a button or a menu. Those can be there at once.

## Accessibility

- `SkeletonReveal` says that the part is busy. The shapes are hidden.

## Parts

- `Skeleton`: A placeholder block with the corners of a line of text. Give it the size, and if need be the radius, of what is coming. Takes everything `<div>` takes.
- `TextSkeleton`: A placeholder for one word or number. It takes its height from the text around it. Takes everything `<span>` takes.
- `SkeletonReveal`: Cross-fades from a skeleton to the loaded content, so nothing pops in. Takes everything `<div>` takes.

### TextSkeleton

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `width` | `string` | `"5em"` | About as wide as the text will be: `8ch`. |

### SkeletonReveal

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `loading` (required) | `boolean` |  |  |
| `skeleton` (required) | `React.ReactNode` |  | What is shown while `loading` is set. |

## Samples

### Loading

The outline of what is coming, then the real thing fades in over it.

```tsx
"use client"

import * as React from "react"
import { Button } from "ordinalui/button"
import { Skeleton, SkeletonReveal, TextSkeleton } from "ordinalui/skeleton"

export function SkeletonRevealExample() {
  const [loading, setLoading] = React.useState(true)
  return (
    <div className="flex max-w-sm flex-col items-start gap-4">
      <SkeletonReveal
        loading={loading}
        className="w-full"
        skeleton={
          <div className="flex items-center gap-3">
            <Skeleton className="size-9 rounded-full" />
            <div className="flex flex-col gap-1.5">
              <TextSkeleton width="9em" />
              <TextSkeleton width="6em" />
            </div>
          </div>
        }
      >
        <div className="flex items-center gap-3 text-sm">
          <span className="flex size-9 items-center justify-center rounded-full bg-muted text-muted-foreground">
            HC
          </span>
          <div>
            <div className="font-medium">Halden Couriers</div>
            <div className="text-muted-foreground">8 bikes</div>
          </div>
        </div>
      </SkeletonReveal>
      <Button variant="outline" size="sm" onClick={() => setLoading((on) => !on)}>
        {loading ? "Finish loading" : "Load again"}
      </Button>
    </div>
  )
}
```
