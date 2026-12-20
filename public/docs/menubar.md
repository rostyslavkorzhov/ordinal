# Menubar

Several menus in one row, as in a desktop app.

```tsx
import {
  Menubar,
  MenubarTrigger,
  MenubarContent,
  MenubarGroup,
  MenubarLabel,
  MenubarItem,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
  MenubarSeparator,
  MenubarShortcut,
} from "ordinalui/menubar"
```

## Do

- Use it in editors with many commands.

## Avoid

- Websites and simple tools. A `dropdown-menu` or the `navigation-menu` is enough.

## Keyboard

| Keys | What they do |
| --- | --- |
| `←` `→` | The menu before and after. |
| `Enter` `Space` `↓` | Opens the menu. |
| `↑` `↓` | Moves between the entries. |
| `→` `←` | Opens and closes a submenu. |
| `Home` `End` | First and last entry. |
| `A` to `Z` | Jumps to the entry that starts with the letters. |
| `Enter` | Runs the entry. |
| `Esc` | Closes the menu and returns to the button. |

## Parts

- `Menubar`: The menus of an app in one row. With one of them open, the pointer opens the next one by passing over it. Takes everything `Base UI Menubar` takes.
- `MenubarTrigger`: Takes everything `DropdownMenuTrigger` takes.
- `MenubarContent`: Its edge lines up with the bar, not with the button. Takes everything `DropdownMenuContent` takes.
- `MenubarGroup`: Takes everything `Base UI Menu.Group` takes.
- `MenubarLabel`: The name of a group. It has to stand inside one. Takes everything `Base UI Menu.GroupLabel` takes.
- `MenubarItem`: An action. The menu closes after it. Takes everything `Base UI Menu.Item` takes.
- `MenubarCheckboxItem`: On or off. The menu stays open, so that several can be changed at once. Takes everything `Base UI Menu.CheckboxItem` takes.
- `MenubarRadioGroup`: Takes everything `Base UI Menu.RadioGroup` takes.
- `MenubarRadioItem`: One of several. `variant="icon"` is a bare cell for a grid of icons or colours; its selected state is the fill. Takes everything `Base UI Menu.RadioItem` takes.
- `MenubarSub`: A menu behind a row. One level is enough, the second one nobody finds again. Takes everything `Base UI Menu.SubmenuRoot` takes.
- `MenubarSubTrigger`: Takes everything `Base UI Menu.SubmenuTrigger` takes.
- `MenubarSubContent`: Opens at the side, with its first row level with the one it belongs to. Takes everything `Base UI Menu.Popup` takes.
- `MenubarSeparator`: Takes everything `Base UI Menu.Separator` takes.
- `MenubarShortcut`: The keys that do the same. They are read from left to right everywhere. Takes everything `<span>` takes.

### MenubarLabel

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `inset` | `boolean` |  | Keeps room at the start, so that it lines up with items that have an icon. |

### MenubarItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `inset` | `boolean` |  | Keeps room at the start, so that it lines up with items that have an icon. |
| `current` | `boolean` |  | Where people are right now, in a menu that leads to places. The row keeps its fill. |
| `variant` | `"default" \| "destructive"` | `"default"` | `destructive` for what deletes something. Put it last. |

### MenubarRadioItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "icon"` | `"default"` |  |

### MenubarSubTrigger

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `inset` | `boolean` |  | Keeps room at the start, so that it lines up with items that have an icon. |

### MenubarSubContent

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `presentation` | `"popover" \| "drawer" \| "responsive"` |  | Follows the menu around it. |

## Samples

### For tools with many commands

Open one menu, then move between them.

```tsx
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "ordinalui/menubar"

export function MenubarBasicExample() {
  return (
    <Menubar className="w-fit">
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New order <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>Import…</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            Print <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>List</MenubarItem>
          <MenubarItem>Board</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
```

### Ticks and second levels

The same rows as in every other menu.

```tsx
"use client"

import * as React from "react"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "ordinalui/menubar"

export function MenubarChoicesExample() {
  const [grid, setGrid] = React.useState(true)
  const [zoom, setZoom] = React.useState("100")
  return (
    <Menubar className="w-fit">
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarLabel>Plan</MenubarLabel>
            <MenubarCheckboxItem checked={grid} onCheckedChange={setGrid}>
              Show the grid
            </MenubarCheckboxItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Zoom</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
                <MenubarRadioItem value="50">50%</MenubarRadioItem>
                <MenubarRadioItem value="100">100%</MenubarRadioItem>
                <MenubarRadioItem value="200">200%</MenubarRadioItem>
              </MenubarRadioGroup>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarItem>
            Full screen <MenubarShortcut>⌃⌘F</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Help</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Keyboard shortcuts</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
```
