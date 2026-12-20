# Typography

Headlines, headings, text and long documents.

```tsx
import { Display, Heading, Text, Longform, Highlight } from "ordinalui/typography"
```

## Do

- `Display` is for websites, `Heading` for apps, `Longform` for text from an editor.
- Three sizes on a screen are enough. Use weight and grey for the rest.

## Avoid

- Choosing a heading by its size. `as` sets the level, `size` the look.

## Parts

- `Display`: Headlines on websites and covers. They shrink to 32px on a phone by themselves. Takes everything `<h2>` takes.
- `Heading`: Headings inside an app. `size` sets the look, `as` the level in the outline; they need not match. Takes everything `<h2>` takes.
- `Text`: Takes everything `<p>` takes.
- `Longform`: Styles plain HTML. `sm` is for chat answers and panels, `md` for documents, `lg` for articles on a website; `inherit` follows the text around it. Tables that may be wide go into a `longform-scroll`. Takes everything `<div>` takes.
- `Highlight`: Marks every place where `query` occurs in the text, whatever the case. For lists that are being searched. An empty query marks nothing.

### Display

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"72" \| "64" \| "56" \| "48" \| "40"` | `"48"` | The height of the letters in pixels. The bigger they are, the tighter they stand. |
| `weight` | `"regular" \| "medium"` | `"medium"` | `medium` is 450 and a little looser than `regular`. |
| `as` | `"h1" \| "h2" \| "h3" \| "p" \| "div"` | `"h2"` | The element. Headings have to count down without a gap. |

### Heading

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"1" \| "2" \| "3" \| "4"` | `"3"` |  |
| `as` | `"h1" \| "h2" \| "h3" \| "h4" \| "h5" \| "h6"` | `"h2"` |  |

### Text

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"xs" \| "sm" \| "md" \| "base"` | `"sm"` | 13, 14, 15 and 16px. |
| `tone` | `"default" \| "muted" \| "subtle" \| "destructive"` | `"default"` | `muted` is read second, `subtle` only when somebody looks for it. |
| `weight` | `"normal" \| "medium" \| "semibold"` |  |  |
| `as` | `"p" \| "span" \| "div"` | `"p"` |  |

### Longform

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"inherit" \| "sm" \| "md" \| "lg"` | `"md"` | `sm` is for popups and comments, `md` for documents, `lg` for articles. |

### Highlight

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `query` (required) | `string` |  |  |

## Samples

### Sizes

14 on 20 pixels is the interface default, 13 on 16 the compact one. Larger sizes set their letters closer.

```tsx
import { textSizes } from "ordinalui/lib/tokens"

const textClasses: Record<string, string> = {
  "4xs": "text-4xs",
  "3xs": "text-3xs",
  "2xs": "text-2xs",
  xs: "text-xs",
  sm: "text-sm",
  md: "text-md",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
  "4xl": "text-4xl",
}

export function TypographySizesExample() {
  return (
    <div className="rows">
      {textSizes.map(([name, size, line, tracking, note]) => (
        <div
          key={name}
          className="grid grid-cols-[2.5rem_3.5rem_minmax(0,1fr)] items-baseline gap-4 row-ground px-3 py-2 [--row-hover:var(--row)] sm:grid-cols-[2.5rem_3.5rem_4.5rem_minmax(0,1fr)]"
        >
          <span className="font-mono text-xs">{name}</span>
          <span className="text-xs text-muted-foreground">{line ? `${size} / ${line}` : size}</span>
          <span className="text-xs text-muted-foreground max-sm:hidden">{tracking ? `${tracking} em` : "0"}</span>
          <span className={textClasses[name]}>{note}</span>
        </div>
      ))}
    </div>
  )
}
```

### Weights

Text is 400, rows and pills are 450, names 500 and titles 600.

```tsx
import { weights } from "ordinalui/lib/tokens"

export function TypographyWeightsExample() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {weights.map(([name, weight, note]) => (
        <div key={name}>
          <div className="text-2xl" style={{ fontWeight: weight }}>
            Workshop calendar
          </div>
          <div className="mt-1 text-xs text-muted-foreground">
            {name}, {weight}. {note}
          </div>
        </div>
      ))}
    </div>
  )
}
```

### Display

For websites and covers. The larger the size, the tighter the letters.

```tsx
import { Display } from "ordinalui/typography"
import { displaySizes } from "ordinalui/lib/tokens"

export function TypographyDisplayExample() {
  return (
    <div className="flex flex-col gap-6 overflow-hidden">
      {(["72", "64", "56", "48", "40"] as const).map((size, i) => (
        <div key={size}>
          <Display size={size}>Repairs without the wait</Display>
          <p className="mt-1 text-xs text-muted-foreground">
            {size} on {displaySizes[i][1]} pixels, letters at {displaySizes[i][2]} em
          </p>
        </div>
      ))}
    </div>
  )
}
```

### In an app

Headings and text in their usual pairs.

```tsx
import { Heading, Text } from "ordinalui/typography"

export function TypographyInterfaceExample() {
  return (
    <div className="flex max-w-md flex-col gap-4">
      <div>
        <Heading size="1">Full service</Heading>
        <Text tone="muted">A record title and its subtitle</Text>
      </div>
      <div>
        <Heading size="2">Work</Heading>
        <Text tone="muted">A section of a document</Text>
      </div>
      <div>
        <Heading size="3">Parts</Heading>
        <Text tone="muted">A page title in the app</Text>
      </div>
      <Text size="xs" tone="subtle">
        A caption in small, light text
      </Text>
    </div>
  )
}
```

### Long text

Wrap plain HTML, for example rendered Markdown, and it is styled.

```tsx
import { Longform } from "ordinalui/typography"

export function TypographyLongformExample() {
  return (
    <Longform className="max-w-xl">
      <h2>Before the season starts</h2>
      <p>
        A bike that stood in a cellar all winter needs <a href="#Typography">three things</a>: air, oil and ten minutes
        of attention. Do them in this order.
      </p>
      <ol>
        <li>Pump the tyres to the number on the side.</li>
        <li>
          Oil the chain, then wipe it. What you can see is <strong>too much</strong>.
        </li>
      </ol>
      <blockquote>If it squeaks, it wants oil. If it rattles, it wants you to look.</blockquote>
      <h3>When to come to us</h3>
      <p>
        If the brake lever touches the bar, or the code <code>E-07</code> shows on the display. That one is{" "}
        <mark>not safe to ride</mark>.
      </p>
      <table>
        <thead>
          <tr>
            <th>Part</th>
            <th>Lasts for</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Chain</td>
            <td>2,500 km</td>
          </tr>
          <tr>
            <td>Brake pads</td>
            <td>1,800 km</td>
          </tr>
        </tbody>
      </table>
      <ul className="contains-task-list">
        {["Pump the tyres", "Oil the chain", "Try both brakes"].map((task, i) => (
          <li key={task} className="task-list-item">
            <input type="checkbox" aria-label={task} defaultChecked={i < 2} /> {task}
          </li>
        ))}
      </ul>
      <pre>
        <code>{"GET /orders?late=true\n200 OK"}</code>
      </pre>
    </Longform>
  )
}
```

### Search results

The part that fits the search stands on a pale blue.

```tsx
"use client"

import * as React from "react"
import { Input } from "ordinalui/input"
import { Highlight } from "ordinalui/typography"

export function TypographyHighlightExample() {
  const [query, setQuery] = React.useState("brake")
  const lines = ["Brake pads, set of four", "Hydraulic brake hose, 2 m", "Bell, brass", "Test ride with both brakes"]
  const found = lines.filter((line) => line.toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input aria-label="Search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      <ul className="flex flex-col gap-1.5 text-sm">
        {found.map((line) => (
          <li key={line}>
            <Highlight query={query}>{line}</Highlight>
          </li>
        ))}
        {found.length === 0 && <li className="text-muted-foreground">Nothing found.</li>}
      </ul>
    </div>
  )
}
```

### Four sizes of text

Everything inside scales with it: headings, gaps, lists and code.

```tsx
import { Longform } from "ordinalui/typography"
import { people } from "ordinalui/samples/data"

const [] = people

export function TypographyLongformSizesExample() {
  return (
    <div className="grid w-full gap-8 md:grid-cols-3">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Longform key={size} size={size}>
          <h3>Before the test ride</h3>
          <p>
            Check the <strong>brakes</strong> first, then the <a href="#Typography">gears</a>.
          </p>
          <ul>
            <li>Pull both levers</li>
            <li>Shift through all gears</li>
          </ul>
        </Longform>
      ))}
    </div>
  )
}
```
