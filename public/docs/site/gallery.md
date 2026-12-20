# Picture row

Pictures that pass by slowly, edge to edge.

```tsx
import { SiteGallery, SiteGalleryItem } from "ordinalui/site/gallery"
```

## Do

- Use it for places and people, not for anything that has to be read.

## Accessibility

- A button stops the pictures. They stand still with reduced motion.

## Parts

- `SiteGallery`: Pictures that pass by slowly, edge to edge. They stop while someone looks at one, with the button, and for people who ask for less motion; then the row scrolls by hand. Takes everything `<section>` takes.
- `SiteGalleryItem`: `ratio` is width divided by height. All pictures share one height, so portraits and landscapes mix. Takes everything `<li>` takes.

### SiteGallery

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `label` (required) | `string` |  | What the pictures show, for screen readers. |
| `seconds` | `number` | `60` | Time for one full round. |
| `pauseLabel` | `string` | `"Pause"` | The name of the button while the pictures move. |
| `playLabel` | `string` | `"Play"` | The name of the button while they stand still. |

### SiteGalleryItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `ratio` | `number` | `4 / 3` |  |
| `caption` | `React.ReactNode` |  |  |

## Samples

### Pictures that pass by

They stop under the pointer, on focus and with the button.

```tsx
import { SiteGallery, SiteGalleryItem } from "ordinalui/site/gallery"
import { Hills } from "ordinalui/samples/hills"

export function SiteGalleryPicturesExample() {
  return (
    <SiteGallery label="From the workshop" seconds={50}>
      {(
        [
          [4 / 3, "Harbour Street, early", "day", 1],
          [3 / 4, "The van", "dusk", 2],
          [1, "Wheels", "day", 3],
          [4 / 3, "Last test ride", "night", 4],
          [3 / 4, "Mill Lane", "day", 7],
        ] as const
      ).map(([ratio, caption, mood, seed]) => (
        <SiteGalleryItem key={caption} ratio={ratio} caption={caption}>
          <Hills mood={mood} seed={seed} />
        </SiteGalleryItem>
      ))}
    </SiteGallery>
  )
}
```
