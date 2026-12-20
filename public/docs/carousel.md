# Carousel

Cards or pictures that scroll sideways.

```tsx
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "ordinalui/carousel"
```

## Do

- Let the next card peek in from the edge, so people see that there is more.

## Avoid

- Anything people must not miss. Few go past the second card.

## Keyboard

| Keys | What they do |
| --- | --- |
| `←` `→` | The card before and after. |

## Accessibility

- The carousel needs an `aria-label`. Every slide says its place.

## Parts

- `Carousel`: Slides in a row that can be pushed with a finger, the mouse, the arrow keys or two buttons. Takes everything `<div>` takes.
- `CarouselContent`: The window the slides move behind. The slides bring 16px of room with them, and the row takes the first of it back. Takes everything `<div>` takes.
- `CarouselItem`: One slide, as wide as the window. `basis-1/3` shows three at once. Takes everything `<div>` takes.
- `CarouselPrevious`: Takes everything `Button` takes.
- `CarouselNext`: Takes everything `Button` takes.

### Carousel

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` |  |
| `options` | `Parameters<typeof useEmbla>[0]` |  | The options of Embla, such as `{ align: "start", loop: true }`. |
| `plugins` | `Parameters<typeof useEmbla>[1]` |  | Plugins of Embla, such as autoplay. |
| `onReady` | `(api: NonNullable<CarouselApi>) => void` |  | Hands you the Embla object to steer the carousel from outside. |

## Types

`CarouselApi` is `UseEmblaCarouselType[1]`.

## Samples

### Sideways

For pictures and cards that are nice to see but not needed.

```tsx
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "ordinalui/carousel"

export function CarouselCardsExample() {
  return (
    <Carousel className="mx-10 max-w-lg" options={{ align: "start" }}>
      <CarouselContent>
        {["Touring", "Cargo", "City", "Gravel", "Children"].map((name) => (
          <CarouselItem key={name} className="basis-1/3">
            <div className="flex h-28 items-end rounded-2xl border border-transparent bg-muted p-3 text-sm font-medium">
              {name}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}
```
