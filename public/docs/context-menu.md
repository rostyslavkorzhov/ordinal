# Context menu

A menu where the pointer is, on right click.

```tsx
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuLabel,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
  ContextMenuSeparator,
  ContextMenuShortcut,
} from "ordinalui/context-menu"
```

## Do

- Repeat actions that can be reached another way. Many people never right-click.

## Avoid

- Actions that exist only here.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Shift F10` | Opens the menu on Windows and Linux. |
| `Enter` `Space` `↓` | Opens the menu. |
| `↑` `↓` | Moves between the entries. |
| `→` `←` | Opens and closes a submenu. |
| `Home` `End` | First and last entry. |
| `A` to `Z` | Jumps to the entry that starts with the letters. |
| `Enter` | Runs the entry. |
| `Esc` | Closes the menu and returns to the button. |

## Parts

- `ContextMenu`: The menu behind the right mouse button, or a long press. Everything in it also has to be reachable without. Takes everything `Base UI ContextMenu.Root` takes.
- `ContextMenuTrigger`: The area the menu belongs to. Takes everything `Base UI ContextMenu.Trigger` takes.
- `ContextMenuContent`: Opens at the pointer, or under the element for keyboard users. Takes everything `DropdownMenuContent` takes.
- `ContextMenuGroup`: Takes everything `Base UI Menu.Group` takes.
- `ContextMenuLabel`: The name of a group. It has to stand inside one. Takes everything `Base UI Menu.GroupLabel` takes.
- `ContextMenuItem`: An action. The menu closes after it. Takes everything `Base UI Menu.Item` takes.
- `ContextMenuCheckboxItem`: On or off. The menu stays open, so that several can be changed at once. Takes everything `Base UI Menu.CheckboxItem` takes.
- `ContextMenuRadioGroup`: Takes everything `Base UI Menu.RadioGroup` takes.
- `ContextMenuRadioItem`: One of several. `variant="icon"` is a bare cell for a grid of icons or colours; its selected state is the fill. Takes everything `Base UI Menu.RadioItem` takes.
- `ContextMenuSub`: A menu behind a row. One level is enough, the second one nobody finds again. Takes everything `Base UI Menu.SubmenuRoot` takes.
- `ContextMenuSubTrigger`: Takes everything `Base UI Menu.SubmenuTrigger` takes.
- `ContextMenuSubContent`: Opens at the side, with its first row level with the one it belongs to. Takes everything `Base UI Menu.Popup` takes.
- `ContextMenuSeparator`: Takes everything `Base UI Menu.Separator` takes.
- `ContextMenuShortcut`: The keys that do the same. They are read from left to right everywhere. Takes everything `<span>` takes.

### ContextMenuLabel

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `inset` | `boolean` |  | Keeps room at the start, so that it lines up with items that have an icon. |

### ContextMenuItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `inset` | `boolean` |  | Keeps room at the start, so that it lines up with items that have an icon. |
| `current` | `boolean` |  | Where people are right now, in a menu that leads to places. The row keeps its fill. |
| `variant` | `"default" \| "destructive"` | `"default"` | `destructive` for what deletes something. Put it last. |

### ContextMenuRadioItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "icon"` | `"default"` |  |

### ContextMenuSubTrigger

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `inset` | `boolean` |  | Keeps room at the start, so that it lines up with items that have an icon. |

### ContextMenuSubContent

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `presentation` | `"popover" \| "drawer" \| "responsive"` |  | Follows the menu around it. |

## Samples

### Right click

The same actions, where the pointer is.

```tsx
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "ordinalui/context-menu"

export function ContextMenuAreaExample() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-28 max-w-md items-center justify-center rounded-2xl border border-dashed border-strong-border text-sm text-muted-foreground">
        Right click here
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>
          Open
          <ContextMenuShortcut>↵</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>Copy link</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
```

### Everything a menu can hold

A heading, ticks, one of several, and a second level.

```tsx
"use client"

import * as React from "react"
import { Copy01Icon, Delete02Icon, Tag01Icon } from "@hugeicons/core-free-icons"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "ordinalui/context-menu"
import { Icon } from "ordinalui/icon"

export function ContextMenuChoicesExample() {
  const [photos, setPhotos] = React.useState(true)
  const [stage, setStage] = React.useState("progress")
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-28 max-w-md items-center justify-center rounded-2xl border border-dashed border-strong-border text-sm text-muted-foreground">
        Right click, or press and hold
      </ContextMenuTrigger>
      <ContextMenuContent className="w-56">
        <ContextMenuGroup>
          <ContextMenuLabel>WO-1042</ContextMenuLabel>
          <ContextMenuItem>
            <Icon icon={Copy01Icon} /> Duplicate
          </ContextMenuItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger>
              <Icon icon={Tag01Icon} /> Stage
            </ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuRadioGroup value={stage} onValueChange={setStage}>
                <ContextMenuRadioItem value="waiting">Waiting</ContextMenuRadioItem>
                <ContextMenuRadioItem value="progress">In progress</ContextMenuRadioItem>
                <ContextMenuRadioItem value="done">Ready</ContextMenuRadioItem>
              </ContextMenuRadioGroup>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem checked={photos} onCheckedChange={setPhotos}>
          Show photos
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">
          <Icon icon={Delete02Icon} /> Delete
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
```
