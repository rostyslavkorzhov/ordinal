# Compare

Two pictures and a line to drag between them.

```tsx
import { SiteCompare, SiteCompareSide, SiteCompareCard } from "ordinalui/site/compare"
```

## Do

- Use two pictures with the same frame and the same light.

## Keyboard

| Keys | What they do |
| --- | --- |
| `←` `→` `↑` `↓` | Moves the line. |
| `Home` `End` | Shows one side alone. |

## Accessibility

- Say in `beforeLabel` and `afterLabel` what the two sides are.

## Parts

- `SiteCompare`: Two layers, one divider. Drag it, click next to it, or use the arrow keys. `before` is above it or comes first. The frame is 16:9 and 16:7 on wide screens. With `fit="content"` it is at least as tall as what is inside. Takes everything `<div>` takes.
- `SiteCompareSide`: One side of a comparison: its name, then up to four cards on a picture or a colour. The side before is greyed out. If the divider goes up and down, the name of the side after sits at the bottom, where that side begins. Takes everything `<div>` takes.
- `SiteCompareCard`: A frosted card with an icon and a mark: a cross on the side before, a tick on the side after. Takes everything `<li>` takes.

### SiteCompare

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `before` (required) | `React.ReactNode` |  |  |
| `after` (required) | `React.ReactNode` |  |  |
| `beforeLabel` (required) | `string` |  | The name of the first side for screen readers. |
| `afterLabel` (required) | `string` |  | The name of the second side for screen readers. |
| `label` | `string` | ``${beforeLabel} or ${afterLabel}`` | The name of the divider for screen readers. |
| `orientation` | `"vertical" \| "horizontal" \| "responsive"` | `"vertical"` | The way the divider travels: up and down, left and right, or by the width of the window. |
| `fit` | `"frame" \| "content"` | `"frame"` |  |
| `hint` | `boolean` | `false` | Moves the divider once when half of it is in view, so that people see that it moves. |
| `defaultValue` | `number` | `hint ? 38 : 50` | The value it starts with, when the part keeps it by itself. |

### SiteCompareSide

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `side` (required) | `"before" \| "after"` |  | The side it opens on. It changes sides when there is no room. |
| `name` (required) | `React.ReactNode` |  |  |
| `icon` | `React.ReactNode` |  |  |
| `media` | `React.ReactNode` |  |  |

### SiteCompareCard

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `icon` (required) | `React.ReactNode` |  |  |
| `title` (required) | `React.ReactNode` |  |  |

## Samples

### Before and after

Drag the line or use the arrow keys.

```tsx
import { SiteCompare } from "ordinalui/site/compare"
import { SiteSection } from "ordinalui/site/section"
import { Hills } from "ordinalui/samples/hills"

export function SiteCompareDirectionsExample() {
  return (
    <SiteSection>
      <div className="flex flex-col gap-6">
        <SiteCompare
          before={<Hills mood="day" seed={2} />}
          after={<Hills mood="night" seed={2} />}
          beforeLabel="Day"
          afterLabel="Night"
        />
        <SiteCompare
          orientation="horizontal"
          before={<Hills mood="day" seed={5} />}
          after={<Hills mood="dusk" seed={5} />}
          beforeLabel="Noon"
          afterLabel="Evening"
        />
      </div>
    </SiteSection>
  )
}
```

### With cards

Grows with its cards, turns on a phone, and moves once when it comes into view.

```tsx
import { BicycleIcon, Calendar03Icon, Clock01Icon, Mail01Icon } from "@hugeicons/core-free-icons"
import { SiteCompare, SiteCompareCard, SiteCompareSide } from "ordinalui/site/compare"
import { SiteSection } from "ordinalui/site/section"
import { Icon } from "ordinalui/icon"
import { Hills } from "ordinalui/samples/hills"

export function SiteCompareSidesExample() {
  const cards = [
    [Calendar03Icon, "Two lists", "Every shop kept its own.", "One list", "Both shops see the same day."],
    [
      BicycleIcon,
      "Lost bikes",
      "One that moved was on neither list.",
      "One drag",
      "The bike and its parts move along.",
    ],
    [Mail01Icon, "Phone calls", "Customers had to ask.", "A message", "It goes out by itself when the bike is ready."],
    [Clock01Icon, "Old plans", "They were a day behind.", "Today", "The plan changes while you look at it."],
  ] as const
  return (
    <SiteSection>
      <SiteCompare
        hint
        fit="content"
        orientation="responsive"
        beforeLabel="Two calendars"
        afterLabel="One calendar"
        before={
          <SiteCompareSide side="before" name="Two calendars" media={<Hills mood="night" seed={3} />}>
            {cards.map(([icon, title, text]) => (
              <SiteCompareCard key={title} icon={<Icon icon={icon} />} title={title}>
                {text}
              </SiteCompareCard>
            ))}
          </SiteCompareSide>
        }
        after={
          <SiteCompareSide side="after" name="One calendar" media={<Hills mood="dusk" seed={3} />}>
            {cards.map(([icon, , , title, text]) => (
              <SiteCompareCard key={title} icon={<Icon icon={icon} />} title={title}>
                {text}
              </SiteCompareCard>
            ))}
          </SiteCompareSide>
        }
      />
    </SiteSection>
  )
}
```
