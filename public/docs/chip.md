# Chip

A pill: a value you can open, change or remove.

```tsx
import {
  Chip,
  ChipLabel,
  ChipTile,
  ChipRemove,
  ChipOpenLink,
  ChipStack,
  ChipOverflowCount,
  ChipCount,
  ChipDigest,
} from "ordinalui/chip"
```

## Do

- Use it for every value people can open, change or remove: a customer, a stage, a date, a file.
- Put a face, a `stage-ring` or an icon in front, so that people find the value before they read it.
- To change the value, take a `select` or a `combobox` with `variant="pill"`. It looks the same and opens the list.
- Use `compact` where a card or a cell gets narrow. People still get the words in a tooltip.

## Avoid

- A word nobody can change. That is a `badge`, or plain text in a table.
- `compact` for things people cannot tell apart by their picture.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Enter` `Space` | Runs it. |

## Accessibility

- `ChipRemove` needs an `aria-label` that names the value: "Remove Jonas Lind".

## Parts

- `Chip`: A pill: a value that can be changed, such as a status, a person, a date or a filter. With `render={<button />}` it opens what the value could be instead. What nobody can change is plain text, and what only states something is a Badge. Takes everything `<span>` takes.
- `ChipLabel`: The text. It gives way, but never below two characters, and the pointer brings up all of it then. With `render={<a href="…" />}` only the words are the link, which leaves room for a button in the same chip. Takes everything `<span>` takes.
- `ChipTile`: A small filled square at the start for an object's icon or initial. Screen readers skip it. Takes everything `<span>` takes.
- `ChipRemove`: The x at the end. It is faint until you point at it. Takes everything `Base UI Button` takes.
- `ChipOpenLink`: Opens the record behind the chip. Takes everything `<a>` takes.
- `ChipStack`: Chips on one line, for a cell or a field. Where it gets narrow they slide under each other, and the last one stays whole. With `max`, the rest collapses into "+3". Takes everything `<span>` takes.
- `ChipOverflowCount`: Takes everything `<span>` takes.
- `ChipCount`: "4 items" in place of the chips, for a cell that is too narrow to show any. Takes everything `<span>` takes.
- `ChipDigest`: Several values in one chip: up to three overlapping dots and a short text. Wrap it in a tooltip that lists them. Takes everything `Chip` takes.

### Chip

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "outline" \| "secondary" \| "ghost" \| "inline" \| "solid"` | `"default"` | `default`: A soft grey ground. On a row of a table or a list it is white. `outline`: Only a thin line, for a page full of other fills, or for a place that is still empty. `secondary`: One step darker, for a chip on a grey ground. `ghost`: Only the words, until the pointer is on it. `inline`: Sits in running text on the baseline and only shows its fill on hover. |
| `size` | `"sm" \| "default" \| "md" \| "lg"` | `"default"` | 20, 24, 28 and 32px high. |
| `color` | `Hue` |  | One of the 18 hues. |
| `compact` | `boolean` | `false` | For narrow places: only the icon, the dot or the face. The words move into a tooltip. |

### ChipLabel

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `tooltip` | `boolean` | `true` | Turn it off where the whole chip has a tooltip of its own. |

### ChipTile

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `color` | `Hue` |  | One of the 18 hues. |

### ChipStack

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `max` | `number` |  |  |
| `moreLabel` | `string` |  | What screen readers hear after "+3". |

### ChipOverflowCount

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` (required) | `number` |  |  |
| `moreLabel` | `string` | `"more"` | What screen readers hear after "+3". |

### ChipCount

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` (required) | `number` |  |  |

### ChipDigest

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "outline" \| "secondary" \| "ghost" \| "inline" \| "solid"` | `"default"` | `default`: A soft grey ground. On a row of a table or a list it is white. `outline`: Only a thin line, for a page full of other fills, or for a place that is still empty. `secondary`: One step darker, for a chip on a grey ground. `ghost`: Only the words, until the pointer is on it. `inline`: Sits in running text on the baseline and only shows its fill on hover. |
| `size` | `"sm" \| "default" \| "md" \| "lg"` | `"default"` | 20, 24, 28 and 32px high. |
| `color` | `Hue` |  | One of the 18 hues. |
| `compact` | `boolean` |  | For narrow places: only the icon, the dot or the face. The words move into a tooltip. |
| `colors` (required) | `Hue[]` |  | Up to three dots, one for every kind of thing inside. |

## Samples

### Values

A pill is a value you can open, change or remove: a status, a person, a customer, a date, a part. What is only read is a badge or plain text.

```tsx
import { Calendar03Icon, Package01Icon } from "@hugeicons/core-free-icons"
import { Avatar, AvatarFallback } from "ordinalui/avatar"
import { Chip, ChipLabel, ChipOpenLink, ChipRemove, ChipTile } from "ordinalui/chip"
import { Icon } from "ordinalui/icon"
import { StageRing } from "ordinalui/stage-ring"
import { people } from "ordinalui/samples/data"

export function ChipValuesExample() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Chip color="amber" render={<button type="button" />}>
        <StageRing value={1} color="amber" />
        <ChipLabel>In progress</ChipLabel>
      </Chip>
      <Chip render={<button type="button" />}>
        <Avatar data-icon="inline-start" size="xs" color={people[1].color}>
          <AvatarFallback>{people[1].initials}</AvatarFallback>
        </Avatar>
        <ChipLabel>{people[1].name}</ChipLabel>
      </Chip>
      <Chip>
        <ChipTile color="violet">H</ChipTile>
        <ChipLabel>Halden Couriers</ChipLabel>
        <ChipOpenLink href="#Chip" aria-label="Open Halden Couriers" />
      </Chip>
      <Chip render={<button type="button" />}>
        <Icon data-icon="inline-start" icon={Calendar03Icon} />
        <ChipLabel>Tomorrow</ChipLabel>
      </Chip>
      <Chip>
        <Icon data-icon="inline-start" icon={Package01Icon} />
        <ChipLabel>11 speed chain</ChipLabel>
        <ChipRemove aria-label="Remove 11 speed chain" />
      </Chip>
    </div>
  )
}
```

### Looks and sizes

The soft ground is the one to take. A thin line is for a place that is still empty, the darker ground for a grey page, and the blue one for the filter that is on.

```tsx
import { Chip, ChipLabel } from "ordinalui/chip"
import { StageRing } from "ordinalui/stage-ring"

export function ChipLooksExample() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Chip render={<button type="button" />}>Workshop</Chip>
        <Chip variant="outline" render={<button type="button" />}>
          Add a label
        </Chip>
        <Chip variant="secondary" render={<button type="button" />}>
          Harbour Street
        </Chip>
        <Chip variant="ghost" render={<button type="button" />}>
          Nobody
        </Chip>
        <Chip variant="solid" render={<button type="button" />}>
          Mine
        </Chip>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {(["sm", "default", "md", "lg"] as const).map((size) => (
          <Chip key={size} size={size} color="violet" render={<button type="button" />}>
            <StageRing value={2} color="violet" />
            <ChipLabel>Test ride</ChipLabel>
          </Chip>
        ))}
      </div>
    </div>
  )
}
```

### Compact

Where there is little room only the picture stays, and the pointer brings up the words.

```tsx
import { Package01Icon } from "@hugeicons/core-free-icons"
import { Avatar, AvatarFallback } from "ordinalui/avatar"
import { Chip, ChipLabel, ChipTile } from "ordinalui/chip"
import { Icon } from "ordinalui/icon"
import { StageRing } from "ordinalui/stage-ring"
import { orders, stages } from "ordinalui/samples/data"

export function ChipCompactExample() {
  const { person } = orders[0]
  const stage = stages[orders[0].stage]
  return (
    <div className="flex flex-col gap-2">
      {[false, true].map((compact) => (
        <div key={String(compact)} className="flex items-center gap-1.5">
          <Chip color={stage.color} compact={compact}>
            <StageRing value={stage.at} color={stage.color} />
            <ChipLabel>{stage.label}</ChipLabel>
          </Chip>
          <Chip compact={compact}>
            <Avatar data-icon="inline-start" size="xs" color={person.color}>
              <AvatarFallback>{person.initials}</AvatarFallback>
            </Avatar>
            <ChipLabel>{person.name}</ChipLabel>
          </Chip>
          <Chip compact={compact}>
            <ChipTile color="violet">H</ChipTile>
            <ChipLabel>Halden Couriers</ChipLabel>
          </Chip>
          <Chip compact={compact}>
            <Icon data-icon="inline-start" icon={Package01Icon} />
            <ChipLabel>11 speed chain</ChipLabel>
          </Chip>
        </div>
      ))}
    </div>
  )
}
```

### Opens and goes

Only the words are the link, so the chip has room for a button of its own.

```tsx
"use client"

import * as React from "react"
import { Chip, ChipLabel, ChipRemove, ChipTile } from "ordinalui/chip"

export function ChipLinkExample() {
  const [names, setNames] = React.useState(["Halden Couriers", "Riverside School"])
  return (
    <div className="flex flex-wrap items-center gap-2">
      {names.map((name) => (
        <Chip key={name}>
          <ChipTile color="violet">{name[0]}</ChipTile>
          <ChipLabel render={<a href="#Chip" />}>{name}</ChipLabel>
          <ChipRemove aria-label={`Remove ${name}`} onClick={() => setNames(names.filter((other) => other !== name))} />
        </Chip>
      ))}
      <Chip variant="ghost">
        <ChipLabel render={<a href="#Chip" />}>Mara Ellison</ChipLabel>
      </Chip>
    </div>
  )
}
```

### Many

The rest folds into a number, so a cell never grows a second line.

```tsx
import { Chip, ChipStack } from "ordinalui/chip"

export function ChipStackExample() {
  return (
    <ChipStack max={2}>
      <Chip>Brakes</Chip>
      <Chip>Wheels</Chip>
      <Chip>Drivetrain</Chip>
      <Chip>Fork</Chip>
    </ChipStack>
  )
}
```

### Several in one

The colours of all values at a glance, or only how many there are when there is no room at all.

```tsx
import { ChipCount, ChipDigest } from "ordinalui/chip"
import { Tooltip, TooltipContent, TooltipTrigger } from "ordinalui/tooltip"

export function ChipSummaryExample() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Tooltip>
        <TooltipTrigger render={<ChipDigest tabIndex={0} colors={["indigo", "pink", "yellow"]} />}>
          3 labels
        </TooltipTrigger>
        <TooltipContent>Brakes, Lights, Wheels</TooltipContent>
      </Tooltip>
      <ChipCount value={4} />
    </div>
  )
}
```

### Counting by hand

For when the number of hidden chips comes from somewhere else, such as a server.

```tsx
import { Chip, ChipOverflowCount } from "ordinalui/chip"

export function ChipOverflowExample() {
  return (
    <div className="flex items-center gap-1">
      <Chip>City bike</Chip>
      <Chip>Riverside School</Chip>
      <ChipOverflowCount value={12} />
    </div>
  )
}
```
