# Features

Fields for what a product can do, the frame of cards and the quotes.

```tsx
import {
  SiteFeatures,
  SiteFeature,
  SiteBento,
  SiteBentoCard,
  SiteBentoFooter,
  SiteQuotes,
  SiteQuote,
} from "ordinalui/site/features"
```

## Do

- Show the real product in every field, cut off at the edge.

## Avoid

- More than six fields.

## Parts

- `SiteFeatures`: Two columns of soft grey fields. Each one is a title, a line of text and a fading picture. Takes everything `<div>` takes.
- `SiteFeature`: Takes everything `<div>` takes.
- `SiteBento`: White cards on one grey plate. Twelve columns on a wide screen. Takes everything `<div>` takes.
- `SiteBentoCard`: `size="lg"` takes half of the frame, `size="sm"` a third. Takes everything `<article>` takes.
- `SiteBentoFooter`: Closes a frame with one line and one button. Takes everything `<div>` takes.
- `SiteQuotes`: Quotes side by side in the same grey frame; the first one is wider. Takes everything `<div>` takes.
- `SiteQuote`: Takes everything `<figure>` takes.

### SiteFeature

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` (required) | `React.ReactNode` |  |  |
| `description` | `React.ReactNode` |  |  |

### SiteBentoCard

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"lg" \| "sm"` | `"sm"` |  |
| `title` (required) | `React.ReactNode` |  |  |
| `description` | `React.ReactNode` |  |  |

### SiteBentoFooter

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `icon` | `React.ReactNode` |  |  |
| `title` (required) | `React.ReactNode` |  |  |
| `description` | `React.ReactNode` |  |  |
| `action` | `React.ReactNode` |  |  |

### SiteQuotes

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `footer` | `React.ReactNode` |  |  |

### SiteQuote

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `avatar` | `React.ReactNode` |  |  |
| `name` (required) | `React.ReactNode` |  |  |
| `role` | `React.ReactNode` |  |  |
| `quiet` | `boolean` | `false` | The light grey card instead of the white one. |

## Samples

### Four sides of one product

Text on top, a piece of the interface fading out below.

```tsx
import { SiteFeature, SiteFeatures } from "ordinalui/site/features"
import { SiteSection } from "ordinalui/site/section"
import { DataTableRecordsExample } from "./data-table-records-example" // a sample on the page "Data table"
import { GanttWeekExample } from "./gantt-week-example" // a sample on the page "Gantt"
import { KanbanBoardExample } from "./kanban-board-example" // a sample on the page "Kanban"
import { TimelineStepsExample } from "./timeline-steps-example" // a sample on the page "Timeline"

export function SiteFeaturesGridExample() {
  return (
    <SiteSection>
      <SiteFeatures>
        <SiteFeature title="Everything in one list" description="Orders, customers and parts, sorted the way you work.">
          <div inert className="w-full">
            <div className="w-3xl">
              <DataTableRecordsExample />
            </div>
          </div>
        </SiteFeature>
        <SiteFeature title="A week at a glance" description="See who is free before you promise a day.">
          <div inert className="w-full">
            <div className="w-3xl">
              <GanttWeekExample />
            </div>
          </div>
        </SiteFeature>
        <SiteFeature
          title="From the door to the test ride"
          description="Cards move from column to column as the work does."
        >
          <div inert className="w-full">
            <div className="w-3xl">
              <KanbanBoardExample />
            </div>
          </div>
        </SiteFeature>
        <SiteFeature title="Customers know where they are" description="Each step sends one short message.">
          <div inert className="w-full">
            <div className="w-2xl ps-2">
              <TimelineStepsExample />
            </div>
          </div>
        </SiteFeature>
      </SiteFeatures>
    </SiteSection>
  )
}
```

### Cards in a grey frame

Two large ones, three small ones and a closing line.

```tsx
import {
  Bicycle01Icon,
  Calendar03Icon,
  Mail01Icon,
  Package01Icon,
  UserMultiple02Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"
import { SiteButton } from "ordinalui/site/button"
import { SiteBento, SiteBentoCard, SiteBentoFooter } from "ordinalui/site/features"
import { SiteSection } from "ordinalui/site/section"
import { ChartTicks } from "ordinalui/chart-ticks"
import { Icon } from "ordinalui/icon"
import { Widget, WidgetBody, WidgetHeader, WidgetRow } from "ordinalui/widget"

export function SiteBentoFrameExample() {
  return (
    <SiteSection>
      <SiteBento>
        <SiteBentoCard
          size="lg"
          title="Stock that counts itself"
          description="Each order takes its parts off the shelf."
        >
          <Widget>
            <WidgetHeader icon={<Icon icon={Package01Icon} />} title="Chain, 11 speed" description="Shelf B12" />
            <WidgetBody>
              <div className="text-2xl font-medium">
                3 <span className="text-sm font-normal text-muted-foreground">left</span>
              </div>
              <ChartTicks value={3} max={20} color="red" scale={[0, 10, 20]} label="3 of 20" />
            </WidgetBody>
          </Widget>
        </SiteBentoCard>
        <SiteBentoCard
          size="lg"
          title="Times people can plan with"
          description="The estimate comes from the last hundred repairs of the same kind."
        >
          <Widget>
            <WidgetHeader
              icon={<Icon icon={Wrench01Icon} />}
              title="Full service"
              description="WO-1042"
              action="Thursday"
            />
            <WidgetBody>
              <WidgetRow icon={<Icon icon={Calendar03Icon} />} label="Ready">
                Friday 18 September, 16:00
              </WidgetRow>
              <WidgetRow icon={<Icon icon={UserMultiple02Icon} />} label="At the bench">
                Tomasz and Ines
              </WidgetRow>
            </WidgetBody>
          </Widget>
        </SiteBentoCard>
        {[
          ["Invoices", "Written when the bike leaves.", Mail01Icon],
          ["Companies", "One bill a month for the whole fleet.", UserMultiple02Icon],
          ["Parts", "Ordered before they run out.", Package01Icon],
        ].map(([title, text, icon]) => (
          <SiteBentoCard key={title as string} title={title as string} description={text as string}>
            <span className="flex icons-24 size-16 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
              <Icon icon={icon as typeof Mail01Icon} />
            </span>
          </SiteBentoCard>
        ))}
        <SiteBentoFooter
          icon={<Icon icon={Bicycle01Icon} />}
          title="Bring your own list"
          description="We import orders and customers from a spreadsheet."
          action={<SiteButton variant="outline">Ask about the import</SiteButton>}
        />
      </SiteBento>
    </SiteSection>
  )
}
```

### Quotes

The first one is wider and white, the second one quiet.

```tsx
import { SiteQuote, SiteQuotes } from "ordinalui/site/features"
import { SiteSection } from "ordinalui/site/section"
import { Avatar, AvatarFallback } from "ordinalui/avatar"
import { people } from "ordinalui/samples/data"

export function SiteQuotesPairExample() {
  const face = (index: number) => (
    <Avatar size="xl" color={people[index].color}>
      <AvatarFallback>{people[index].initials}</AvatarFallback>
    </Avatar>
  )
  return (
    <SiteSection>
      <SiteQuotes>
        <SiteQuote avatar={face(3)} name="Jonas Lind" role="Parts and stock">
          I used to walk to the shelf to see what was missing. Now I order before anyone asks.
        </SiteQuote>
        <SiteQuote quiet avatar={face(4)} name="Priya Nair" role="Front desk">
          Nobody calls to ask if the bike is ready.
        </SiteQuote>
      </SiteQuotes>
    </SiteSection>
  )
}
```
