# Select

One choice from a list that opens.

```tsx
import {
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
} from "ordinalui/select"
```

## Do

- Use it for five to fifteen options people know.
- Set `variant="pill"` for a value in a row, on a card or in a record. In a form it stays a field.
- Pass `onClear` where no choice is a valid answer. The arrows turn into a cross once something is picked.

## Avoid

- Long lists. A `combobox` can be searched.
- Two to four options. A `segment` or a `radio-group` shows them all.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Enter` `Space` `↓` `↑` | Opens the list. |
| `↑` `↓` | Moves between the options. |
| `A` to `Z` | Jumps to the option that starts with the letters. |
| `Enter` | Picks the option. |
| `Esc` | Closes the list without a change. |
| `Backspace` `Delete` | Empties the field, where that is allowed. |

## Accessibility

- It needs a label: `FieldLabel`, or `aria-label` in a toolbar.

## Parts

- `SelectGroup`: Takes everything `Base UI Select.Group` takes.
- `SelectValue`: What is chosen, or what the function between the tags makes of it. Takes everything `Base UI Select.Value` takes.
- `SelectTrigger`: With `onClear`, a filled select has a cross instead of the arrows. Backspace and Delete empty it, too. Takes everything `Base UI Select.Trigger` takes.
- `SelectContent`: As wide as its trigger, or wider where an option needs it. `width="content"` takes the width of the longest option. `aside` floats next to the list for a preview of the highlighted option; touch screens do not show it. Takes everything `Base UI Select.Popup` takes.
- `SelectLabel`: Takes everything `Base UI Select.GroupLabel` takes.
- `SelectItem`: `description` adds a second line; the trigger still shows only the label. `media` sits in front of both lines: an icon, a flag, a logo or a small picture. Takes everything `Base UI Select.Item` takes.
- `SelectSeparator`: Takes everything `Base UI Select.Separator` takes.

### SelectTrigger

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"outline" \| "base" \| "subtle" \| "ghost" \| "glass" \| "inline" \| "pill"` | `"outline"` | `pill`: A value in a table, a list or a record. No arrows: the round shape says that it can be changed. |
| `size` | `"xs" \| "sm" \| "default" \| "lg"` | `variant === "pill" ? "xs" : "default"` |  |
| `color` | `Hue` |  | The colour of the value, for a pill. |
| `compact` | `boolean` | `false` | A pill that shows only the ring or the face. The words stay for screen readers. |
| `showIcon` | `boolean` | `variant !== "pill"` | The arrows at the end. A pill has none. |
| `loading` | `boolean` | `false` |  |
| `onClear` | `() => void` |  | Pass it whether there is a value or not. The cross comes and goes by itself. |
| `clearLabel` | `string` | `"Clear"` | The name of the cross. |

### SelectContent

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `align` | `Align` | `"start"` | Which edge of the trigger it lines up with. |
| `alignOffset` | `number \| OffsetFunction` |  | Moves it along that edge, in pixels. |
| `side` | `Side` |  | The side it opens on. It changes sides when there is no room. |
| `sideOffset` | `number \| OffsetFunction` | `4` | The distance to the trigger, in pixels. |
| `alignItemWithTrigger` | `boolean` | `false` | Whether the positioner overlaps the trigger so the selected item's text is aligned with the trigger's value text. This only applies to mouse input and is automatically disabled if there is not enough space. Ignored in a filterable select. |
| `width` | `"anchor" \| "content"` | `"anchor"` |  |
| `variant` | `"default" \| "glass"` | `"default"` | `glass` is see-through, for lists over pictures and maps. |
| `aside` | `React.ReactNode` |  |  |

### SelectItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `description` | `React.ReactNode` |  |  |
| `media` | `React.ReactNode` |  | Stays in the list: the closed select shows only the name. An icon that should come along goes in the children. |
| `mediaSize` | `"default" \| "wide" \| "thumbnail"` | `"default"` | 16px, 32 × 20px or 56 × 40px. |

## Samples

### One of a known list

Every item can carry a second line.

```tsx
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "ordinalui/select"

export function SelectBasicExample() {
  const items = { standard: "Standard", touring: "Touring", cargo: "Cargo" }
  return (
    <Select defaultValue="touring" items={items}>
      <SelectTrigger className="w-56" aria-label="Checklist">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Checklists</SelectLabel>
          <SelectItem value="standard" description="Brakes, gears, tyres">
            Standard
          </SelectItem>
          <SelectItem value="touring" description="Standard plus racks and lights">
            Touring
          </SelectItem>
          <SelectItem value="cargo" description="Standard plus battery and frame">
            Cargo
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
```

### As a pill

For a value in a row, a card or the facts of a record: it looks like the value, and opens what the value could be instead. No arrow is needed, the round shape says it.

```tsx
"use client"

import * as React from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "ordinalui/select"
import { StageRing } from "ordinalui/stage-ring"
import { stages, steps, type Stage } from "ordinalui/samples/data"

export function SelectPillExample() {
  const [stage, setStage] = React.useState<Stage>("progress")
  const option = (id: Stage) => (
    <>
      <StageRing value={stages[id].at} color={stages[id].color} /> {stages[id].label}
    </>
  )
  return (
    <Select value={stage} onValueChange={(next) => next && setStage(next)}>
      <SelectTrigger variant="pill" color={stages[stage].color} aria-label="Stage">
        <SelectValue>{option}</SelectValue>
      </SelectTrigger>
      <SelectContent width="content">
        {steps.map((id) => (
          <SelectItem key={id} value={id}>
            {option(id)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
```

### Loading and clearing

A list that is still on its way, and a choice that can be taken back.

```tsx
"use client"

import * as React from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "ordinalui/select"

export function SelectExtrasExample() {
  const [value, setValue] = React.useState<string | null>("mill")
  const shops = { harbour: "Harbour Street", mill: "Mill Lane" }
  return (
    <div className="flex flex-wrap gap-4">
      <Select value={value} onValueChange={setValue} items={shops}>
        <SelectTrigger className="w-52" aria-label="Shop" onClear={() => setValue(null)}>
          <SelectValue placeholder="Any shop" />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(shops).map(([id, name]) => (
            <SelectItem key={id} value={id}>
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select disabled>
        <SelectTrigger className="w-52" aria-label="Price list" loading>
          <SelectValue placeholder="Loading the lists…" />
        </SelectTrigger>
      </Select>
      <Select items={shops}>
        <SelectTrigger className="w-64" aria-label="Shop with a note">
          <SelectValue placeholder="With descriptions" />
        </SelectTrigger>
        <SelectContent
          aside={
            <p className="w-48 p-3 text-xs text-muted-foreground">Orders stay in the shop where they were taken in.</p>
          }
        >
          <SelectItem value="harbour" description="Open until 18:00">
            Harbour Street
          </SelectItem>
          <SelectItem value="mill" description="Opens in October">
            Mill Lane
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
```

### With groups

A line separates the one choice that is not like the others.

```tsx
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "ordinalui/select"

const places = [
  { value: "Harbour Street", items: ["Stand 1", "Stand 2", "Wheel bench"] },
  { value: "Mill Lane", items: ["Stand A", "Stand B", "Battery bench"] },
]

export function SelectGroupsExample() {
  return (
    <Select defaultValue="Stand 2">
      <SelectTrigger className="w-56" aria-label="Place">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {places.map((group) => (
          <SelectGroup key={group.value}>
            <SelectLabel>{group.value}</SelectLabel>
            {group.items.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
        <SelectSeparator />
        <SelectItem value="none">No place yet</SelectItem>
      </SelectContent>
    </Select>
  )
}
```

### With pictures

A small preview in the row, or a larger one with a line of text next to it.

```tsx
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "ordinalui/select"
import { Hills } from "ordinalui/samples/hills"

export function SelectPicturesExample() {
  const views = { list: "List", board: "Board" }
  const moods = { day: "Day", dusk: "Dusk", night: "Night" } as const
  return (
    <div className="flex flex-wrap gap-4">
      <Select items={moods} defaultValue="day">
        <SelectTrigger className="w-48" aria-label="Picture">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {(Object.keys(moods) as (keyof typeof moods)[]).map((mood) => (
            <SelectItem key={mood} value={mood} mediaSize="wide" media={<Hills mood={mood} />}>
              {moods[mood]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select items={views} defaultValue="list">
        <SelectTrigger className="w-48" aria-label="View">
          <SelectValue />
        </SelectTrigger>
        <SelectContent width="content">
          <SelectItem
            value="list"
            mediaSize="thumbnail"
            media={
              <span className="flex size-full flex-col gap-1 bg-muted p-1.5 *:flex-1 *:rounded-[2px] *:bg-background">
                <span /> <span /> <span />
              </span>
            }
            description="One line per order"
          >
            List
          </SelectItem>
          <SelectItem
            value="board"
            mediaSize="thumbnail"
            media={
              <span className="flex size-full gap-1 bg-muted p-1.5 *:flex-1 *:rounded-[2px] *:bg-background">
                <span /> <span /> <span />
              </span>
            }
            description="One column per stage"
          >
            Board
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
```
