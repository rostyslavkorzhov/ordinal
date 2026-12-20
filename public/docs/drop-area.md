# Drop area

Takes files that are dropped on it or picked after a click.

```tsx
import { DropArea } from "ordinalui/drop-area"
```

## Do

- Say what may come in and how large it may be, before people try.
- Show what came in right away, with a way to take it out again.

## Avoid

- A button inside. The whole area is one already.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Enter` `Space` | Opens the list of files on the computer. |

## Accessibility

- The text inside is the name of the button. Dragging is a shortcut, never the only way.

## Parts

- `DropArea`: Takes files that are dropped on it, or picked after a click. Say what may come in with the parts of `Empty`. Takes everything `<label>` takes.

### DropArea

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `onFiles` (required) | `(files: File[]) => void` |  | Gets the files that fit `accept`. The area does not upload anything itself. |
| `accept` | `string` |  | What may come in, as on a file input: `"image/*,.pdf"`. |
| `multiple` | `boolean` | `true` |  |
| `disabled` | `boolean` | `false` |  |

## Samples

### Drop or choose

The whole area is one button. While a file hangs over it, it turns blue.

```tsx
"use client"

import * as React from "react"
import { Cancel01Icon, File01Icon, Image01Icon, Upload01Icon } from "@hugeicons/core-free-icons"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "ordinalui/attachment"
import { DropArea } from "ordinalui/drop-area"
import { EmptyDescription, EmptyHeader, EmptyTiles, EmptyTitle } from "ordinalui/empty"
import { Icon } from "ordinalui/icon"

export function DropAreaFilesExample() {
  const [files, setFiles] = React.useState<string[]>([])
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <DropArea
        accept="image/*,.pdf"
        onFiles={(added) => setFiles([...new Set([...files, ...added.map((file) => file.name)])])}
      >
        <EmptyHeader>
          <EmptyTiles
            size="sm"
            left={<Icon icon={Image01Icon} />}
            center={<Icon icon={Upload01Icon} />}
            right={<Icon icon={File01Icon} />}
          />
          <EmptyTitle>Drop photos of the damage here</EmptyTitle>
          <EmptyDescription>Or click to choose them. Pictures and PDFs.</EmptyDescription>
        </EmptyHeader>
      </DropArea>
      <div aria-live="polite">
        {files.length > 0 && (
          <AttachmentGroup className="flex-wrap">
            {files.map((file) => (
              <Attachment key={file}>
                <AttachmentMedia>
                  <Icon icon={File01Icon} />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>{file}</AttachmentTitle>
                </AttachmentContent>
                <AttachmentActions>
                  <AttachmentAction
                    aria-label={`Remove ${file}`}
                    onClick={() => setFiles(files.filter((other) => other !== file))}
                  >
                    <Icon icon={Cancel01Icon} />
                  </AttachmentAction>
                </AttachmentActions>
              </Attachment>
            ))}
          </AttachmentGroup>
        )}
      </div>
    </div>
  )
}
```

### One file

A new one takes the place of the old one. The second area is closed for now.

```tsx
"use client"

import * as React from "react"
import { Upload01Icon } from "@hugeicons/core-free-icons"
import { DropArea } from "ordinalui/drop-area"
import { EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "ordinalui/empty"
import { Icon } from "ordinalui/icon"

export function DropAreaSingleExample() {
  const [file, setFile] = React.useState("")
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
      <DropArea multiple={false} accept=".csv" onFiles={([added]) => setFile(added.name)}>
        <EmptyHeader>
          <EmptyMedia>
            <Icon icon={Upload01Icon} />
          </EmptyMedia>
          <EmptyTitle>{file || "Choose a price list"}</EmptyTitle>
          <EmptyDescription>{file ? "Click to take another one." : "A CSV file."}</EmptyDescription>
        </EmptyHeader>
      </DropArea>
      <DropArea disabled onFiles={() => {}}>
        <EmptyHeader>
          <EmptyMedia>
            <Icon icon={Upload01Icon} />
          </EmptyMedia>
          <EmptyTitle>Closed for changes</EmptyTitle>
          <EmptyDescription>The order has been paid.</EmptyDescription>
        </EmptyHeader>
      </DropArea>
    </div>
  )
}
```
