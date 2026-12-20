# Tabs

Changes what is shown below without leaving the page.

```tsx
import { Tabs, TabsList, TabsTrigger, TabsCount, TabsBar, TabsContent } from "ordinalui/tabs"
```

## Do

- Use them for parts of the same thing, such as the fields, files and history of a record, and for the views of a page.
- The default is a row of quiet buttons, and the open one has a grey ground. `segmented` is for two to four ways to show one thing.
- Five are enough. The rest folds into a menu.

## Avoid

- Steps in an order. Those are `steps`.
- A setting. That is a `segment`.
- A line under the open tab. The ground says it already.

## Keyboard

| Keys | What they do |
| --- | --- |
| `←` `→` `Home` `End` | Moves between the tabs. |
| `Enter` `Space` | Opens the tab. |

## Accessibility

- Name the row with `aria-label`.

## Parts

- `Tabs`: Takes everything `Base UI Tabs.Root` takes.
- `TabsList`: A row of tabs keeps to one line: what does not fit, and everything after the fifth, moves into a "More" menu. The active tab always stays in the row. `fold={false}` leaves them all there, `scrollable` lets the row scroll. Takes everything `Base UI Tabs.List` takes.
- `TabsTrigger`: Put a TabsCount after the label to show how many there are. Takes everything `Base UI Tabs.Tab` takes.
- `TabsCount`: The number after a tab's label. Takes everything `<span>` takes.
- `TabsBar`: A list of tabs with buttons after it, such as one that adds a tab. They stay put while the tabs scroll. Takes everything `<div>` takes.
- `TabsContent`: Takes everything `Base UI Tabs.Panel` takes.

### Tabs

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `defaultValue` | `any` | `0` | The value it starts with, when the part keeps it by itself. |
| `orientation` | `Orientation` | `"horizontal"` | The component orientation (layout flow direction). |

### TabsList

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "segmented"` | `"default"` | `default`: Soft buttons, with a grey ground behind the active one. For the views of a page or a table. `segmented`: A raised segment in a track. For one thing that can be shown in two to four ways. |
| `size` | `"sm" \| "default"` | `"sm"` | 28 or 32px high. |
| `fullWidth` | `boolean` | `false` | Fills the row and shares it evenly. |
| `scrollable` | `boolean` |  |  |
| `fold` | `boolean` | `true` |  |
| `foldAfter` | `number` | `5` | How many tabs stay before the menu starts, when there is room for all. |
| `moreLabel` | `string` | `"More"` | The word on the menu with the rest. |

### TabsBar

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `actions` (required) | `React.ReactNode` |  |  |

## Samples

### Looks

Soft buttons for the views of a page. A segment for one thing that can be shown in two to four ways. Never a line under a word.

```tsx
import { Calendar03Icon, KanbanIcon, Table01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { Tabs, TabsCount, TabsList, TabsTrigger } from "ordinalui/tabs"

export function TabsLooksExample() {
  return (
    <div className="flex flex-col items-start gap-6">
      <Tabs defaultValue="open">
        <TabsList aria-label="Orders">
          <TabsTrigger value="open">
            Open <TabsCount>24</TabsCount>
          </TabsTrigger>
          <TabsTrigger value="mine">Mine</TabsTrigger>
          <TabsTrigger value="late">Late</TabsTrigger>
        </TabsList>
      </Tabs>
      <Tabs defaultValue="table">
        <TabsList variant="segmented" aria-label="Show as">
          <TabsTrigger value="table">
            <Icon icon={Table01Icon} /> Table
          </TabsTrigger>
          <TabsTrigger value="board">
            <Icon icon={KanbanIcon} /> Board
          </TabsTrigger>
          <TabsTrigger value="calendar">
            <Icon icon={Calendar03Icon} /> Calendar
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  )
}
```

### With content

The panel is focusable, so the keyboard can go on reading.

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "ordinalui/tabs"

export function TabsContentExample() {
  return (
    <Tabs defaultValue="work" className="max-w-md">
      <TabsList>
        <TabsTrigger value="work">Work</TabsTrigger>
        <TabsTrigger value="parts">Parts</TabsTrigger>
      </TabsList>
      <TabsContent value="work" className="text-sm text-muted-foreground">
        Clean and grease the drivetrain, set the gears, replace the brake pads.
      </TabsContent>
      <TabsContent value="parts" className="text-sm text-muted-foreground">
        Chain, cassette, 2 pairs of brake pads.
      </TabsContent>
    </Tabs>
  )
}
```

### With numbers and buttons

The tabs scroll when there are too many; what comes after them stays in view.

```tsx
import { Add01Icon, PencilEdit02Icon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"
import { Tabs, TabsBar, TabsContent, TabsCount, TabsList, TabsTrigger } from "ordinalui/tabs"

export function TabsBarExample() {
  return (
    <Tabs defaultValue="open" className="w-full max-w-lg">
      <TabsBar
        actions={
          <>
            <Button variant="ghost" size="icon-sm" aria-label="Add a view">
              <Icon icon={Add01Icon} />
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Edit views">
              <Icon icon={PencilEdit02Icon} />
            </Button>
          </>
        }
      >
        <TabsList>
          <TabsTrigger value="open">
            Open <TabsCount>24</TabsCount>
          </TabsTrigger>
          <TabsTrigger value="late">
            Late <TabsCount>3</TabsCount>
          </TabsTrigger>
          <TabsTrigger value="ready">
            Ready <TabsCount>8</TabsCount>
          </TabsTrigger>
        </TabsList>
      </TabsBar>
      <TabsContent value="open">24 orders are open.</TabsContent>
      <TabsContent value="late">3 orders are late.</TabsContent>
      <TabsContent value="ready">8 orders wait for their customers.</TabsContent>
    </Tabs>
  )
}
```

### Too many tabs

What does not fit moves into a menu, and the active tab always stays in the row.

```tsx
import { Tabs, TabsCount, TabsList, TabsTrigger } from "ordinalui/tabs"

export function TabsMoreExample() {
  return (
    <Tabs defaultValue="Orders">
      <TabsList aria-label="Sections">
        {["Overview", "Orders", "Bikes", "Invoices", "Messages", "Files", "History", "Settings"].map((name, i) => (
          <TabsTrigger key={name} value={name}>
            {name}
            {i % 3 === 1 && <TabsCount>{i * 4}</TabsCount>}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )
}
```

### Scrolling instead

For tabs people know by their order, such as the days of a month.

```tsx
import { Tabs, TabsList, TabsTrigger } from "ordinalui/tabs"

export function TabsScrollExample() {
  return (
    <div className="max-w-sm">
      <Tabs defaultValue="14">
        <TabsList scrollable aria-label="Days">
          {Array.from({ length: 14 }, (_, i) => (
            <TabsTrigger key={i} value={String(i + 8)}>
              {i + 8} Sept
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  )
}
```
