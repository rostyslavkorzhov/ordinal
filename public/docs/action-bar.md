# Action bar

Actions for a selection or a canvas, docked to the bottom of the page.

```tsx
import {
  ActionBarLayer,
  ActionBar,
  ActionBarGroup,
  ActionBarButton,
  ActionBarFold,
  ActionBarSelection,
  ActionBarSeparator,
} from "ordinalui/action-bar"
```

## Do

- Show it while something is selected, with the number of selected things first.
- Use `ActionBarFold` when there are more than four actions. What has no room moves into a menu.

## Avoid

- Actions for one record. They belong in its header or its menu.

## Keyboard

| Keys | What they do |
| --- | --- |
| `←` `→` `Home` `End` | Moves between the actions. |
| `Esc` | Clears the selection, when `onEscape` does that. |

## Accessibility

- It is a toolbar with a name; set `label`. Icons alone need an `aria-label`.

## Parts

- `ActionBarLayer`: Centres the bar at the bottom of the nearest positioned parent. Takes everything `<div>` takes.
- `ActionBar`: A floating toolbar for a selection or a canvas. With `open={false}` it slides out and leaves the tab order. On a narrow page the keys next to the words disappear, and on a very narrow one the word after the number, too. `onEscape` runs when somebody presses Escape inside, usually to clear the selection. Takes everything `<div>` takes.
- `ActionBarGroup`: Takes everything `<div>` takes.
- `ActionBarButton`: Hides its label when the bar runs out of room. The icon stays, and the label moves into a tooltip. Takes everything `Button` takes.
- `ActionBarFold`: Shows as many actions as fit and folds the rest into a menu. List the most used first. Takes everything `<div>` takes.
- `ActionBarSelection`: How many are selected, and the way out. The children say what is counted. Takes everything `<div>` takes.
- `ActionBarSeparator`

### ActionBar

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `open` | `boolean` | `true` |  |
| `label` | `string` | `"Actions"` | The name of the bar for screen readers. |
| `raised` | `boolean` | `true` | Turn it off when the bar lies on something that already has a shadow. |
| `onEscape` | `() => void` |  |  |

### ActionBarButton

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `icon` (required) | `React.ReactNode` |  |  |

### ActionBarFold

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `actions` (required) | `ActionBarAction[]` |  |  |
| `moreLabel` | `string` | `"More actions"` | The name of the button that holds the actions without room. |

### ActionBarSelection

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `count` (required) | `number` |  |  |
| `icon` | `React.ReactNode` |  |  |
| `onClear` | `() => void` |  | Adds the cross that clears the selection. |
| `clearLabel` | `string` | `"Clear selection"` | The name of the cross. |

## Types

### ActionBarAction

| Field | Type |  |
| --- | --- | --- |
| `label` (required) | `string` |  |
| `icon` | `React.ReactNode` |  |
| `shortcut` | `string` | The key that does the same. It is only shown, the page listens for it. |
| `onSelect` | `() => void` |  |
| `disabled` | `boolean` |  |
| `destructive` | `boolean` |  |

## Samples

### For a selection

It floats at the bottom of a page and leaves when nothing is selected.

```tsx
"use client"

import * as React from "react"
import {
  Calendar03Icon,
  Delete02Icon,
  Download04Icon,
  PencilEdit02Icon,
} from "@hugeicons/core-free-icons"
import {
  ActionBar,
  ActionBarGroup,
  ActionBarLayer,
  ActionBarSelection,
  ActionBarSeparator,
} from "ordinalui/action-bar"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"

export function ActionBarSelectionExample() {
  const [open, setOpen] = React.useState(true)
  return (
    <div className="relative flex h-18 items-center justify-center">
      {!open && (
        <Button variant="outline" onClick={() => setOpen(true)}>
          Select 3 orders
        </Button>
      )}
      <ActionBarLayer>
        <ActionBar label="Selected orders" open={open}>
          <ActionBarSelection count={3} onClear={() => setOpen(false)} />
          <ActionBarSeparator />
          <ActionBarGroup>
            <Button variant="ghost" size="icon" aria-label="Edit">
              <Icon icon={PencilEdit02Icon} />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Move the date">
              <Icon icon={Calendar03Icon} />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Download">
              <Icon icon={Download04Icon} />
            </Button>
          </ActionBarGroup>
          <ActionBarSeparator />
          <Button variant="ghost" size="icon" aria-label="Delete">
            <Icon icon={Delete02Icon} />
          </Button>
        </ActionBar>
      </ActionBarLayer>
    </div>
  )
}
```

### With labels

They disappear one by one when the bar gets narrow.

```tsx
import { Add01Icon, Download04Icon, Search01Icon } from "@hugeicons/core-free-icons"
import { ActionBar, ActionBarButton } from "ordinalui/action-bar"
import { Icon } from "ordinalui/icon"

export function ActionBarLabelsExample() {
  return (
    <div className="@container flex justify-center">
      <ActionBar label="Canvas tools">
        <ActionBarButton icon={<Icon icon={Search01Icon} />}>Find</ActionBarButton>
        <ActionBarButton icon={<Icon icon={Add01Icon} />}>Add a step</ActionBarButton>
        <ActionBarButton icon={<Icon icon={Download04Icon} />}>Export</ActionBarButton>
      </ActionBar>
    </div>
  )
}
```

### Narrow places

What does not fit moves into a menu, so the bar never wraps. Put the most used action first.

```tsx
"use client"

import {
  Calendar03Icon,
  Delete02Icon,
  Download01Icon,
  PrinterIcon,
  UserMultiple02Icon,
} from "@hugeicons/core-free-icons"
import {
  ActionBar,
  ActionBarFold,
  ActionBarSelection,
  ActionBarSeparator,
} from "ordinalui/action-bar"
import { Icon } from "ordinalui/icon"

export function ActionBarFoldExample() {
  const actions = [
    { label: "Assign", icon: <Icon icon={UserMultiple02Icon} /> },
    { label: "Change date", icon: <Icon icon={Calendar03Icon} /> },
    { label: "Print labels", icon: <Icon icon={PrinterIcon} /> },
    { label: "Export", icon: <Icon icon={Download01Icon} /> },
    { label: "Delete", icon: <Icon icon={Delete02Icon} />, destructive: true },
  ].map((action) => ({ ...action, onSelect: () => {} }))
  return (
    <div className="flex flex-col items-start gap-4">
      {["w-full max-w-2xl", "w-full max-w-sm"].map((width) => (
        <div key={width} className={width}>
          <ActionBar label="Selected orders" className="max-w-full">
            <ActionBarSelection count={3} onClear={() => {}} />
            <ActionBarSeparator />
            <ActionBarFold actions={actions} />
          </ActionBar>
        </div>
      ))}
    </div>
  )
}
```
