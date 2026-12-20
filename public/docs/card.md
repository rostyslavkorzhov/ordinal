# Card

Groups what belongs to one thing.

```tsx
import {
  Card,
  CardHeader,
  CardTitle,
  CardTagline,
  CardDescription,
  CardActions,
  CardIcon,
  CardContent,
  CardFooter,
  CardSection,
  CardSuggestion,
  CardPeek,
} from "ordinalui/card"
```

## Do

- One thing per card. If it can be opened, make the whole card the link and set `interactive`.
- Choose the size by the place: `xs` and `sm` on boards and in lists, `lg` on a page. The corners follow.

## Avoid

- Cards inside cards. Use a thin line or `CardSection`.
- A card around a whole page. The panel of the `app-shell` is one already.
- A shadow on a page. `floating` is for cards above a canvas or a picture.

## Parts

- `Card`: Things that belong together, in a box. Set `size` once on the card: margins, gaps and text follow. Takes everything `<div>` takes.
- `CardHeader`: Title and text on the left, `CardActions` on the right. With the class `border-b` it stands on a line. Takes everything `<div>` takes.
- `CardTitle`: What the card is about. An icon or a badge can stand in front of it. Takes everything `<div>` takes.
- `CardTagline`: One muted line next to or under the title. Takes everything `<div>` takes.
- `CardDescription`: One or two sentences under the title. Takes everything `<div>` takes.
- `CardActions`: Buttons at the top right of the header, in the middle of the title's first line. They do not make it any taller. Takes everything `<div>` takes.
- `CardIcon`: A small tile for an object's icon. Takes everything `<div>` takes.
- `CardContent`: The middle of the card. It has the same margin as the header; a table or a picture can do without it. Takes everything `<div>` takes.
- `CardFooter`: The last line, for buttons or a few words, under a thin line. Takes everything `<div>` takes.
- `CardSection`: A titled block inside a card that people can fold. The arrow shows when it is folded, and otherwise on hover. Takes everything `Base UI Collapsible.Root` takes.
- `CardSuggestion`: A proposed change: what, why, and the buttons to accept or dismiss it. Takes everything `<div>` takes.
- `CardPeek`: The edges of two more cards behind this one: there are others waiting. Put 24px of space above it. Takes everything `<div>` takes.

### Card

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "subtle" \| "outline" \| "dashed" \| "floating"` | `"default"` | `subtle`: A pale ground without a line. For cards that are less important than what is around them. `outline`: Only the line. `dashed`: A place that can be filled. The line is darker, because half of it is missing. `floating`: With a shadow. Only for cards that float over a canvas or a picture. |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | `"lg"` | The inner margin, 10, 12 or 16px, and corners that belong to it. `xs` and `sm` are for boards and lists. |
| `interactive` | `boolean` | `false` | Reacts to the pointer. For cards that are a link or a button as a whole. |
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` |  |

### CardSection

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `true` | Whether it starts open. |
| `title` (required) | `React.ReactNode` |  |  |
| `actions` | `React.ReactNode` |  |  |
| `arrow` | `"start" \| "end"` | `"end"` | `start` puts the arrow before the title, where it stays visible. For sections inside sections. |

### CardSuggestion

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "subtle" \| "outline" \| "dashed" \| "floating"` |  | `subtle`: A pale ground without a line. For cards that are less important than what is around them. `outline`: Only the line. `dashed`: A place that can be filled. The line is darker, because half of it is missing. `floating`: With a shadow. Only for cards that float over a canvas or a picture. |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` |  | The inner margin, 10, 12 or 16px, and corners that belong to it. `xs` and `sm` are for boards and lists. |
| `interactive` | `boolean` |  | Reacts to the pointer. For cards that are a link or a button as a whole. |
| `orientation` | `"vertical" \| "horizontal"` |  |  |
| `icon` | `React.ReactNode` |  |  |
| `title` (required) | `React.ReactNode` |  |  |
| `tagline` | `React.ReactNode` |  | A few grey words above the title: where the suggestion comes from. |
| `description` | `React.ReactNode` |  |  |

## Samples

### Anatomy

Header, content and an optional footer, 16px apart.

```tsx
import { MoreHorizontalIcon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import {
  Card,
  CardActions,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "ordinalui/card"
import { Icon } from "ordinalui/icon"

export function CardAnatomyExample() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Full service</CardTitle>
        <CardDescription>Cleaned, set and checked in one day.</CardDescription>
        <CardActions>
          <Button variant="muted" size="icon-sm" aria-label="More">
            <Icon icon={MoreHorizontalIcon} />
          </Button>
        </CardActions>
      </CardHeader>
      <CardContent className="text-muted-foreground">
        About 3.5 hours at the bench. Parts are billed as used.
      </CardContent>
      <CardFooter className="justify-between">
        <span className="text-muted-foreground">€89</span>
        <Button size="sm">Book</Button>
      </CardFooter>
    </Card>
  )
}
```

### Variants

A thin line first. A shadow is only for what floats.

```tsx
import { Card, CardContent } from "ordinalui/card"

export function CardVariantsExample() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {(["default", "subtle", "outline", "dashed", "floating"] as const).map((variant) => (
        <Card key={variant} variant={variant} size="sm">
          <CardContent className="py-4 text-center text-muted-foreground">{variant}</CardContent>
        </Card>
      ))}
    </div>
  )
}
```

### Suggestion

Something the system noticed, with the answers as buttons.

```tsx
import { Package01Icon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { CardIcon, CardSuggestion } from "ordinalui/card"
import { Icon } from "ordinalui/icon"

export function CardSuggestionExample() {
  return (
    <CardSuggestion
      className="max-w-md"
      icon={
        <CardIcon>
          <Icon icon={Package01Icon} />
        </CardIcon>
      }
      title="Order 12 chains"
      tagline="Stock runs out on Thursday"
      description="Nine open orders need an 11 speed chain and three are left."
    >
      <Button size="sm" variant="outline">
        Not now
      </Button>
      <Button size="sm">Order</Button>
    </CardSuggestion>
  )
}
```

### Sections

Parts of a card that fold, for the facts of a record. The arrow can also stay in front of the title.

```tsx
import { Card, CardSection } from "ordinalui/card"

export function CardSectionExample() {
  return (
    <div className="grid w-full items-start gap-4 sm:grid-cols-2">
      {(["end", "start"] as const).map((arrow) => (
        <Card key={arrow}>
          <CardSection title="Work" arrow={arrow}>
            <p className="text-muted-foreground">Clean the drivetrain, set the gears, replace the brake pads.</p>
          </CardSection>
          <CardSection title="Parts" arrow={arrow} defaultOpen={false}>
            <p className="text-muted-foreground">Chain, cassette and two pairs of brake pads.</p>
          </CardSection>
        </Card>
      ))}
    </div>
  )
}
```

### With a tagline

For a list of services or modules.

```tsx
import { Wrench01Icon } from "@hugeicons/core-free-icons"
import { Card, CardHeader, CardIcon, CardTagline, CardTitle } from "ordinalui/card"
import { Icon } from "ordinalui/icon"

export function CardTaglineExample() {
  return (
    <Card size="sm" interactive className="max-w-xs" tabIndex={0}>
      <CardHeader>
        <CardIcon>
          <Icon icon={Wrench01Icon} />
        </CardIcon>
        <CardTitle>Repairs</CardTitle>
        <CardTagline>Most are ready the same day</CardTagline>
      </CardHeader>
    </Card>
  )
}
```
