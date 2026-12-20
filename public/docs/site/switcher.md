# Switcher

A list of topics next to a large picture of each.

```tsx
import { SiteSwitcher } from "ordinalui/site/switcher"
```

## Do

- Use it for three to five sides of one topic.

## Keyboard

| Keys | What they do |
| --- | --- |
| `↑` `↓` `Home` `End` | Shows another topic. |

## Parts

- `SiteSwitcher`: Topics on the left, each a soft button. The chosen one has a grey ground and explains itself, its picture fills the right side. Takes everything `<div>` takes.

### SiteSwitcher

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `header` | `React.ReactNode` |  |  |
| `items` (required) | `{ id: string; title: string; description?: React.ReactNode; content: React.ReactNode }[]` |  |  |
| `defaultValue` | `string` | `items[0]?.id` | The value it starts with, when the part keeps it by itself. |

## Samples

### Topics on the left, the product on the right

Arrow keys move between them.

```tsx
import { SiteSection } from "ordinalui/site/section"
import { SiteSwitcher } from "ordinalui/site/switcher"
import { Display } from "ordinalui/typography"
import { DataTableRecordsExample } from "./data-table-records-example" // a sample on the page "Data table"
import { GanttWeekExample } from "./gantt-week-example" // a sample on the page "Gantt"
import { KanbanBoardExample } from "./kanban-board-example" // a sample on the page "Kanban"

export function SiteSwitcherTopicsExample() {
  const frame = (content: React.ReactNode) => (
    <div inert className="h-120 rounded-4xl bg-desk p-2">
      <div className="h-full overflow-hidden rounded-3xl border ground-background p-4">{content}</div>
    </div>
  )
  return (
    <SiteSection spacing="both">
      <SiteSwitcher
        header={
          <Display size="40">
            One calendar for both shops.{" "}
            <span className="text-muted-foreground">Nobody has to call the other bench.</span>
          </Display>
        }
        items={[
          {
            id: "list",
            title: "Orders",
            description: "Every order in one list that you can sort, filter and edit in place.",
            content: frame(<DataTableRecordsExample />),
          },
          {
            id: "week",
            title: "Week",
            description: "Who does what, and where there is still room.",
            content: frame(<GanttWeekExample />),
          },
          {
            id: "board",
            title: "Board",
            description: "From waiting to ready, one column per stage.",
            content: frame(<KanbanBoardExample />),
          },
        ]}
      />
    </SiteSection>
  )
}
```
