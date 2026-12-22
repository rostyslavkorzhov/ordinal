# Segment

One choice out of two to five, all visible.

```tsx
import { Segment, SegmentItem } from "ordinalui/segment"
```

## Do

- Use it for one thing shown in two to five ways, such as list and board, or for a short setting.

## Avoid

- Going to other content. Those are `tabs`.
- Several at a time. That is a `toggle-group`.

## Keyboard

| Keys | What they do |
| --- | --- |
| `←` `→` `↑` `↓` | Picks the next choice. |
| `Tab` | Enters and leaves the group as one. |

## Accessibility

- Name it with `aria-label`. Icons alone need one each.

## Parts

- `Segment`: Two to five choices, all visible, one raised. Use it for a setting; use Tabs to switch what is on the page. Takes everything `Base UI RadioGroup` takes.
- `SegmentItem`: One of the choices: a word, an icon, or an icon and a word. Give icon-only items an `aria-label`. Takes everything `Base UI Radio.Root` takes.

### Segment

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` |  |
| `tone` | `"default" \| "interactive"` | `"default"` | `interactive` colours the raised choice with the accent. For icons that switch something on. |
| `separators` | `boolean` | `false` | A thin line between two choices when neither of them is the raised one. |
| `variant` | `"plain" \| "outline" \| "field"` | `"plain"` | `plain`: Words on a soft track. `outline`: Icons, with a thin line around them. `field`: As wide as the other fields in a form or an inspector. |
| `size` | `"xs" \| "sm" \| "default" \| "lg" \| "xl"` | `"default"` | As high as the buttons and fields of the same size: 24, 28, 32, 36 and 40px. |
| `fullWidth` | `boolean` | `false` | Fills the row and shares it evenly. |

## Samples

### Sizes

24, 28, 32, 36 and 40px, the heights of the buttons and fields next to it.

```tsx
import { Segment, SegmentItem } from "ordinalui/segment"

export function SegmentSizesExample() {
  return (
    <div className="flex flex-col items-start gap-3">
      {(["xs", "sm", "default", "lg", "xl"] as const).map((size) => (
        <Segment key={size} size={size} defaultValue="week" aria-label={`Range, ${size}`}>
          <SegmentItem value="day">Day</SegmentItem>
          <SegmentItem value="week">Week</SegmentItem>
          <SegmentItem value="month">Month</SegmentItem>
        </Segment>
      ))}
    </div>
  )
}
```

### Shapes

With thin lines between short words, upright for a narrow strip, and with the accent when the icon switches something on.

```tsx
import { GridViewIcon, LeftToRightListBulletIcon, Settings01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { Segment, SegmentItem } from "ordinalui/segment"

export function SegmentShapesExample() {
  const views = [
    { value: "list", icon: LeftToRightListBulletIcon, flip: true },
    { value: "grid", icon: GridViewIcon, flip: false },
    { value: "settings", icon: Settings01Icon, flip: false },
  ]
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Segment separators defaultValue="day" aria-label="Range, with lines">
        <SegmentItem value="day">Day</SegmentItem>
        <SegmentItem value="week">Week</SegmentItem>
        <SegmentItem value="month">Month</SegmentItem>
      </Segment>
      <Segment variant="outline" orientation="vertical" defaultValue="list" aria-label="View, upright">
        {views.map((view) => (
          <SegmentItem key={view.value} value={view.value} aria-label={view.value}>
            <Icon flip={view.flip} icon={view.icon} />
          </SegmentItem>
        ))}
      </Segment>
      <Segment variant="outline" size="sm" tone="interactive" defaultValue="grid" aria-label="View, with the accent">
        {views.map((view) => (
          <SegmentItem key={view.value} value={view.value} aria-label={view.value}>
            <Icon flip={view.flip} icon={view.icon} />
          </SegmentItem>
        ))}
      </Segment>
    </div>
  )
}
```

### A setting with few answers

The raised choice slides to where people click. Words on a soft track, icons in a frame.

```tsx
import { GridViewIcon, LeftToRightListBulletIcon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { Segment, SegmentItem } from "ordinalui/segment"

export function SegmentChoicesExample() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Segment defaultValue="day" aria-label="Range">
        <SegmentItem value="day">Day</SegmentItem>
        <SegmentItem value="week">Week</SegmentItem>
        <SegmentItem value="month">Month</SegmentItem>
      </Segment>
      <Segment size="xs" defaultValue="all" aria-label="Filter">
        <SegmentItem value="all">All</SegmentItem>
        <SegmentItem value="waiting">Waiting</SegmentItem>
        <SegmentItem value="ready">Ready</SegmentItem>
      </Segment>
      <Segment variant="outline" defaultValue="list" aria-label="View">
        <SegmentItem value="list" aria-label="List">
          <Icon flip icon={LeftToRightListBulletIcon} />
        </SegmentItem>
        <SegmentItem value="grid" aria-label="Grid">
          <Icon icon={GridViewIcon} />
        </SegmentItem>
      </Segment>
    </div>
  )
}
```

### An icon and a word

The icon is found faster, the word leaves no doubt. Write the word right behind the icon.

```tsx
import { GridViewIcon, LeftToRightListBulletIcon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { Segment, SegmentItem } from "ordinalui/segment"

export function SegmentIconsExample() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Segment defaultValue="list" aria-label="View, with icons and words">
        <SegmentItem value="list">
          <Icon flip icon={LeftToRightListBulletIcon} /> List
        </SegmentItem>
        <SegmentItem value="grid">
          <Icon icon={GridViewIcon} /> Grid
        </SegmentItem>
      </Segment>
      <Segment variant="outline" size="sm" defaultValue="grid" aria-label="View, small, with icons and words">
        <SegmentItem value="list">
          <Icon flip icon={LeftToRightListBulletIcon} /> List
        </SegmentItem>
        <SegmentItem value="grid">
          <Icon icon={GridViewIcon} /> Grid
        </SegmentItem>
      </Segment>
    </div>
  )
}
```
