# Aspect ratio

Keeps the shape of a picture while the width changes.

```tsx
import { AspectRatio } from "ordinalui/aspect-ratio"
```

## Do

- Put it around pictures, videos and maps, so that nothing jumps while they load.

## Parts

- `AspectRatio`: Keeps the shape of what is in it, so that nothing jumps when a picture or a map arrives. Takes everything `<div>` takes.

### AspectRatio

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `ratio` (required) | `number` |  | Width divided by height: `16 / 9`. |

## Samples

### Keeps its shape while the width changes

Nothing below it jumps when the picture has loaded.

```tsx
import { Calendar03Icon } from "@hugeicons/core-free-icons"
import { AspectRatio } from "ordinalui/aspect-ratio"
import { Icon } from "ordinalui/icon"

export function AspectRatioMediaExample() {
  return (
    <div className="w-64">
      <AspectRatio
        ratio={16 / 9}
        className="flex items-center justify-center rounded-2xl bg-muted text-muted-foreground"
      >
        <Icon icon={Calendar03Icon} className="size-6" />
      </AspectRatio>
    </div>
  )
}
```
