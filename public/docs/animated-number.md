# Animated number

A number that counts to its new value.

```tsx
import { AnimatedNumber } from "ordinalui/animated-number"
```

## Do

- Use it for a number that changes while people look at it.

## Avoid

- Numbers in tables. Moving digits make a column hard to read.

## Accessibility

- Screen readers get the final number once. With reduced motion it changes at once.

## Parts

- `AnimatedNumber`: Counts to the new value over 500ms. People who ask for less motion see the new value at once.

### AnimatedNumber

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` (required) | `number` |  |  |
| `format` | `(value: number) => string` | `(n) => n.toLocaleString("en")` |  |
| `duration` | `number` | `500` | How long the digits roll, in milliseconds. |

## Samples

### Counts to the new value

For a total that changes while you watch.

```tsx
"use client"

import * as React from "react"
import { AnimatedNumber } from "ordinalui/animated-number"
import { Button } from "ordinalui/button"
import { money } from "ordinalui/samples/data"

export function AnimatedNumberTotalExample() {
  const [value, setValue] = React.useState(248)
  return (
    <div className="flex items-center gap-4">
      <AnimatedNumber value={value} format={money} className="w-24 text-2xl font-medium" />
      <Button variant="outline" size="sm" onClick={() => setValue((v) => v + 36)}>
        Add brake pads
      </Button>
    </div>
  )
}
```
