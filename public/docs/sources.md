# Sources

Where an answer comes from: a button that opens the list.

```tsx
import { Sources, Source } from "ordinalui/sources"
```

## Do

- Link to the record or the page itself, with the place: "Page 4".
- Put the button below the answer, next to the other small ones.

## Avoid

- `inline` in a chat. It pushes the conversation down when it opens.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Enter` `Space` | Opens it. |
| `Tab` | Moves through the panel. |
| `Esc` | Closes it and returns to the button. |

## Accessibility

- The marks are decoration. The text of the button says how many sources there are.

## Parts

- `Sources`: Where an answer came from: a quiet button with the marks of the first three sources. It opens the list while the pointer rests on it, and stays open after a click. `inline` folds the list out in place instead.
- `Source`: A record, a document or a page. `meta` is the quiet part: a page number, a date, a domain. Takes everything `<a>` takes.

### Sources

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` (required) | `React.ReactNode` |  | How many, in words: "3 sources". |
| `variant` | `"popover" \| "inline"` | `"popover"` |  |
| `open` | `boolean` |  |  |
| `defaultOpen` | `boolean` |  | Whether it starts open. |
| `onOpenChange` | `(open: boolean) => void` |  |  |

### Source

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `icon` | `React.ReactNode` |  |  |
| `color` | `Hue` |  | Tints the mark, for a kind of record that has a colour. |
| `image` | `string` |  | A picture instead of the icon, such as the logo of a website. |
| `title` (required) | `React.ReactNode` |  |  |
| `meta` | `React.ReactNode` |  |  |

## Samples

### Below an answer

The marks show what kinds there are, and the list opens while the pointer rests on them.

```tsx
import { BicycleIcon, Copy01Icon, File01Icon, Invoice01Icon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { Response } from "ordinalui/chain-of-thought"
import { Icon } from "ordinalui/icon"
import { Source, Sources } from "ordinalui/sources"
import { people } from "ordinalui/samples/data"

const [] = people

export function SourcesAnswerExample() {
  return (
    <div className="flex max-w-md flex-col gap-2">
      <Response>
        <p>The school has paid for the service until December. The kids’ bikes are part of the contract.</p>
      </Response>
      <div className="flex items-center gap-1.5">
        <Button variant="muted" size="icon-sm" aria-label="Copy the answer">
          <Icon icon={Copy01Icon} />
        </Button>
        <Sources title="3 sources">
          <Source icon={<Icon icon={File01Icon} />} title="School contract.pdf" meta="Page 4" href="#Sources" />
          <Source
            icon={<Icon icon={Invoice01Icon} />}
            color="violet"
            title="Invoice 2025-118"
            meta="€1,740"
            href="#Sources"
          />
          <Source
            icon={<Icon icon={BicycleIcon} />}
            color="teal"
            title="Order WO-1040"
            meta="Riverside School"
            href="#Sources"
          />
        </Sources>
      </div>
    </div>
  )
}
```

### In place

`inline` folds the list out below the line, for text that is read next to its sources.

```tsx
import { BicycleIcon, File01Icon, Invoice01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { Source, Sources } from "ordinalui/sources"
import { people } from "ordinalui/samples/data"

const [] = people

export function SourcesInlineExample() {
  return (
    <Sources variant="inline" title="3 sources" defaultOpen className="max-w-md">
      <Source icon={<Icon icon={File01Icon} />} title="School contract.pdf" meta="Page 4" href="#Sources" />
      <Source icon={<Icon icon={Invoice01Icon} />} title="Invoice 2025-118" meta="€1,740" href="#Sources" />
      <Source icon={<Icon icon={BicycleIcon} />} title="Order WO-1040" meta="Riverside School" href="#Sources" />
    </Sources>
  )
}
```
