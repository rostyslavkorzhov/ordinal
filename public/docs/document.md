# Document

Pages on the left, the sheet in the middle, its properties on the right.

```tsx
import {
  DocumentViewer,
  DocumentRail,
  DocumentPageList,
  DocumentPageThumb,
  DocumentStage,
  DocumentSheet,
  DocumentProperties,
} from "ordinalui/document"
```

## Do

- Let the sheet follow the theme while people work on it. The class `light` shows it as it will be printed.

## Accessibility

- The small pages are buttons with their number as the name.

## Parts

- `DocumentViewer`: Pages on the left, the sheet in the middle, its properties on the right. Takes everything `<div>` takes.
- `DocumentRail`: Takes everything `<aside>` takes.
- `DocumentPageList`: Takes everything `<ul>` takes.
- `DocumentPageThumb`: A small picture of a page with its number. `ratio` is width divided by height: 16 / 9, or 210 / 297 for A4. Takes everything `<button>` takes.
- `DocumentStage`: The grey area around the sheet. Takes everything `<div>` takes.
- `DocumentSheet`: Paper. On a dark page it is dark, too, and a printer gets it white. The class `light` shows it as it will be printed. Takes everything `<article>` takes.
- `DocumentProperties`: Use Inspector inside for the fields. Takes everything `<aside>` takes.

### DocumentPageThumb

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `number` (required) | `number` |  | The page number next to the picture. |
| `current` | `boolean` | `false` | The page that is open. |
| `ratio` | `number` | `210 / 297` |  |

### DocumentSheet

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `ratio` | `number` |  | Width divided by height, for a page of a fixed size. Grows with its content unless it is set. |

## Samples

### Pages, the sheet and its properties

The sheet scales with the room that is left. With the class `light` it stays white on a dark page.

```tsx
"use client"

import * as React from "react"
import {
  DocumentPageList,
  DocumentPageThumb,
  DocumentProperties,
  DocumentRail,
  DocumentSheet,
  DocumentStage,
  DocumentViewer,
} from "ordinalui/document"
import { Inspector, InspectorRow, InspectorSection } from "ordinalui/inspector"
import { NumberField } from "ordinalui/number-field"
import { Switch } from "ordinalui/switch"

export function DocumentViewerExample() {
  const [page, setPage] = React.useState(1)
  const [printed, setPrinted] = React.useState(false)
  const lines = (
    <div className="flex size-full flex-col gap-[4%] p-[12%]">
      {[40, 90, 80, 85, 60].map((width, i) => (
        <span key={i} className="h-[2%] rounded-full bg-strong-border" style={{ width: `${width}%` }} />
      ))}
    </div>
  )
  return (
    <div className="flex h-128 overflow-hidden rounded-3xl border">
      <DocumentViewer>
        <DocumentRail className="w-40 max-md:hidden">
          <DocumentPageList>
            {[1, 2, 3].map((number) => (
              <DocumentPageThumb key={number} number={number} current={number === page} onClick={() => setPage(number)}>
                {lines}
              </DocumentPageThumb>
            ))}
          </DocumentPageList>
        </DocumentRail>
        <DocumentStage>
          <DocumentSheet ratio={210 / 297} className={printed ? "light" : undefined}>
            <div className="flex h-full flex-col gap-6 p-10 text-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span className="text-xl font-semibold">{page === 1 ? "Offer" : `Offer, page ${page}`}</span>
                <span className="text-muted-foreground">O-2026-118</span>
              </div>
              <p className="max-w-sm text-muted-foreground">
                Eight cargo bikes, serviced twice a year at your depot. Parts are billed as used.
              </p>
              <dl className="mt-auto flex justify-between border-t pt-3">
                <dt className="text-muted-foreground">Per year</dt>
                <dd className="font-medium">€3,968</dd>
              </dl>
            </div>
          </DocumentSheet>
        </DocumentStage>
        <DocumentProperties className="w-64 max-lg:hidden">
          <Inspector>
            <InspectorSection title="Page">
              <InspectorRow label="Size">A4</InspectorRow>
              <InspectorRow label="Margin" htmlFor="doc-margin">
                <NumberField id="doc-margin" controls="none" defaultValue={20} />
              </InspectorRow>
              <InspectorRow label="As printed" htmlFor="doc-printed">
                <Switch id="doc-printed" checked={printed} onCheckedChange={setPrinted} />
              </InspectorRow>
            </InspectorSection>
          </Inspector>
        </DocumentProperties>
      </DocumentViewer>
    </div>
  )
}
```
