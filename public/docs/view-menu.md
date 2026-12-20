# Views

The saved views of a page as tabs, and what each of them shows.

```tsx
import { ViewTabs, DisplayOptions, DisplayTrigger } from "ordinalui/view-menu"
```

## Do

- Put the views people use every day first. The rest folds into a menu.
- Show with `scope` when only some people can see a view.
- Set `changed` on `DisplayTrigger` while the table differs from what was saved, and offer to save it.

## Avoid

- Saving a view without being asked.

## Keyboard

| Keys | What they do |
| --- | --- |
| `←` `→` | Moves between the views. |
| `Enter` `Space` | Opens the view. On the open one, its menu. |

## Accessibility

- The dot on `DisplayTrigger` is also read out, as "changed".

## Parts

- `ViewTabs`: The saved views of a table. Three stay as tabs, the rest moves into a menu with a search, where people can also reorder them. The open view always stays in the row, and a click on it opens its own menu. Takes everything `<div>` takes.
- `DisplayOptions`: Which fields a table, board or card shows, and in what order. Put it in a flush popover. Takes everything `<div>` takes.
- `DisplayTrigger`: Opens the display options. A dot says that the view differs from how it was saved. Use it as `PopoverTrigger render`. Takes everything `Button` takes.

### ViewTabs

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `views` (required) | `SavedView[]` |  |  |
| `value` (required) | `string` |  |  |
| `onValueChange` (required) | `(value: string) => void` |  |  |
| `max` | `number` | `3` | How many tabs there are at most. The others are in the menu, and so are those without room. |
| `onReorder` | `(values: string[]) => void` |  | Makes the views movable. |
| `onCreate` | `() => void` |  | Adds a plus after the tabs, or "New view" to the menu. |
| `label` | `string` | `"Views"` | The name of the row of views for screen readers. |
| `actions` | `React.ReactNode` |  |  |
| `labels` | `Partial<{ all, more, search, create, options, rename, renameHint }>` |  | The words inside, for other languages. |
| `menu` | `(view: SavedView, show: (panel: React.ReactNode) => void) => React.ReactNode` |  | The entries for the menu of one view: `DropdownMenuItem`s, submenus, separators. It opens from the open tab and from the rows of the list. `show` puts a panel in its place, such as an `IconPicker`, and `show(null)` closes that. |
| `onRename` | `(value: string, label: string) => void` |  | Adds "Rename view" as the first entry. |

### DisplayOptions

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `options` (required) | `DisplayOption[]` |  |  |
| `onChange` (required) | `(options: DisplayOption[]) => void` |  |  |
| `labels` | `Partial<{ search, shown, hidden, showAll, hideAll, show, hide }>` |  | The words inside, for other languages. |

### DisplayTrigger

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `changed` | `boolean` | `false` |  |
| `label` | `string` | `"Display"` | The name of the button. |
| `changedLabel` | `string` | `"changed"` | What screen readers hear after the name while there is a dot. |

## Types

### DisplayOption

| Field | Type |  |
| --- | --- | --- |
| `id` (required) | `string` |  |
| `label` (required) | `string` |  |
| `icon` | `React.ReactNode` |  |
| `visible` (required) | `boolean` |  |
| `locked` | `boolean` | Always shown, such as the name column. It can still be moved. |

### SavedView

| Field | Type |  |
| --- | --- | --- |
| `value` (required) | `string` |  |
| `label` (required) | `string` |  |
| `icon` | `React.ReactNode` |  |
| `count` | `React.ReactNode` |  |
| `scope` | `{ icon: React.ReactNode; label: string }` | Who can see it, as a small mark before the name. The label is in its tooltip. |
| `description` | `React.ReactNode` | A second line in the tooltip of the tab, such as what the view leaves out. |

## Samples

### Saved views

Each one keeps its filter, order and columns. Click the open one, or the dots in the list, to rename it, give it an icon or share it.

```tsx
"use client"

import * as React from "react"
import {
  Archive02Icon,
  BicycleIcon,
  Building03Icon,
  Calendar03Icon,
  Delete02Icon,
  FilterIcon,
  InboxIcon,
  LayoutTable01Icon,
  Location01Icon,
  Package01Icon,
  SmileIcon,
  SquareLock02Icon,
  Tag01Icon,
  UserIcon,
  UserMultiple02Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import {
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "ordinalui/dropdown-menu"
import { Icon } from "ordinalui/icon"
import { IconPicker, type PickerIcon } from "ordinalui/icon-picker"
import { Popover, PopoverContent, PopoverTrigger } from "ordinalui/popover"
import {
  DisplayOptions,
  DisplayTrigger,
  ViewTabs,
  type DisplayOption,
  type SavedView,
} from "ordinalui/view-menu"

const viewIcons: PickerIcon[] = [
  { name: "Inbox", icon: InboxIcon },
  { name: "Calendar", icon: Calendar03Icon, keywords: "date due" },
  { name: "Person", icon: UserIcon, keywords: "mine" },
  { name: "Team", icon: UserMultiple02Icon, keywords: "people" },
  { name: "Bicycle", icon: BicycleIcon, keywords: "bike" },
  { name: "Package", icon: Package01Icon, keywords: "parts" },
  { name: "Building", icon: Building03Icon, keywords: "school customer" },
  { name: "Archive", icon: Archive02Icon, keywords: "done" },
  { name: "Table", icon: LayoutTable01Icon },
  { name: "Place", icon: Location01Icon, keywords: "shelf" },
  { name: "Label", icon: Tag01Icon },
  { name: "Repair", icon: Wrench01Icon, keywords: "tool" },
]

export function ViewMenuTabsExample() {
  const [views, setViews] = React.useState<SavedView[]>([
    { value: "open", label: "Open", icon: <Icon icon={InboxIcon} />, count: 24 },
    { value: "today", label: "Due today", icon: <Icon icon={Calendar03Icon} />, count: 6 },
    {
      value: "mine",
      label: "Mine",
      icon: <Icon icon={UserIcon} />,
      scope: { icon: <Icon icon={SquareLock02Icon} />, label: "Only you" },
    },
    { value: "cargo", label: "Cargo bikes", icon: <Icon icon={BicycleIcon} /> },
    { value: "parts", label: "Waiting for parts", icon: <Icon icon={Package01Icon} />, count: 3 },
    { value: "school", label: "Riverside School", icon: <Icon icon={Building03Icon} /> },
    { value: "done", label: "Done this month", icon: <Icon icon={Archive02Icon} /> },
  ])
  const [view, setView] = React.useState("open")
  const change = (value: string, next: Partial<SavedView>) =>
    setViews((now) => now.map((one) => (one.value === value ? { ...one, ...next } : one)))
  const [columns, setColumns] = React.useState<DisplayOption[]>([
    { id: "title", label: "Order", icon: <Icon icon={Wrench01Icon} />, visible: true, locked: true },
    { id: "customer", label: "Customer", icon: <Icon icon={UserMultiple02Icon} />, visible: true },
    { id: "person", label: "Mechanic", icon: <Icon icon={UserIcon} />, visible: true },
    { id: "due", label: "Due", icon: <Icon icon={Calendar03Icon} />, visible: true },
    { id: "shelf", label: "Place", icon: <Icon icon={Location01Icon} />, visible: false },
    { id: "label", label: "Labels", icon: <Icon icon={Tag01Icon} />, visible: false },
  ])
  return (
    <div className="w-full max-w-2xl rounded-2xl border border-border p-2">
      <ViewTabs
        views={views}
        value={view}
        onValueChange={setView}
        onReorder={(values) => setViews(values.map((value) => views.find((one) => one.value === value)!))}
        onCreate={() => {
          setViews([
            ...views,
            { value: `view-${views.length}`, label: "New view", icon: <Icon icon={LayoutTable01Icon} /> },
          ])
          setView(`view-${views.length}`)
        }}
        onRename={(value, label) => change(value, { label })}
        menu={(one, show) => (
          <>
            <DropdownMenuItem
              onClick={() =>
                show(
                  <IconPicker
                    icons={viewIcons}
                    onValueChange={(name) => {
                      change(one.value, { icon: <Icon icon={viewIcons.find((item) => item.name === name)!.icon} /> })
                      show(null)
                    }}
                  />
                )
              }
            >
              <Icon icon={SmileIcon} />
              Change icon
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <Icon icon={UserMultiple02Icon} />
                Who can see it
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuRadioGroup
                  value={one.scope ? "me" : "all"}
                  onValueChange={(who) =>
                    change(one.value, {
                      scope: who === "me" ? { icon: <Icon icon={SquareLock02Icon} />, label: "Only you" } : undefined,
                    })
                  }
                >
                  <DropdownMenuRadioItem value="me">Only you</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="all">Everyone in the workshop</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              disabled={views.length === 1}
              onClick={() => {
                const rest = views.filter((other) => other.value !== one.value)
                setViews(rest)
                if (view === one.value) setView(rest[0].value)
              }}
            >
              <Icon icon={Delete02Icon} />
              Delete view
            </DropdownMenuItem>
          </>
        )}
        actions={
          <>
            <Button variant="ghost" size="sm">
              <Icon icon={FilterIcon} /> <span className="max-sm:sr-only">Filter</span>
            </Button>
            <Popover>
              <PopoverTrigger
                render={<DisplayTrigger changed={columns.filter((column) => column.visible).length !== 4} />}
              />
              <PopoverContent align="end" variant="flush" className="w-80">
                <DisplayOptions options={columns} onChange={setColumns} />
              </PopoverContent>
            </Popover>
          </>
        }
      />
    </div>
  )
}
```

### Columns

Drag to change the order, use the eye to hide one. The name always stays.

```tsx
"use client"

import * as React from "react"
import {
  Calendar03Icon,
  Location01Icon,
  UserMultiple02Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { DisplayOptions, type DisplayOption } from "ordinalui/view-menu"

export function ViewMenuDisplayExample() {
  const [columns, setColumns] = React.useState<DisplayOption[]>([
    { id: "title", label: "Order", icon: <Icon icon={Wrench01Icon} />, visible: true, locked: true },
    { id: "customer", label: "Customer", icon: <Icon icon={UserMultiple02Icon} />, visible: true },
    { id: "due", label: "Due", icon: <Icon icon={Calendar03Icon} />, visible: true },
    { id: "shelf", label: "Place", icon: <Icon icon={Location01Icon} />, visible: false },
  ])
  return (
    <div className="w-full max-w-80 overflow-hidden rounded-lg border border-border">
      <DisplayOptions options={columns} onChange={setColumns} />
    </div>
  )
}
```
