# Dropdown menu

A menu of actions behind a button.

```tsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
} from "ordinalui/dropdown-menu"
```

## Do

- Group the entries, and put the destructive one last.
- Show the shortcuts. People learn them here.
- Mark the place people are in with `current`, when the menu leads to places.

## Avoid

- Choosing a value for a form. That is a `select`.
- One or two actions. Show them as buttons.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Enter` `Space` `↓` | Opens the menu. |
| `↑` `↓` | Moves between the entries. |
| `→` `←` | Opens and closes a submenu. |
| `Home` `End` | First and last entry. |
| `A` to `Z` | Jumps to the entry that starts with the letters. |
| `Enter` | Runs the entry. |
| `Esc` | Closes the menu and returns to the button. |

## Accessibility

- A button that shows only three dots needs an `aria-label`: "More actions".

## Parts

- `DropdownMenu`: Actions behind a button. For a choice that stays, take a select. Takes everything `Base UI Menu.Root` takes.
- `DropdownMenuTrigger`: `openOn="longPress"` is for a button whose press already does something: holding it for half a second opens the menu instead. Arrow down does the same from the keyboard. Takes everything `Base UI Menu.Trigger` takes.
- `DropdownMenuContent`: As wide as its longest row, at least 128px and at least as wide as the trigger. `presentation="responsive"` brings it up from the bottom edge on a phone, where a thumb reaches it. Takes everything `Base UI Menu.Popup` takes.
- `DropdownMenuGroup`: Takes everything `Base UI Menu.Group` takes.
- `DropdownMenuLabel`: The name of a group. It has to stand inside one. Takes everything `Base UI Menu.GroupLabel` takes.
- `DropdownMenuItem`: An action. The menu closes after it. Takes everything `Base UI Menu.Item` takes.
- `DropdownMenuCheckboxItem`: On or off. The menu stays open, so that several can be changed at once. Takes everything `Base UI Menu.CheckboxItem` takes.
- `DropdownMenuRadioGroup`: Takes everything `Base UI Menu.RadioGroup` takes.
- `DropdownMenuRadioItem`: One of several. `variant="icon"` is a bare cell for a grid of icons or colours; its selected state is the fill. Takes everything `Base UI Menu.RadioItem` takes.
- `DropdownMenuSub`: A menu behind a row. One level is enough, the second one nobody finds again. Takes everything `Base UI Menu.SubmenuRoot` takes.
- `DropdownMenuSubTrigger`: Takes everything `Base UI Menu.SubmenuTrigger` takes.
- `DropdownMenuSubContent`: Opens at the side, with its first row level with the one it belongs to. Takes everything `Base UI Menu.Popup` takes.
- `DropdownMenuSeparator`: Takes everything `Base UI Menu.Separator` takes.
- `DropdownMenuShortcut`: The keys that do the same. They are read from left to right everywhere. Takes everything `<span>` takes.

### DropdownMenu

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Whether it starts open. |

### DropdownMenuTrigger

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `openOn` | `"press" \| "longPress"` | `"press"` |  |

### DropdownMenuContent

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `align` | `Align` | `"start"` | Which edge of the trigger it lines up with. |
| `alignOffset` | `number \| OffsetFunction` | `0` | Moves it along that edge, in pixels. |
| `side` | `Side` | `"bottom"` | The side it opens on. It changes sides when there is no room. |
| `sideOffset` | `number \| OffsetFunction` | `4` | The distance to the trigger, in pixels. |
| `presentation` | `"popover" \| "drawer" \| "responsive"` | `"popover"` | Follows the menu around it. |

### DropdownMenuLabel

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `inset` | `boolean` |  | Keeps room at the start, so that it lines up with items that have an icon. |

### DropdownMenuItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `inset` | `boolean` |  | Keeps room at the start, so that it lines up with items that have an icon. |
| `current` | `boolean` |  | Where people are right now, in a menu that leads to places. The row keeps its fill. |
| `variant` | `"default" \| "destructive"` | `"default"` | `destructive` for what deletes something. Put it last. |

### DropdownMenuRadioItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "icon"` | `"default"` |  |

### DropdownMenuSubTrigger

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `inset` | `boolean` |  | Keeps room at the start, so that it lines up with items that have an icon. |

### DropdownMenuSubContent

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `presentation` | `"popover" \| "drawer" \| "responsive"` |  | Follows the menu around it. |

## Samples

### Actions

Icons in one column, shortcuts in another, the dangerous one last.

```tsx
"use client"

import * as React from "react"
import {
  Copy01Icon,
  Delete02Icon,
  PencilEdit02Icon,
  UserMultiple02Icon,
} from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "ordinalui/dropdown-menu"
import { Icon } from "ordinalui/icon"
import { people } from "ordinalui/samples/data"

export function DropdownMenuActionsExample() {
  const [mine, setMine] = React.useState(true)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>Order</DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>WO-1042</DropdownMenuLabel>
          <DropdownMenuItem>
            <Icon icon={PencilEdit02Icon} /> Edit
            <DropdownMenuShortcut>E</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Icon icon={Copy01Icon} /> Duplicate
            <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <Icon icon={UserMultiple02Icon} /> Assign to
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              {people.slice(0, 3).map((person) => (
                <DropdownMenuItem key={person.id}>{person.name}</DropdownMenuItem>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked={mine} onCheckedChange={setMine}>
          Follow changes
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <Icon icon={Delete02Icon} /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```

### On a phone

It comes up from the bottom edge, where a thumb reaches it. `responsive` does so on phones only.

```tsx
import {
  Archive02Icon,
  Copy01Icon,
  Delete02Icon,
  UserMultiple02Icon,
} from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "ordinalui/dropdown-menu"
import { Icon } from "ordinalui/icon"
import { people } from "ordinalui/samples/data"

export function DropdownMenuPhoneExample() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>Order WO-1042</DropdownMenuTrigger>
      <DropdownMenuContent presentation="drawer">
        <DropdownMenuItem>
          <Icon icon={Copy01Icon} /> Duplicate
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <Icon icon={UserMultiple02Icon} /> Hand over to
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            {people.slice(0, 3).map((person) => (
              <DropdownMenuItem key={person.id}>{person.name}</DropdownMenuItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <Icon icon={Archive02Icon} /> Archive
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <Icon icon={Delete02Icon} /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```

### A second meaning

A press sends, holding it for half a second or the down arrow offers the other ways.

```tsx
"use client"

import * as React from "react"
import { SentIcon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "ordinalui/dropdown-menu"
import { Icon } from "ordinalui/icon"

export function DropdownMenuLongPressExample() {
  const [sent, setSent] = React.useState("")
  return (
    <div className="flex items-center gap-3 text-sm text-muted-foreground">
      <DropdownMenu>
        <DropdownMenuTrigger openOn="longPress" render={<Button />} onClick={() => setSent("Sent now")}>
          <Icon flip icon={SentIcon} /> Send
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => setSent("Leaves tomorrow at 8:00")}>Tomorrow at 8:00</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSent("Leaves on Monday at 8:00")}>Monday at 8:00</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {sent}
    </div>
  )
}
```
