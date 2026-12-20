# Menu parts

Pieces shared by the menus: a second line, a value, a search row.

```tsx
import {
  MenuItemText,
  MenuItemMark,
  MenuItemValue,
  MenuEmpty,
  MenuStatus,
  MenuSearchRow,
} from "ordinalui/menu-parts"
```

## Do

- Show `MenuStatus` while a list loads, when it fails and when nothing matches.
- Put a colour in front of a name with `MenuItemMark`. The names line up with rows that have an icon.

## Avoid

- A menu that opens empty.

## Accessibility

- The state is read out when it changes.

## Parts

- `MenuItemText`: Title over description. Add it as the item's content and the icon aligns to the first line.
- `MenuItemMark`: The mark of a choice in front of its name: a dot, or an icon in the same colour. It is as wide as an icon, so the names line up with rows that have one. Screen readers skip it. Takes everything `<span>` takes.
- `MenuItemValue`: The quiet value at the end of a row: a count, a date, the current setting. Takes everything `<span>` takes.
- `MenuEmpty`: "Nothing found", centred, with an optional second line and action. Takes everything `<div>` takes.
- `MenuStatus`: What a list shows instead of its rows: loading, failed, nothing found, or nothing there yet. Pass `query` and it says what was searched for. `children` is the way out, such as "Create order".
- `MenuSearchRow`: A search field pinned to the top of a popup. Put an input with `menuSearchInput` inside. Takes everything `<div>` takes.

### MenuItemText

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` (required) | `React.ReactNode` |  |  |
| `description` | `React.ReactNode` |  |  |

### MenuItemMark

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `color` | `Hue` |  | One of the 18 hues. |

### MenuEmpty

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` (required) | `React.ReactNode` |  |  |
| `description` | `React.ReactNode` |  |  |

### MenuStatus

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `state` | `"empty" \| "loading" \| "error"` | `"empty"` |  |
| `query` | `string` | `""` |  |
| `labels` | `Partial<{ empty, noResults, loading, error, retry }>` |  | The words inside, for other languages. |
| `onRetry` | `() => void` |  | Adds the button next to an error. |
| `rows` | `number` | `3` | Placeholder rows while loading. |

### MenuSearchRow

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `suffix` | `React.ReactNode` |  |  |

## Types

`MenuStatusLabels` is `typeof menuStatusLabels`.

## Samples

### Rows

A second line explains, a colour stands for a state, and a quiet value says how it is set now.

```tsx
import { Calendar03Icon, Flag02Icon, Share08Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import {
  MenuItemMark,
  MenuItemText,
  MenuItemValue,
  menuSearchInput,
  MenuSearchRow,
} from "ordinalui/menu-parts"
import { menuItem, popupSurface } from "ordinalui/lib/styles"
import { cn } from "ordinalui/lib/utils"

const menu = cn(popupSurface, "w-full max-w-64 p-1")

export function MenuPartsRowsExample() {
  return (
    <div className={cn(menu, "overflow-hidden p-0")}>
      <MenuSearchRow>
        <input aria-label="Search" placeholder="Search…" className={menuSearchInput} />
      </MenuSearchRow>
      <div className="p-1">
        <div className={menuItem}>
          <Icon icon={Share08Icon} />
          <MenuItemText title="Share with the customer" description="They can see the price, not the notes" />
        </div>
        <div className={menuItem}>
          <Icon icon={Calendar03Icon} />
          Due
          <MenuItemValue>18 Sept</MenuItemValue>
        </div>
        <div className={menuItem}>
          <MenuItemMark color="amber" />
          State
          <MenuItemValue>In progress</MenuItemValue>
        </div>
        <div className={menuItem}>
          <MenuItemMark color="red">
            <Icon icon={Flag02Icon} />
          </MenuItemMark>
          Priority
          <MenuItemValue>High</MenuItemValue>
        </div>
      </div>
    </div>
  )
}
```

### Instead of rows

Loading, failed, nothing found and nothing there yet, the same in every list that opens.

```tsx
"use client"

import { Button } from "ordinalui/button"
import { MenuEmpty, MenuStatus } from "ordinalui/menu-parts"
import { popupSurface } from "ordinalui/lib/styles"
import { cn } from "ordinalui/lib/utils"

const menu = cn(popupSurface, "w-full max-w-64 p-1")

export function MenuPartsStatesExample() {
  return (
    <div className="grid items-start gap-4 sm:grid-cols-2">
      <div className={menu}>
        <MenuStatus state="loading" />
      </div>
      <div className={menu}>
        <MenuStatus state="error" onRetry={() => {}} />
      </div>
      <div className={menu}>
        <MenuStatus query="Tandem">
          <Button variant="outline" size="xs">
            Create “Tandem”
          </Button>
        </MenuStatus>
      </div>
      <div className={menu}>
        <MenuEmpty title="No saved views" description="Save one from the filter menu." />
      </div>
    </div>
  )
}
```
