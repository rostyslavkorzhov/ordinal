# Popover

A small panel next to the thing it belongs to.

```tsx
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
  PopoverClose,
  PopoverBar,
  PopoverBarActions,
  PopoverBarBack,
  PopoverBody,
  PopoverFooter,
  PopoverGroup,
  PopoverLabel,
  PopoverItem,
  PopoverSubview,
  PopoverSubviewBody,
  PopoverSeparator,
} from "ordinalui/popover"
```

## Do

- Use it for a few settings that belong to the button they open from.
- Go deeper with `PopoverSubview` instead of opening a second one.

## Avoid

- Something people have to finish. That is a `dialog`.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Enter` `Space` | Opens it. |
| `Tab` | Moves through the panel. |
| `Esc` | Closes it and returns to the button. |

## Accessibility

- `PopoverTitle` is its name. Without one, set `aria-label` on the content.

## Parts

- `Popover`: Content in a small window next to its button. For a list of actions use DropdownMenu. Takes everything `Base UI Popover.Root` takes.
- `PopoverTrigger`: Takes everything `Base UI Popover.Trigger` takes.
- `PopoverContent`: 288px wide with 10px of padding. `variant="flush"` drops the padding for popovers made of a bar, a scrolling body and a footer. `presentation="responsive"` brings it up from the bottom edge on a phone. Without a PopoverTitle it is called like the button that opened it. Takes everything `Base UI Popover.Popup` takes.
- `PopoverHeader`: The title and one sentence about it. Takes everything `<header>` takes.
- `PopoverTitle`: Takes everything `Base UI Popover.Title` takes.
- `PopoverDescription`: Takes everything `Base UI Popover.Description` takes.
- `PopoverClose`: Takes everything `Base UI Popover.Close` takes.
- `PopoverBar`: A 40px bar with a title and actions at the top of a flush popover. Takes everything `<div>` takes.
- `PopoverBarActions`: Takes everything `<div>` takes.
- `PopoverBarBack`: Returns to the previous view of a popover that has several. Takes everything `Button` takes.
- `PopoverBody`: Takes everything `<div>` takes.
- `PopoverFooter`: Bleeds to the edges of the popover and sits on a thin line. Takes everything `<div>` takes.
- `PopoverGroup`: Takes everything `<div>` takes.
- `PopoverLabel`: Takes everything `<div>` takes.
- `PopoverItem`: A row that looks and highlights like a menu item. Takes everything `<button>` takes.
- `PopoverSubview`: A nested view. Put it next to the first view while it is open: it takes over, so there is nothing to unmount. Focus goes to the chosen row, or to the first one, and back to where it came from. The arrow key towards the start calls `onBack`. Takes everything `<div>` takes.
- `PopoverSubviewBody`: The scrolling part of a subview, up to 448px. Takes everything `<div>` takes.
- `PopoverSeparator`: Takes everything `<div>` takes.

### PopoverContent

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `align` | `Align` |  | Which edge of the trigger it lines up with. |
| `alignOffset` | `number \| OffsetFunction` |  | Moves it along that edge, in pixels. |
| `side` | `Side` |  | The side it opens on. It changes sides when there is no room. |
| `sideOffset` | `number \| OffsetFunction` | `4` | The distance to the trigger, in pixels. |
| `variant` | `"default" \| "flush"` | `"default"` |  |
| `backdrop` | `boolean` | `false` | Dims the page. Use it with `modal` when the popover is a task of its own. |
| `presentation` | `"popover" \| "drawer" \| "responsive"` | `"popover"` | `responsive` is a drawer on phones. |

### PopoverSubview

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `onBack` | `() => void` |  |  |

## Samples

### Next to its trigger

For a small form or an explanation.

```tsx
import { Button } from "ordinalui/button"
import { Field, FieldLabel } from "ordinalui/field"
import { Input } from "ordinalui/input"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "ordinalui/popover"

export function PopoverBasicExample() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Opening hours</PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Opening hours</PopoverTitle>
          <PopoverDescription>Slots are offered inside these hours.</PopoverDescription>
        </PopoverHeader>
        <Field orientation="horizontal">
          <FieldLabel htmlFor="p-from">From</FieldLabel>
          <Input id="p-from" type="time" defaultValue="08:30" className="w-28" />
        </Field>
      </PopoverContent>
    </Popover>
  )
}
```

### Several views in one popover

The second one slides over the first. Arrow left or the button goes back.

```tsx
"use client"

import * as React from "react"
import {
  ArrowRight01Icon,
  Calendar03Icon,
  FilterIcon,
  UserMultiple02Icon,
} from "@hugeicons/core-free-icons"
import { Avatar, AvatarFallback } from "ordinalui/avatar"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"
import { MenuItemValue } from "ordinalui/menu-parts"
import {
  Popover,
  PopoverBar,
  PopoverBarActions,
  PopoverBarBack,
  PopoverContent,
  PopoverItem,
  PopoverSubview,
  PopoverSubviewBody,
  PopoverTitle,
  PopoverTrigger,
} from "ordinalui/popover"
import { people } from "ordinalui/samples/data"

export function PopoverViewsExample() {
  const [view, setView] = React.useState<"list" | "person">("list")
  const [person, setPerson] = React.useState(people[1])
  return (
    <Popover onOpenChange={(open) => open && setView("list")}>
      <PopoverTrigger render={<Button variant="outline" />}>
        <Icon data-icon="inline-start" icon={FilterIcon} />
        {person.name}
      </PopoverTrigger>
      <PopoverContent variant="flush" align="start">
        <div className="p-1">
          <PopoverItem onClick={() => setView("person")}>
            <Icon icon={UserMultiple02Icon} /> Mechanic
            <MenuItemValue>{person.name}</MenuItemValue>
            <Icon flip icon={ArrowRight01Icon} />
          </PopoverItem>
          <PopoverItem>
            <Icon icon={Calendar03Icon} /> Due
            <MenuItemValue>This week</MenuItemValue>
          </PopoverItem>
        </div>
        {view === "person" && (
          <PopoverSubview onBack={() => setView("list")}>
            <PopoverBar>
              <PopoverBarBack onClick={() => setView("list")} />
              <PopoverTitle>Mechanic</PopoverTitle>
              <PopoverBarActions>
                <Button variant="ghost" size="xs" onClick={() => setPerson(people[1])}>
                  Reset
                </Button>
              </PopoverBarActions>
            </PopoverBar>
            <PopoverSubviewBody>
              {people.map((one) => (
                <PopoverItem
                  key={one.id}
                  data-current={one === person || undefined}
                  onClick={() => {
                    setPerson(one)
                    setView("list")
                  }}
                >
                  <Avatar size="xs" color={one.color}>
                    <AvatarFallback>{one.initials}</AvatarFallback>
                  </Avatar>
                  {one.name}
                </PopoverItem>
              ))}
            </PopoverSubviewBody>
          </PopoverSubview>
        )}
      </PopoverContent>
    </Popover>
  )
}
```

### A task with an end

The middle scrolls, the buttons stay. Closing without saving is always possible.

```tsx
import { Button } from "ordinalui/button"
import { Checkbox } from "ordinalui/checkbox"
import { Label } from "ordinalui/label"
import {
  Popover,
  PopoverBar,
  PopoverBody,
  PopoverClose,
  PopoverContent,
  PopoverFooter,
  PopoverTitle,
  PopoverTrigger,
} from "ordinalui/popover"

export function PopoverFooterExample() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Choose parts</PopoverTrigger>
      <PopoverContent variant="flush" align="start" className="w-64">
        <PopoverBar>
          <PopoverTitle>Parts on this order</PopoverTitle>
        </PopoverBar>
        <PopoverBody>
          {["Chain, 11 speed", "Cassette 11–34", "Brake pads", "Inner tube 28″", "Grip tape", "Saddle clamp"].map(
            (part, i) => (
              <Label key={part} className="flex h-8 items-center gap-2 rounded-sm px-2 font-normal hover:bg-accent">
                <Checkbox defaultChecked={i < 2} />
                {part}
              </Label>
            )
          )}
        </PopoverBody>
        <PopoverFooter className="mx-0 mb-0 justify-end">
          <PopoverClose render={<Button variant="ghost" size="sm" />}>Cancel</PopoverClose>
          <PopoverClose render={<Button size="sm" />}>Save</PopoverClose>
        </PopoverFooter>
      </PopoverContent>
    </Popover>
  )
}
```

### On a phone

The same parts, pinned to the bottom edge with the page dimmed behind them.

```tsx
import { Button } from "ordinalui/button"
import { Field, FieldLabel } from "ordinalui/field"
import { Input } from "ordinalui/input"
import {
  Popover,
  PopoverBody,
  PopoverContent,
  PopoverFooter,
  PopoverTrigger,
} from "ordinalui/popover"

export function PopoverPhoneExample() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Hours</PopoverTrigger>
      <PopoverContent presentation="drawer" variant="flush">
        <PopoverBody className="p-2.5">
          <Field>
            <FieldLabel htmlFor="pp-hours">Hours worked</FieldLabel>
            <Input id="pp-hours" defaultValue="3.5" inputMode="decimal" />
          </Field>
        </PopoverBody>
        <PopoverFooter>
          <Button size="sm">Save</Button>
        </PopoverFooter>
      </PopoverContent>
    </Popover>
  )
}
```
