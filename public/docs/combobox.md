# Combobox

A list you can search, for one value or several.

```tsx
import {
  Combobox,
  ComboboxValue,
  ComboboxTrigger,
  ComboboxClear,
  ComboboxInput,
  ComboboxContent,
  ComboboxSearch,
  ComboboxActions,
  ComboboxList,
  ComboboxItem,
  ComboboxItemValue,
  ComboboxItemText,
  ComboboxStatus,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxFooter,
  ComboboxFooterItem,
  ComboboxSeparator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
} from "ordinalui/combobox"
```

## Do

- Use it from about ten options on, or when people know the name.
- Set `variant="pill"` for a value in a row, on a card or in a record.
- Give a list that opens from a small button `width="content"`, so that its rows are not cut.
- Offer "All" and "None" from about five boxes on, in a `ComboboxActions` above the list.

## Avoid

- Two to five options. Show them in a `segment` or a `radio-group`.
- Actions. That is a `dropdown-menu` or the `command` menu.

## Keyboard

| Keys | What they do |
| --- | --- |
| `A` to `Z` | Narrows the list. |
| `↑` `↓` | Moves between the options. |
| `Enter` | Picks the option. |
| `Backspace` | Takes back the last chip. |
| `Tab` | Goes to the small button of the highlighted option, if it has one. |
| `Esc` | Closes the list. Once it is closed, empties the field. |

## Accessibility

- A list may hold nothing but options. With an `action` in a row it becomes a grid by itself, so that screen readers find the button.

## Parts

- `Combobox`: A list with a search. Type into the field itself, or open the list from a button and search inside it. Takes everything `Base UI Combobox.Root` takes.
- `ComboboxValue`: The name of what is chosen, or what the function between the tags makes of it. Takes everything `Base UI Combobox.Value` takes.
- `ComboboxTrigger`: A button that opens a searchable list. Same looks and sizes as the select trigger. Takes everything `Base UI Combobox.Trigger` takes.
- `ComboboxClear`: The cross that empties it. Takes everything `Base UI Combobox.Clear` takes.
- `ComboboxInput`: The field people type into, with the list under it. Takes everything `Base UI Combobox.Input` takes.
- `ComboboxContent`: 28px wider than the field it belongs to, so that the tick does not take room from the words. Takes everything `Base UI Combobox.Popup` takes.
- `ComboboxSearch`: The search row for lists opened from a button. Takes everything `Base UI Combobox.Input` takes.
- `ComboboxActions`: A strip above the list, for what concerns all of it: how many are picked, "All" and "None". Takes everything `<div>` takes.
- `ComboboxList`: The rows. An edge fades while there is more behind it. Takes everything `Base UI Combobox.List` takes.
- `ComboboxItem`: `indicator="checkbox"` puts a box in front, for lists with several answers. `action` is a small button at the end of the row, such as "Edit". It shows while the pointer is on the row. Takes everything `Base UI Combobox.Item` takes.
- `ComboboxItemValue`: The value at the end of a row: how many, how much, until when. Takes everything `<span>` takes.
- `ComboboxItemText`: A second, quieter line. Put both lines in a `ComboboxItemText`. Takes everything `<span>` takes.
- `ComboboxStatus`: Rows that stand in while results are on their way, or the reason why there are none. Takes everything `MenuStatus` takes.
- `ComboboxGroup`: Rows under a heading. Give it the `items` of the group. Takes everything `Base UI Combobox.Group` takes.
- `ComboboxLabel`: Takes everything `Base UI Combobox.GroupLabel` takes.
- `ComboboxCollection`: The rows of a group, made by the function between the tags. Takes everything `Base UI Combobox.Collection` takes.
- `ComboboxEmpty`: Shown while nothing in the list fits the search. Takes everything `Base UI Combobox.Empty` takes.
- `ComboboxFooter`: A strip pinned under the list: a button, a hint, or `ComboboxFooterItem`s that look like the rows above. Takes everything `<div>` takes.
- `ComboboxFooterItem`: An action that stays in sight while the list scrolls, such as "Create order". Takes everything `<button>` takes.
- `ComboboxSeparator`: Takes everything `Base UI Combobox.Separator` takes.
- `ComboboxChips`: The field that holds several picked values as chips. 28, 32 or 40px high; the chips follow.
- `ComboboxChip`: One of the picked values. The arrow keys reach it from the search, Backspace takes it away. Takes everything `Base UI Combobox.Chip` takes.
- `ComboboxChipsInput`: The search between the chips. It takes what is left of the last line. Takes everything `Base UI Combobox.Input` takes.

### ComboboxTrigger

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"outline" \| "base" \| "subtle" \| "ghost" \| "glass" \| "inline" \| "pill"` | `"outline"` | `pill`: A value in a table, a list or a record. No arrows: the round shape says that it can be changed. |
| `size` | `"xs" \| "sm" \| "default" \| "lg"` | `variant === "pill" ? "xs" : "default"` |  |
| `color` | `Hue` |  | The colour of the value, for a pill. |
| `compact` | `boolean` | `false` | A pill that shows only the ring or the face. The words stay for screen readers. |

### ComboboxInput

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"xs" \| "sm" \| "default" \| "lg"` | `"default"` | 24, 28, 32 and 36px high. |
| `showTrigger` | `boolean` | `true` | The arrow that opens the list. |
| `showClear` | `boolean` | `false` | The cross that empties the field. It takes the place of the arrow. |
| `openLabel` | `string` | `"Open list"` | The name of the arrow. |
| `clearLabel` | `string` | `"Clear"` | The name of the cross. |

### ComboboxContent

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `align` | `Align` | `"start"` | Which edge of the trigger it lines up with. |
| `alignOffset` | `number \| OffsetFunction` |  | Moves it along that edge, in pixels. |
| `side` | `Side` |  | The side it opens on. It changes sides when there is no room. |
| `sideOffset` | `number \| OffsetFunction` | `6` | The distance to the trigger, in pixels. |
| `width` | `"anchor" \| "content"` | `"anchor"` | `content` is as wide as the longest row, for a list that opens from a small button. |

### ComboboxSearch

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `placeholder` | `string` | `"Search…"` |  |

### ComboboxItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `indicator` | `"check" \| "checkbox" \| "none"` | `"check"` |  |
| `action` | `React.ReactNode` |  | A small button for the item itself, such as "Rename". With the keyboard it is one Tab away from the search. |

### ComboboxItemText

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `description` | `React.ReactNode` |  |  |

### ComboboxEmpty

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | `"No results"` |  |
| `description` | `React.ReactNode` |  |  |

### ComboboxChips

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` |  |

### ComboboxChip

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `color` | `Hue` |  | One of the 18 hues. |
| `showRemove` | `boolean` | `true` | The cross that takes the choice back. |
| `removeLabel` | `string` | `"Remove"` | The name of the cross. |

## Samples

### Search in a list

Type in the field itself, or open a button and search inside.

```tsx
"use client"

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSearch,
  ComboboxTrigger,
  ComboboxValue,
} from "ordinalui/combobox"
import { people } from "ordinalui/samples/data"

const names = people.map((person) => person.name)

export function ComboboxSingleExample() {
  return (
    <div className="flex flex-wrap gap-3">
      <Combobox items={names}>
        <ComboboxInput className="w-56" placeholder="Choose a person" aria-label="Person" showClear />
        <ComboboxContent>
          <ComboboxEmpty title="Nobody by that name" />
          <ComboboxList>
            {(name: string) => (
              <ComboboxItem key={name} value={name}>
                {name}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <Combobox items={names} defaultValue={names[1]}>
        <ComboboxTrigger className="w-56" aria-label="Mechanic">
          <ComboboxValue />
        </ComboboxTrigger>
        <ComboboxContent>
          <ComboboxSearch placeholder="Search people…" />
          <ComboboxEmpty title="Nobody by that name" />
          <ComboboxList>
            {(name: string) => (
              <ComboboxItem key={name} value={name}>
                {name}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}
```

### Several

Choices become chips; Backspace removes the last one.

```tsx
"use client"

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "ordinalui/combobox"
import { people } from "ordinalui/samples/data"

const names = people.map((person) => person.name)

export function ComboboxMultipleExample() {
  const anchor = useComboboxAnchor()
  return (
    <Combobox multiple items={names} defaultValue={[names[0], names[3]]}>
      <ComboboxChips ref={anchor} className="max-w-sm">
        <ComboboxValue>
          {(value: string[]) => (
            <>
              {value.map((name) => (
                <ComboboxChip key={name}>{name}</ComboboxChip>
              ))}
              <ComboboxChipsInput placeholder={value.length ? "" : "Add people"} aria-label="People" />
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty title="Nobody by that name" />
        <ComboboxList>
          {(name: string) => (
            <ComboboxItem key={name} value={name}>
              {name}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
```

### With more to say

Each person has a second line. The list loads when it opens, so its outline comes first.

```tsx
"use client"

import * as React from "react"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemText,
  ComboboxList,
  ComboboxStatus,
} from "ordinalui/combobox"
import { people } from "ordinalui/samples/data"

export function ComboboxDetailsExample() {
  const [loading, setLoading] = React.useState(false)
  return (
    <Combobox
      items={people.map((person) => person.name)}
      onOpenChange={(open) => {
        if (!open) return
        setLoading(true)
        setTimeout(() => setLoading(false), 700)
      }}
    >
      <ComboboxInput className="w-full max-w-72" placeholder="Who takes it over?" aria-label="Who takes it over?" />
      <ComboboxContent>
        {loading ? (
          <ComboboxStatus state="loading" rows={people.length} />
        ) : (
          <>
            <ComboboxEmpty title="Nobody has that name" description="Invite them in the settings first." />
            <ComboboxList>
              {(name: string) => (
                <ComboboxItem key={name} value={name}>
                  <ComboboxItemText description={people.find((person) => person.name === name)?.role}>
                    {name}
                  </ComboboxItemText>
                </ComboboxItem>
              )}
            </ComboboxList>
          </>
        )}
      </ComboboxContent>
    </Combobox>
  )
}
```

### Groups and a footer

Labels stay above their matches while people type; the footer never scrolls away.

```tsx
"use client"

import * as React from "react"
import { Add01Icon } from "@hugeicons/core-free-icons"
import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxFooter,
  ComboboxFooterItem,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
} from "ordinalui/combobox"
import { Icon } from "ordinalui/icon"

const places = [
  { value: "Harbour Street", items: ["Stand 1", "Stand 2", "Wheel bench"] },
  { value: "Mill Lane", items: ["Stand A", "Stand B", "Battery bench"] },
]

export function ComboboxGroupsExample() {
  return (
    <Combobox items={places}>
      <ComboboxInput className="w-64" placeholder="Choose a place" aria-label="Place" showClear />
      <ComboboxContent>
        <ComboboxEmpty title="No place by that name" />
        <ComboboxList>
          {(group: (typeof places)[number], index: number) => (
            <React.Fragment key={group.value}>
              {index > 0 && <ComboboxSeparator />}
              <ComboboxGroup items={group.items}>
                <ComboboxLabel>{group.value}</ComboboxLabel>
                <ComboboxCollection>
                  {(place: string) => (
                    <ComboboxItem key={place} value={place}>
                      {place}
                    </ComboboxItem>
                  )}
                </ComboboxCollection>
              </ComboboxGroup>
            </React.Fragment>
          )}
        </ComboboxList>
        <ComboboxFooter>
          <ComboboxFooterItem>
            <Icon icon={Add01Icon} /> Add a place
          </ComboboxFooterItem>
        </ComboboxFooter>
      </ComboboxContent>
    </Combobox>
  )
}
```

### Several answers from a button

Boxes in front, a button to change each label, and one to add another.

```tsx
"use client"

import * as React from "react"
import { Add01Icon, PencilEdit02Icon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxFooter,
  ComboboxFooterItem,
  ComboboxItem,
  ComboboxList,
  ComboboxSearch,
  ComboboxTrigger,
} from "ordinalui/combobox"
import { Icon } from "ordinalui/icon"

const jobLabels = { urgent: "Urgent", warranty: "Warranty", fleet: "Fleet", school: "School", trade: "Trade-in" }

export function ComboboxLabelsExample() {
  const [picked, setPicked] = React.useState(["warranty", "fleet"])
  const names = jobLabels as Record<string, string>
  return (
    <Combobox
      multiple
      items={Object.keys(names)}
      itemToStringLabel={(label) => names[label]}
      value={picked}
      onValueChange={setPicked}
    >
      <ComboboxTrigger className="w-56" aria-label="Labels">
        {picked.length ? picked.map((label) => names[label]).join(", ") : "No label"}
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxSearch placeholder="Find a label" aria-label="Find a label" />
        <ComboboxEmpty title="No such label" />
        <ComboboxList>
          {(label: string) => (
            <ComboboxItem
              key={label}
              value={label}
              indicator="checkbox"
              action={
                <Button variant="ghost" size="icon-xs" aria-label={`Change ${names[label]}`}>
                  <Icon icon={PencilEdit02Icon} />
                </Button>
              }
            >
              {names[label]}
            </ComboboxItem>
          )}
        </ComboboxList>
        <ComboboxFooter>
          <ComboboxFooterItem>
            <Icon icon={Add01Icon} /> Add a label
          </ComboboxFooterItem>
        </ComboboxFooter>
      </ComboboxContent>
    </Combobox>
  )
}
```

### What a row can hold

A face or a colour in front, a value at the end. From a small button the list is as wide as its rows.

```tsx
"use client"

import * as React from "react"
import { Avatar, AvatarFallback } from "ordinalui/avatar"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxItemValue,
  ComboboxList,
  ComboboxSearch,
  ComboboxTrigger,
} from "ordinalui/combobox"
import { orders, people, stages, type Order, type Person, type Stage } from "ordinalui/samples/data"
import { Face, StageMark } from "ordinalui/samples/order-pills"

export function ComboboxRowsExample() {
  const [person, setPerson] = React.useState<Person | null>(people[1])
  const [stage, setStage] = React.useState<Stage | null>("progress")
  const open = (count: (order: Order) => boolean) => orders.filter(count).length
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Combobox items={people} itemToStringLabel={(one: Person) => one.name} value={person} onValueChange={setPerson}>
        <ComboboxTrigger variant="pill" aria-label="Mechanic">
          {person && <Face person={person} />}
          {person ? person.name : "Nobody"}
        </ComboboxTrigger>
        <ComboboxContent width="content">
          <ComboboxSearch placeholder="Find a person" aria-label="Find a person" />
          <ComboboxEmpty title="Nobody by that name" />
          <ComboboxList>
            {(one: Person) => (
              <ComboboxItem key={one.id} value={one}>
                <Avatar size="sm" color={one.color} aria-hidden>
                  <AvatarFallback>{one.initials}</AvatarFallback>
                </Avatar>
                <span className="truncate">{one.name}</span>
                <ComboboxItemValue>{open((order) => order.person.id === one.id)}</ComboboxItemValue>
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <Combobox
        items={Object.keys(stages) as Stage[]}
        itemToStringLabel={(one) => stages[one].label}
        value={stage}
        onValueChange={setStage}
      >
        <ComboboxTrigger variant="pill" color={stage ? stages[stage].color : undefined} aria-label="Stage">
          {stage && <StageMark stage={stage} />}
          {stage ? stages[stage].label : "Any stage"}
        </ComboboxTrigger>
        <ComboboxContent width="content">
          <ComboboxSearch placeholder="Find a stage" aria-label="Find a stage" />
          <ComboboxEmpty title="No such stage" />
          <ComboboxList>
            {(one: Stage) => (
              <ComboboxItem key={one} value={one}>
                <StageMark stage={one} />
                {stages[one].label}
                <ComboboxItemValue>{open((order) => order.stage === one)}</ComboboxItemValue>
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}
```

### All or none

The strip above the list says how many are picked, and takes everything or nothing.

```tsx
"use client"

import * as React from "react"
import { Button } from "ordinalui/button"
import {
  Combobox,
  ComboboxActions,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxSearch,
  ComboboxTrigger,
} from "ordinalui/combobox"

const jobLabels = { urgent: "Urgent", warranty: "Warranty", fleet: "Fleet", school: "School", trade: "Trade-in" }

export function ComboboxAllExample() {
  const names = jobLabels as Record<string, string>
  const all = Object.keys(names)
  const [picked, setPicked] = React.useState(["urgent"])
  return (
    <Combobox multiple items={all} itemToStringLabel={(one) => names[one]} value={picked} onValueChange={setPicked}>
      <ComboboxTrigger className="w-56" aria-label="Labels to show">
        {picked.length === all.length ? "All labels" : picked.map((one) => names[one]).join(", ") || "No label"}
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxSearch placeholder="Find a label" aria-label="Find a label" />
        <ComboboxActions>
          <span role="status" className="ps-2 text-xs text-muted-foreground tabular-nums">
            {picked.length} of {all.length}
          </span>
          <span className="flex gap-0.5">
            <Button variant="ghost" size="xs" disabled={picked.length === all.length} onClick={() => setPicked(all)}>
              All
            </Button>
            <Button variant="ghost" size="xs" disabled={picked.length === 0} onClick={() => setPicked([])}>
              None
            </Button>
          </span>
        </ComboboxActions>
        <ComboboxEmpty title="No such label" />
        <ComboboxList>
          {(one: string) => (
            <ComboboxItem key={one} value={one} indicator="checkbox">
              {names[one]}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
```

### Three heights, for a table, a form and a page of its own

In the list each label looks the way it does in the field.

```tsx
"use client"

import { Chip } from "ordinalui/chip"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "ordinalui/combobox"
import type { Hue } from "ordinalui/lib/tokens"

const jobLabels = { urgent: "Urgent", warranty: "Warranty", fleet: "Fleet", school: "School", trade: "Trade-in" }

const jobColors: Record<string, Hue> = {
  urgent: "red",
  warranty: "blue",
  fleet: "violet",
  school: "amber",
  trade: "emerald",
}

function LabelsField({ size, name }: { size: "sm" | "default" | "lg"; name: string }) {
  const anchor = useComboboxAnchor()
  const names = jobLabels as Record<string, string>
  return (
    <Combobox
      multiple
      items={Object.keys(names)}
      itemToStringLabel={(one) => names[one]}
      defaultValue={["urgent", "fleet"]}
    >
      <ComboboxChips ref={anchor} size={size}>
        <ComboboxValue>
          {(value: string[]) => (
            <>
              {value.map((one) => (
                <ComboboxChip key={one} color={jobColors[one]} removeLabel={`Remove ${names[one]}`}>
                  {names[one]}
                </ComboboxChip>
              ))}
              <ComboboxChipsInput aria-label={`Labels, ${name.toLowerCase()}`} />
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty title="No such label" />
        <ComboboxList>
          {(one: string) => (
            <ComboboxItem key={one} value={one}>
              <Chip color={jobColors[one]}>{names[one]}</Chip>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

export function ComboboxSizesExample() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      {(["sm", "default", "lg"] as const).map((size) => (
        <LabelsField key={size} size={size} name={{ sm: "Small", default: "Default", lg: "Large" }[size]} />
      ))}
    </div>
  )
}
```

### Heights of the field

24, 28, 32 and 36px, like the buttons and fields next to it. The arrow and the cross follow.

```tsx
"use client"

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "ordinalui/combobox"

const places = [
  { value: "Harbour Street", items: ["Stand 1", "Stand 2", "Wheel bench"] },
  { value: "Mill Lane", items: ["Stand A", "Stand B", "Battery bench"] },
]

const stands = places.flatMap((place) => place.items)

export function ComboboxHeightsExample() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      {(["xs", "sm", "default", "lg"] as const).map((size) => (
        <Combobox key={size} items={stands}>
          <ComboboxInput size={size} placeholder="Choose a stand" aria-label={`Stand, ${size}`} showClear />
          <ComboboxContent>
            <ComboboxEmpty title="No stand by that name" />
            <ComboboxList>
              {(stand: string) => (
                <ComboboxItem key={stand} value={stand}>
                  {stand}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      ))}
    </div>
  )
}
```
