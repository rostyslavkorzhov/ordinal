# View toolbar

Views, search, filter and sort above a list.

```tsx
import {
  ViewToolbar,
  ViewToolbarLeading,
  ViewToolbarActions,
  ViewToolbarSeparator,
} from "ordinalui/view-toolbar"
```

## Do

- The views are on the left, the search and the tools on the right.

## Keyboard

| Keys | What they do |
| --- | --- |
| `←` `→` `Home` `End` | Moves between the tools. |

## Accessibility

- It is a toolbar; set `aria-label`.

## Parts

- `ViewToolbar`: Sits on top of a list: views on the left, search, filter, sort and the main action on the right. Takes everything `<div>` takes.
- `ViewToolbarLeading`: Takes everything `<div>` takes.
- `ViewToolbarActions`: Takes everything `<div>` takes.
- `ViewToolbarSeparator`

## Samples

### On top of a list

Views on the left; search, filter, sort and the main action on the right.

```tsx
import {
  ArrowDown01Icon,
  ArrowUpDownIcon,
  FilterHorizontalIcon,
  Search01Icon,
} from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { ButtonGroup } from "ordinalui/button-group"
import { Icon } from "ordinalui/icon"
import { Tabs, TabsList, TabsTrigger } from "ordinalui/tabs"
import {
  ViewToolbar,
  ViewToolbarActions,
  ViewToolbarLeading,
  ViewToolbarSeparator,
} from "ordinalui/view-toolbar"

export function ViewToolbarListExample() {
  return (
    <ViewToolbar>
      <ViewToolbarLeading>
        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All orders</TabsTrigger>
            <TabsTrigger value="mine">Mine</TabsTrigger>
            <TabsTrigger value="late">Late</TabsTrigger>
          </TabsList>
        </Tabs>
      </ViewToolbarLeading>
      <ViewToolbarActions>
        <Button variant="muted" size="icon-sm" aria-label="Search">
          <Icon icon={Search01Icon} />
        </Button>
        <Button variant="muted" size="icon-sm" aria-label="Filter">
          <Icon icon={FilterHorizontalIcon} />
        </Button>
        <Button variant="muted" size="icon-sm" aria-label="Sort">
          <Icon icon={ArrowUpDownIcon} />
        </Button>
        <ViewToolbarSeparator />
        <ButtonGroup>
          <Button variant="outline" size="xs">
            New
          </Button>
          <Button variant="outline" size="icon-xs" aria-label="More ways to create">
            <Icon icon={ArrowDown01Icon} />
          </Button>
        </ButtonGroup>
      </ViewToolbarActions>
    </ViewToolbar>
  )
}
```
