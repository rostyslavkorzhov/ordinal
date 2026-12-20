# Picture cards

Photo cards, the closing picture and tiles.

```tsx
import {
  SiteMediaLabel,
  SiteMediaCards,
  SiteMediaCard,
  SiteCallToAction,
  SiteTile,
} from "ordinalui/site/cards"
```

## Do

- Use pictures with a calm lower half. The words stand there.

## Accessibility

- The words lie on a shade, so they stay readable on every picture.

## Parts

- `SiteMediaLabel`: The frosted label on a photo. Takes everything `<span>` takes.
- `SiteMediaCards`: Takes everything `<nav>` takes.
- `SiteMediaCard`: A 600px photo that is a link: label, one sentence and a button at the bottom. Always dark. Takes everything `<a>` takes.
- `SiteCallToAction`: The closing picture with a headline on the left. Always dark. Takes everything `<div>` takes.
- `SiteTile`: A small card for a list of apps or integrations. Takes everything `<a>` takes.

### SiteMediaCard

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `media` | `React.ReactNode` |  |  |
| `label` | `React.ReactNode` |  |  |
| `title` (required) | `React.ReactNode` |  |  |
| `action` | `string` |  | The words on the button. The whole card is the link. |

### SiteCallToAction

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` (required) | `React.ReactNode` |  |  |
| `description` | `React.ReactNode` |  |  |
| `media` | `React.ReactNode` |  |  |

### SiteTile

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `icon` | `React.ReactNode` |  |  |
| `title` (required) | `string` |  |  |
| `description` | `string` |  |  |
| `aside` | `React.ReactNode` |  |  |

## Samples

### Photo cards

The whole card is the link. Always dark, in both themes.

```tsx
import { SiteMediaCard, SiteMediaCards } from "ordinalui/site/cards"
import { SiteSection } from "ordinalui/site/section"
import { Hills } from "ordinalui/samples/hills"

export function SiteCardsPhotosExample() {
  return (
    <SiteSection>
      <SiteMediaCards aria-label="Places">
        <SiteMediaCard
          href="#SiteCards"
          media={<Hills mood="day" seed={4} />}
          label="North shop"
          title="Between the station and the river"
          action="Open the map"
        />
        <SiteMediaCard
          href="#SiteCards"
          media={<Hills mood="dusk" seed={2} />}
          label="South shop"
          title="With a test track in the yard"
          action="Open the map"
        />
        <SiteMediaCard
          href="#SiteCards"
          media={<Hills mood="night" seed={6} />}
          label="On the road"
          title="A van for fleets and schools"
          action="Ask for a visit"
        />
      </SiteMediaCards>
    </SiteSection>
  )
}
```

### The last picture

One sentence and one button before the footer.

```tsx
import { SiteAction } from "ordinalui/site/button"
import { SiteCallToAction } from "ordinalui/site/cards"
import { SiteSection } from "ordinalui/site/section"
import { Hills } from "ordinalui/samples/hills"

export function SiteCardsClosingExample() {
  return (
    <SiteSection>
      <SiteCallToAction
        title="Your bike can be ready tomorrow"
        description="Choose a slot. You can change it until the evening before."
        media={<Hills mood="dusk" seed={5} />}
      >
        <SiteAction size="xl">Book a slot</SiteAction>
      </SiteCallToAction>
    </SiteSection>
  )
}
```

### Tiles

For lists of apps, brands or integrations.

```tsx
import {
  ArrowUpRight01Icon,
  Calendar03Icon,
  Mail01Icon,
  Package01Icon,
} from "@hugeicons/core-free-icons"
import { SiteTile } from "ordinalui/site/cards"
import { Icon } from "ordinalui/icon"

export function SiteCardsTilesExample() {
  return (
    <div className="grid gap-2 p-6 sm:grid-cols-2 lg:grid-cols-3">
      {[
        ["Calendar", "Two-way, every few minutes", Calendar03Icon],
        ["Mail", "Messages and invoices", Mail01Icon],
        ["Parts catalogue", "Prices and stock of suppliers", Package01Icon],
      ].map(([title, text, icon]) => (
        <SiteTile
          key={title as string}
          href="#SiteCards"
          icon={<Icon icon={icon as typeof Mail01Icon} />}
          title={title as string}
          description={text as string}
          aside={<Icon flip icon={ArrowUpRight01Icon} className="text-muted-foreground" />}
        />
      ))}
    </div>
  )
}
```

### On a photo

Frosted glass, so it can be read on any picture.

```tsx
import { Location01Icon } from "@hugeicons/core-free-icons"
import { SiteMediaLabel } from "ordinalui/site/cards"
import { SiteSection } from "ordinalui/site/section"
import { Icon } from "ordinalui/icon"
import { Hills } from "ordinalui/samples/hills"

export function SiteCardsLabelsExample() {
  return (
    <SiteSection>
      <div className="relative h-64 overflow-hidden rounded-4xl">
        <Hills mood="dusk" seed={8} />
        <div className="absolute start-4 bottom-4 flex gap-2">
          <SiteMediaLabel>Open until six</SiteMediaLabel>
          <SiteMediaLabel className="gap-1.5">
            <Icon icon={Location01Icon} className="size-4" />
            Mill Lane
          </SiteMediaLabel>
        </div>
      </div>
    </SiteSection>
  )
}
```
