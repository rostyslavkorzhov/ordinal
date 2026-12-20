# Attachment

A file in a message or a form, with its upload state.

```tsx
import {
  Attachment,
  AttachmentMedia,
  AttachmentContent,
  FileName,
  AttachmentTitle,
  AttachmentDescription,
  AttachmentActions,
  AttachmentAction,
  AttachmentTrigger,
  AttachmentGroup,
} from "ordinalui/attachment"
```

## Do

- Keep the file visible while it uploads, with the reason next to it when it fails.
- Show the names of files with `FileName`, in tables too. The ending stays readable.

## Avoid

- A file somebody else sent. That is a `thumbnail`.

## Accessibility

- `AttachmentAction` needs an `aria-label` with the name of the file.

## Parts

- `Attachment`: A file or a picture that goes along with something. Takes everything `<div>` takes.
- `AttachmentMedia`: The square in front: an icon, or with `image` a picture that fills it. A picture is pale until the file is there. Takes everything `<div>` takes.
- `AttachmentContent`: The name and the line under it. Takes everything `<div>` takes.
- `FileName`: A file name on one line. What gives way is the middle: the ending can always be read. The pointer brings up all of it. Takes everything `<span>` takes.
- `AttachmentTitle`: The name of the file. A plain text keeps its ending where it is too long. Takes everything `<span>` takes.
- `AttachmentDescription`: The size, the kind, or what went wrong. Takes everything `<span>` takes.
- `AttachmentActions`: Buttons at the end, or over the corner of a tile. They stay above `AttachmentTrigger`. Takes everything `<div>` takes.
- `AttachmentAction`: Takes everything `Button` takes.
- `AttachmentTrigger`: Makes the whole attachment one target. It needs an `aria-label`. Takes everything `<button>` takes.
- `AttachmentGroup`: Several in one line that scrolls sideways and stops at the edge of one. Takes everything `<div>` takes.

### Attachment

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"default" \| "sm" \| "xs"` | `"default"` | `xs` is for the text of a message, `default` for a list of its own. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | `vertical` is a tile with the picture on top. |
| `state` | `"idle" \| "uploading" \| "processing" \| "error" \| "done"` | `"done"` | `uploading` and `processing` let a light pass over the name, `error` turns it red. |

### AttachmentMedia

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"icon" \| "image"` | `"icon"` | `image` fills the square with a picture. |

## Samples

### Files in a message

While one uploads, its outline moves.

```tsx
import { Cancel01Icon, File01Icon, Image01Icon } from "@hugeicons/core-free-icons"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "ordinalui/attachment"
import { Icon } from "ordinalui/icon"
import { Spinner } from "ordinalui/spinner"

export function AttachmentStatesExample() {
  return (
    <AttachmentGroup className="flex-wrap">
      <Attachment>
        <AttachmentMedia>
          <Icon icon={File01Icon} />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Checklist.pdf</AttachmentTitle>
          <AttachmentDescription>2 pages</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove">
            <Icon icon={Cancel01Icon} />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment state="uploading">
        <AttachmentMedia>
          <Spinner />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Rear wheel.jpg</AttachmentTitle>
          <AttachmentDescription>Uploading, 60%</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment state="error">
        <AttachmentMedia>
          <Icon icon={Image01Icon} />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Frame.tiff</AttachmentTitle>
          <AttachmentDescription>Too large. The limit is 20 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </AttachmentGroup>
  )
}
```

### Long names

They give way in the middle, so the kind of file can always be read.

```tsx
import { Cancel01Icon, File01Icon } from "@hugeicons/core-free-icons"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentMedia,
  AttachmentTitle,
} from "ordinalui/attachment"
import { Icon } from "ordinalui/icon"

export function AttachmentNamesExample() {
  return (
    <div className="grid w-full max-w-60 gap-2">
      {[
        "Rear wheel, measured after the second truing.pdf",
        "Invoice from the wholesaler, September.xlsx",
        "Frame.jpg",
      ].map((name) => (
        <Attachment key={name} size="sm" className="w-full flex-nowrap">
          <AttachmentMedia>
            <Icon icon={File01Icon} />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{name}</AttachmentTitle>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label={`Remove ${name}`}>
              <Icon icon={Cancel01Icon} />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      ))}
    </div>
  )
}
```

### Names in plain rows

`FileName` works anywhere a file is listed.

```tsx
import { File01Icon } from "@hugeicons/core-free-icons"
import { FileName } from "ordinalui/attachment"
import { Icon } from "ordinalui/icon"

export function AttachmentRowsExample() {
  return (
    <ul className="grid w-full max-w-64 gap-1.5 text-sm">
      {[
        ["Rear wheel, measured after the second truing.pdf", "240 KB"],
        ["Invoice from the wholesaler, September.xlsx", "18 KB"],
        ["Frame.jpg", "2.1 MB"],
      ].map(([name, size]) => (
        <li key={name} className="flex items-center gap-2">
          <Icon icon={File01Icon} className="size-4 shrink-0 text-muted-foreground" />
          <FileName className="flex-1">{name}</FileName>
          <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{size}</span>
        </li>
      ))}
    </ul>
  )
}
```

### One that opens

The whole tile is the button, so there is nothing small to hit.

```tsx
"use client"

import * as React from "react"
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "ordinalui/attachment"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "ordinalui/dialog"
import { Hills } from "ordinalui/samples/hills"

export function AttachmentOpenExample() {
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <Attachment orientation="vertical">
        <AttachmentMedia>
          <Hills seed={2} />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Front wheel.jpg</AttachmentTitle>
          <AttachmentDescription>1.2 MB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentTrigger aria-label="Open Front wheel.jpg" onClick={() => setOpen(true)} />
      </Attachment>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Front wheel.jpg</DialogTitle>
            <DialogDescription>Taken on Thursday</DialogDescription>
          </DialogHeader>
          <Hills seed={2} className="aspect-video h-auto rounded-lg" />
        </DialogContent>
      </Dialog>
    </>
  )
}
```
