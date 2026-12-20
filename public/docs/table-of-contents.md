# Table of contents

The headings of a long page. The one in view is marked.

```tsx
import { TableOfContents } from "ordinalui/table-of-contents"
```

## Do

- Use it from three headings on.
- Put the `plain` one at the start of a document, and the other beside a text that scrolls.

## Accessibility

- It is a landmark. The heading that is being read is marked as the current one, and at the end of the page the last one.

## Parts

- `TableOfContents`: Links to the headings of a long page. Beside the text it follows the reader: the heading being read is dark and has a grey ground, like the open page in a sidebar. `variant="plain"` is the list at the start of a document. It does not follow. Takes everything `<nav>` takes.

### TableOfContents

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `entries` (required) | `ContentsEntry[]` |  |  |
| `variant` | `"rail" \| "plain"` | `"rail"` |  |
| `label` | `string` | `"On this page"` | The heading, and the name for screen readers. |
| `showLabel` | `boolean` | `variant === "rail"` | Shows the heading. On beside a text, off at the start of one. |
| `empty` | `React.ReactNode` |  | What to say while the text has no headings yet. |
| `root` | `React.RefObject<HTMLElement \| null>` |  | The scrolling element, if it is not the window. |
| `onNavigate` | `(id: string) => void` |  | Called instead of following the link, for pages that scroll by themselves. |

## Types

### ContentsEntry

| Field | Type |  |
| --- | --- | --- |
| `id` (required) | `string` | The id of the heading on the page. |
| `title` (required) | `string` |  |
| `level` | `1 \| 2 \| 3` | 1 is a section, 2 a part of it. |

## Samples

### Where am I in a long text

The grey ground follows while the text scrolls, and a click jumps there.

```tsx
"use client"

import * as React from "react"
import { TableOfContents, type ContentsEntry } from "ordinalui/table-of-contents"
import { Longform } from "ordinalui/typography"
import { people } from "ordinalui/samples/data"

const [] = people

const chapters: ContentsEntry[] = [
  { id: "toc-what", title: "What we do" },
  { id: "toc-price", title: "What it costs", level: 2 },
  { id: "toc-time", title: "How long it takes" },
  { id: "toc-end", title: "When it ends" },
]

export function TableOfContentsContractExample() {
  const text = React.useRef<HTMLDivElement>(null)
  return (
    <div className="grid w-full max-w-3xl gap-8 md:grid-cols-[minmax(0,1fr)_12rem]">
      <div ref={text} tabIndex={0} role="region" aria-label="Contract" className="h-72 overflow-y-auto pe-4">
        <Longform size="sm">
          <h2 id="toc-what">What we do</h2>
          <p>
            We take in all bikes in the first week of October, check every point of the list and repair what we find.
          </p>
          <p>Work that costs more than €60 per bike waits until the school has agreed to it.</p>
          <h3 id="toc-price">What it costs</h3>
          <p>The check is €38 per bike. Parts are billed at the price of the list. The pick-up is free within 20 km.</p>
          <h2 id="toc-time">How long it takes</h2>
          <p>Two weeks for up to 20 bikes. If parts are missing, the rest goes back first.</p>
          <p>A bike that the school needs earlier can jump the line. Say so when we pick it up.</p>
          <h2 id="toc-end">When it ends</h2>
          <p>Either side can end the contract until 30 November, in writing. After that it runs for another year.</p>
          <p>Open orders are finished and billed in any case.</p>
        </Longform>
      </div>
      <TableOfContents
        entries={chapters}
        root={text}
        onNavigate={(id) => {
          const target = text.current?.querySelector<HTMLElement>(`#${id}`)
          if (target && text.current) text.current.scrollTo({ top: target.offsetTop - text.current.offsetTop })
        }}
      />
    </div>
  )
}
```

### At the start of a document

A plain list of its chapters, indented by level.

```tsx
"use client"

import { TableOfContents, type ContentsEntry } from "ordinalui/table-of-contents"
import { Longform } from "ordinalui/typography"
import { people } from "ordinalui/samples/data"

const [] = people

const chapters: ContentsEntry[] = [
  { id: "toc-what", title: "What we do" },
  { id: "toc-price", title: "What it costs", level: 2 },
  { id: "toc-time", title: "How long it takes" },
  { id: "toc-end", title: "When it ends" },
]

export function TableOfContentsPlainExample() {
  return (
    <div className="w-full max-w-md">
      <Longform size="sm">
        <h1>Autumn service for the school</h1>
        <TableOfContents
          variant="plain"
          entries={chapters}
          label="Chapters"
          onNavigate={(id) => document.getElementById(id)?.scrollIntoView({ block: "nearest" })}
        />
        <p>This contract covers all 24 bikes of the school and runs from October to March.</p>
      </Longform>
    </div>
  )
}
```
