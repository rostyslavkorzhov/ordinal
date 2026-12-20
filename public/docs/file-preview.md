# File preview

A picture of a file by its kind, as a tile, an icon or a folder.

```tsx
import { FileIcon, FilePreview, FolderMark, FileTile } from "ordinalui/file-preview"
```

## Do

- Ask `fileKind(name)` for the kind, so that a file looks the same everywhere.

## Accessibility

- The name stands under the tile. Keep `alt` empty then.

## Parts

- `FileIcon`: The icon for a file. Takes everything `Icon` takes.
- `FilePreview`: What a file looks like before it is opened: the picture itself, or a sheet of paper that stands for it. Takes everything `<div>` takes.
- `FolderMark`: A folder in the colour people gave it. Takes everything `<span>` takes.
- `FileTile`: A 40px tile for a file or a page in a row, next to its name. Takes everything `<span>` takes.

### FileIcon

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `name` | `string` |  |  |
| `kind` | `"document" \| "sheet" \| "image" \| "pdf" \| "video" \| "audio" \| "other"` |  | What `fileKind(name)` returns. |

### FilePreview

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `kind` | `"document" \| "sheet" \| "image" \| "pdf" \| "video" \| "audio" \| "other"` |  | What `fileKind(name)` returns. |
| `name` | `string` |  |  |
| `src` | `string` |  | A picture. Without one the kind of file is drawn. |
| `alt` | `string` | `""` | What the picture shows. Leave it empty when the name of the file is next to it. |
| `ratio` | `number` | `4 / 3` | Width divided by height. |

### FolderMark

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `color` | `Hue` |  | One of the 18 hues. |

### FileTile

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `kind` | `"document" \| "sheet" \| "image" \| "pdf" \| "video" \| "audio" \| "other"` |  | What `fileKind(name)` returns. |
| `name` | `string` |  |  |
| `src` | `string` |  | A picture. Without one the kind of file is drawn. |

## Samples

### Files without a picture

The sheet shows what kind of file it is before anyone opens it.

```tsx
import { FilePreview, type FileKind } from "ordinalui/file-preview"

const kinds: [FileKind, string][] = [
  ["document", "School contract.docx"],
  ["sheet", "Price list 2027.xlsx"],
  ["pdf", "Frame certificate.pdf"],
  ["image", "Frame number.jpg"],
  ["video", "Noise in gear 4.mp4"],
  ["audio", "Message.m4a"],
  ["other", "September.zip"],
]

export function FilePreviewKindsExample() {
  return (
    <ul className="grid w-full max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
      {kinds.map(([kind, name]) => (
        <li key={kind} className="flex min-w-0 flex-col gap-2">
          <FilePreview kind={kind} name={name} />
          <span className="truncate text-xs">{name}</span>
        </li>
      ))}
    </ul>
  )
}
```

### In a list

Tiles, small icons and folders with a colour of their own.

```tsx
import { FileIcon, FileTile, FolderMark, type FileKind } from "ordinalui/file-preview"

const kinds: [FileKind, string][] = [
  ["document", "School contract.docx"],
  ["sheet", "Price list 2027.xlsx"],
  ["pdf", "Frame certificate.pdf"],
  ["image", "Frame number.jpg"],
  ["video", "Noise in gear 4.mp4"],
  ["audio", "Message.m4a"],
  ["other", "September.zip"],
]

export function FilePreviewRowsExample() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1 text-sm">
      {(
        [
          ["Contracts", "indigo"],
          ["Photos", "pink"],
        ] as const
      ).map(([name, color]) => (
        <div key={name} className="flex h-9 items-center gap-2.5 px-1">
          <FolderMark color={color} /> {name}
        </div>
      ))}
      {kinds.slice(0, 3).map(([kind, name]) => (
        <div key={kind} className="flex h-11 items-center gap-2.5 px-1">
          <FileTile kind={kind} name={name} />
          <span className="min-w-0 flex-1 truncate">{name}</span>
          <FileIcon kind={kind} className="size-3.5 text-muted-foreground" />
        </div>
      ))}
    </div>
  )
}
```
