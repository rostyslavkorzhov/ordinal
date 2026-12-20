# Thumbnail

A file someone sent in a conversation: picture, name and where it came from.

```tsx
import {
  Thumbnail,
  ThumbnailMedia,
  ThumbnailContent,
  ThumbnailTitle,
  ThumbnailDescription,
} from "ordinalui/thumbnail"
```

## Do

- Use it for a file in a conversation.

## Avoid

- A file people are adding. That is an `attachment`.

## Parts

- `Thumbnail`: A file in a conversation: a 40px picture, its name and where it came from. Without a picture the text keeps its own padding. Takes everything `<div>` takes.
- `ThumbnailMedia`: Put an `<img>` in it, or an icon for files that have no picture. Takes everything `<span>` takes.
- `ThumbnailContent`: Takes everything `<div>` takes.
- `ThumbnailTitle`: Takes everything `<span>` takes.
- `ThumbnailDescription`: Takes everything `<span>` takes.

### Thumbnail

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "outline" \| "ghost"` | `"default"` | The ground: grey, a border, or none. |

## Samples

### A file someone sent

The picture, its name and where it came from.

```tsx
import { File01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import {
  Thumbnail,
  ThumbnailContent,
  ThumbnailDescription,
  ThumbnailMedia,
  ThumbnailTitle,
} from "ordinalui/thumbnail"
import { Hills } from "ordinalui/samples/hills"

export function ThumbnailFilesExample() {
  return (
    <div className="flex flex-wrap gap-3">
      <Thumbnail>
        <ThumbnailMedia>
          <Hills />
        </ThumbnailMedia>
        <ThumbnailContent>
          <ThumbnailTitle>halden-route.jpg</ThumbnailTitle>
          <ThumbnailDescription>Sent by Ines Halden</ThumbnailDescription>
        </ThumbnailContent>
      </Thumbnail>
      <Thumbnail>
        <ThumbnailMedia>
          <Icon icon={File01Icon} />
        </ThumbnailMedia>
        <ThumbnailContent>
          <ThumbnailTitle>Checklist.pdf</ThumbnailTitle>
          <ThumbnailDescription>2 pages</ThumbnailDescription>
        </ThumbnailContent>
      </Thumbnail>
    </div>
  )
}
```

### Grounds

Filled in a conversation, a thin line on a page, nothing at all in a list that has its own rows.

```tsx
import { File01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import {
  Thumbnail,
  ThumbnailContent,
  ThumbnailDescription,
  ThumbnailMedia,
  ThumbnailTitle,
} from "ordinalui/thumbnail"

export function ThumbnailGroundsExample() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["default", "outline", "ghost"] as const).map((variant) => (
        <Thumbnail key={variant} variant={variant}>
          <ThumbnailMedia>
            <Icon icon={File01Icon} />
          </ThumbnailMedia>
          <ThumbnailContent>
            <ThumbnailTitle>Checklist.pdf</ThumbnailTitle>
            <ThumbnailDescription>2 pages</ThumbnailDescription>
          </ThumbnailContent>
        </Thumbnail>
      ))}
    </div>
  )
}
```
