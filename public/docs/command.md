# Command

A searchable list of pages, records and actions.

```tsx
import {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandStatus,
  CommandGroup,
  CommandSeparator,
  CommandItem,
  CommandItemValue,
  CommandShortcut,
  CommandFooter,
  CommandFooterItem,
  CommandPreview,
} from "ordinalui/command"
```

## Do

- Open it with Cmd K from everywhere, and show the shortcut of every action that has one.
- List what was used last before anybody types.

## Avoid

- Making it the only way to an action.

## Keyboard

| Keys | What they do |
| --- | --- |
| `↑` `↓` `Home` `End` | Moves between the entries. |
| `Enter` | Runs the entry. |
| `Tab` | Goes to the small button of the highlighted entry, if it has one. |
| `Backspace` | Goes back one level when the field is empty. |
| `Esc` | Closes it. |

## Accessibility

- After an `action` has taken its row away, put the focus back into the search.

## Parts

- `Command`: 8px of padding, as in the palette. `size="sm"` halves it for a list inside a popover. Takes everything `Command` takes.
- `CommandDialog`: The palette: anchored to the upper third, so results grow downwards only. Takes everything `Dialog` takes.
- `CommandInput`: A row with a thin line under it. `boxed` puts the field in a frame instead; `onBack` adds the button for a nested view, `suffix` a filter or scope at the end. Takes everything `Command.Input` takes.
- `CommandList`: The rows, up to 288px of them. In the palette it takes the height there is. Takes everything `Command.List` takes.
- `CommandEmpty`: Shown while nothing in the list fits the search. Takes everything `Command.Empty` takes.
- `CommandStatus`: In place of the list while results are on their way, or when the search failed. Takes everything `MenuStatus` takes.
- `CommandGroup`: Rows under a `heading`. In a search it goes away with its last row. Takes everything `Command.Group` takes.
- `CommandSeparator`: Only a line, with no meaning for a screen reader: a list may hold nothing but options. It goes away in a search. Takes everything `<div>` takes.
- `CommandItem`: `checked` shows the tick, `current` marks the page you are on. Takes everything `Command.Item` takes.
- `CommandItemValue`: The value at the end of a row: how many, until when. Takes everything `<span>` takes.
- `CommandShortcut`: The keys that do the same. Takes everything `<span>` takes.
- `CommandFooter`: A strip under the list: a legend of keys, or `CommandFooterItem`s stacked as rows. Takes everything `<div>` takes.
- `CommandFooterItem`: A row that stays put while the list scrolls, such as "Create order". Takes everything `<button>` takes.
- `CommandPreview`: List on the left, details of the highlighted item on the right. Takes everything `<div>` takes.

### Command

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"default" \| "sm"` | `"default"` |  |

### CommandDialog

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` | `string` | `"Command menu"` |  |
| `description` | `string` | `"Search for a page, a record or an action"` |  |
| `size` | `"default" \| "lg" \| "md" \| "3xl" \| "full"` | `"default"` |  |
| `shouldFilter` | `boolean` |  | Turn it off when the server does the searching. |
| `filter` | `React.ComponentProps<typeof Command>["filter"]` |  | Your own ranking: 0 hides an item, 1 puts it first. |

### CommandInput

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `suffix` | `React.ReactNode` |  |  |
| `onBack` | `() => void` |  |  |
| `backLabel` | `string` | `"Back"` | The name of the back button. |
| `boxed` | `boolean` | `onBack !== undefined` |  |

### CommandEmpty

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | `"No results"` |  |
| `description` | `React.ReactNode` |  |  |

### CommandSeparator

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `alwaysRender` | `boolean` | `false` | Stay while somebody is searching. Separators hide then. |

### CommandItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `checked` | `boolean` |  |  |
| `current` | `boolean` |  |  |
| `action` | `React.ReactNode` |  | A small button for the item itself, such as "Remove". With the keyboard it is one Tab away from the search. |

## Samples

### Everything from the keyboard

Pages, records and actions in one list.

```tsx
"use client"

import * as React from "react"
import {
  Calendar03Icon,
  InboxIcon,
  Settings01Icon,
  UserAdd01Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandItemValue,
  CommandList,
  CommandShortcut,
} from "ordinalui/command"
import { Icon } from "ordinalui/icon"
import { Kbd } from "ordinalui/kbd"

export function CommandPaletteExample() {
  const [open, setOpen] = React.useState(false)
  const list = (
    <>
      <CommandInput placeholder="Search or run a command…" />
      <CommandList>
        <CommandEmpty title="Nothing matches" description="Try a number, a name or a verb." />
        <CommandGroup heading="Go to">
          <CommandItem>
            <Icon icon={InboxIcon} /> Inbox
            <CommandShortcut>G I</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <Icon icon={Wrench01Icon} /> Orders
            <CommandItemValue>24 open</CommandItemValue>
          </CommandItem>
          <CommandItem>
            <Icon icon={Calendar03Icon} /> Calendar
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading="Actions">
          <CommandItem>
            <Icon icon={UserAdd01Icon} /> Invite a person
          </CommandItem>
          <CommandItem>
            <Icon icon={Settings01Icon} /> Open settings
            <CommandShortcut>⌘,</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
      <CommandFooter className="px-4">
        <span className="flex items-center gap-1.5">
          <Kbd>↑↓</Kbd> Move
        </span>
        <span className="flex items-center gap-1.5">
          <Kbd>↵</Kbd> Open
        </span>
      </CommandFooter>
    </>
  )
  return (
    <div className="flex flex-col items-start gap-4">
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open as a dialog
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        {list}
      </CommandDialog>
      <Command className="w-full max-w-lg rounded-2xl border">{list}</Command>
    </div>
  )
}
```

### A list with a preview

The right side follows the highlighted row. A row under the list never scrolls away.

```tsx
"use client"

import * as React from "react"
import { Add01Icon, Wrench01Icon } from "@hugeicons/core-free-icons"
import {
  Command,
  CommandFooter,
  CommandFooterItem,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPreview,
  CommandSeparator,
} from "ordinalui/command"
import { Icon } from "ordinalui/icon"
import { MenuItemText } from "ordinalui/menu-parts"
import { Text } from "ordinalui/typography"
import { money, orders } from "ordinalui/samples/data"

export function CommandPreviewExample() {
  const [value, setValue] = React.useState(orders[0].id)
  const order = orders.find((one) => one.id === value) ?? orders[0]
  return (
    <Command value={value} onValueChange={setValue} className="w-full max-w-2xl rounded-2xl border">
      <CommandInput placeholder="Find an order…" />
      <div className="flex h-72 min-h-0">
        <CommandList className="max-h-none min-w-0 flex-1">
          <CommandGroup heading="Open">
            {orders.slice(0, 4).map((one) => (
              <CommandItem key={one.id} value={one.id} keywords={[one.title, one.customer]}>
                <Icon icon={Wrench01Icon} />
                <MenuItemText title={one.title} description={one.customer} />
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Ready">
            {orders.slice(5, 7).map((one) => (
              <CommandItem key={one.id} value={one.id} keywords={[one.title, one.customer]}>
                <Icon icon={Wrench01Icon} />
                <MenuItemText title={one.title} description={one.customer} />
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
        <CommandPreview>
          <Text weight="medium">{order.title}</Text>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-xs">
            <dt className="text-muted-foreground">Customer</dt>
            <dd>{order.customer}</dd>
            <dt className="text-muted-foreground">Mechanic</dt>
            <dd>{order.person.name}</dd>
            <dt className="text-muted-foreground">Total</dt>
            <dd>{money(order.total)}</dd>
          </dl>
        </CommandPreview>
      </div>
      <CommandFooter>
        <CommandFooterItem>
          <Icon icon={Add01Icon} /> New order
        </CommandFooterItem>
      </CommandFooter>
    </Command>
  )
}
```

### Rows with a button

What was opened last stands first, and the cross takes it off the list.

```tsx
"use client"

import * as React from "react"
import { Calendar03Icon, Cancel01Icon, InboxIcon, Wrench01Icon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "ordinalui/command"
import { Icon } from "ordinalui/icon"
import { orders } from "ordinalui/samples/data"

export function CommandRecentExample() {
  const [recent, setRecent] = React.useState(orders.slice(0, 3))
  const search = React.useRef<HTMLInputElement>(null)
  return (
    <Command className="w-full max-w-lg rounded-2xl border">
      <CommandInput ref={search} placeholder="Find an order or a page…" />
      <CommandList>
        <CommandEmpty />
        {recent.length > 0 && (
          <CommandGroup heading="Opened last">
            {recent.map((order) => (
              <CommandItem
                key={order.id}
                value={order.title}
                action={
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    aria-label={`Remove ${order.title}`}
                    onClick={() => {
                      setRecent(recent.filter((one) => one !== order))
                      search.current?.focus()
                    }}
                  >
                    <Icon icon={Cancel01Icon} />
                  </Button>
                }
              >
                <Icon icon={Wrench01Icon} /> {order.title}
              </CommandItem>
            ))}
          </CommandGroup>
        )}
        <CommandGroup heading="Go to">
          <CommandItem>
            <Icon icon={InboxIcon} /> Inbox
          </CommandItem>
          <CommandItem>
            <Icon icon={Calendar03Icon} /> Calendar
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
```

### While it searches, and when it fails

The list keeps its place, so nothing jumps when the results arrive.

```tsx
"use client"

import { Command, CommandInput, CommandStatus } from "ordinalui/command"

export function CommandWaitingExample() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {(["loading", "error"] as const).map((state) => (
        <Command key={state} className="rounded-2xl border">
          <CommandInput placeholder="Find an order…" />
          <CommandStatus state={state} onRetry={() => {}} />
        </Command>
      ))}
    </div>
  )
}
```
