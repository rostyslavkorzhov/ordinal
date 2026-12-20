# Excerpt

A short look at a record, a file or a page without leaving the one you are on.

```tsx
import {
  Excerpt,
  ExcerptTitle,
  ExcerptText,
  ExcerptProperties,
  Unavailable,
} from "ordinalui/excerpt"
```

## Do

- Put it into a `hover-card` on a link to the record.
- Show `Unavailable` when a record is gone. A dead link says nothing.

## Parts

- `Excerpt`: The beginning of a longer text, with its title and its facts. `card` frames it, for use outside a hover card. Takes everything `<div>` takes.
- `ExcerptTitle`: One line. An icon in front stays whole when the title is cut. Takes everything `<div>` takes.
- `ExcerptText`: Cut after `lines` lines. Takes everything `<p>` takes.
- `ExcerptProperties`: Facts about the record: pass `dt` and `dd` pairs. Takes everything `<dl>` takes.
- `Unavailable`: Stands where content cannot be shown: deleted, private or not understood. Takes everything `<span>` takes.

### Excerpt

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"plain" \| "card"` | `"plain"` | `card` adds the frame, for a page instead of a popup. |

### ExcerptText

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `lines` | `number` | `3` |  |

### Unavailable

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `inline` | `boolean` | `false` | Looks like a word in a sentence. |

## Samples

### A look at a record

A few lines in a card or a hover card, so nobody has to leave the page.

```tsx
import { Wrench01Icon } from "@hugeicons/core-free-icons"
import {
  Excerpt,
  ExcerptProperties,
  ExcerptText,
  ExcerptTitle,
  Unavailable,
} from "ordinalui/excerpt"
import { Icon } from "ordinalui/icon"
import { money, people } from "ordinalui/samples/data"

const [, tomasz] = people

export function ExcerptOrderExample() {
  return (
    <div className="flex flex-wrap items-start gap-6">
      <div className="w-full max-w-72 rounded-xl border bg-popover p-3">
        <Excerpt>
          <ExcerptTitle>
            <Icon icon={Wrench01Icon} /> Full service before touring season
          </ExcerptTitle>
          <ExcerptText>
            Chain and cassette are worn. The customer leaves on Saturday and wants the old parts back. Pads are fine for
            another season, the front tyre is not.
          </ExcerptText>
          <ExcerptProperties>
            <dt>Customer</dt>
            <dd>Halden Couriers</dd>
            <dt>Mechanic</dt>
            <dd>{tomasz.name}</dd>
            <dt>Total</dt>
            <dd>{money(248)}</dd>
          </ExcerptProperties>
        </Excerpt>
      </div>
      <div className="flex flex-col gap-3 text-sm">
        <Unavailable>This order was deleted or you may not see it.</Unavailable>
        <p>
          It belongs to <Unavailable inline>a deleted order</Unavailable> from last year.
        </p>
      </div>
    </div>
  )
}
```

### As a card

On a page it brings its own frame, in a hover card it uses the one that is there.

```tsx
import { Excerpt, ExcerptProperties, ExcerptText, ExcerptTitle } from "ordinalui/excerpt"

export function ExcerptCardExample() {
  return (
    <Excerpt variant="card" className="max-w-sm">
      <ExcerptTitle>Full service before touring season</ExcerptTitle>
      <ExcerptText lines={2}>
        Clean and grease the drivetrain, set the gears, replace the brake pads. The customer leaves on the 20th and
        wants to try the bike the day before.
      </ExcerptText>
      <ExcerptProperties>
        <dt>Customer</dt>
        <dd>Halden Couriers</dd>
        <dt>Due</dt>
        <dd>18 September</dd>
      </ExcerptProperties>
    </Excerpt>
  )
}
```
