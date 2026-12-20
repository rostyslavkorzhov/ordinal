# Tooltip

The name of a control that has no words.

```tsx
import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TruncationTooltip,
  TruncatedText,
} from "ordinalui/tooltip"
```

## Do

- Name a control that has no words, and add its shortcut.
- Put text that may run out of space in a `TruncatedText`. Use `TruncationTooltip` when a whole button should react.

## Avoid

- Anything people need. Touch screens show no tooltips.
- Repeating a word that can be read already.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Esc` | Closes it. |

## Accessibility

- It opens with the focus as well. The control still needs an `aria-label`.

## Parts

- `TooltipProvider`: Put one near the root. After the first tooltip opens, its neighbours open without a delay. Takes everything `Base UI Tooltip.Provider` takes.
- `Tooltip`: A few words next to a control while the pointer or the focus is on it. Takes everything `Base UI Tooltip.Root` takes.
- `TooltipTrigger`: Takes everything `Base UI Tooltip.Trigger` takes.
- `TooltipContent`: Names a control or shows its shortcut. Never the only place for information people need. Takes everything `Base UI Tooltip.Popup` takes.
- `TruncationTooltip`: A tooltip for text that can run out of space. It opens only while the text in `targetRef` is cut off or hidden, so nothing is said twice. Takes everything `Base UI Tooltip.Root` takes.
- `TruncatedText`: One line of text. Where it does not fit, the pointer brings up all of it. Takes everything `<span>` takes.

### TooltipProvider

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `delay` | `number` | `300` | How long to wait before opening the tooltip on hover. Specified in milliseconds. |

### TooltipContent

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `align` | `Align` |  | Which edge of the trigger it lines up with. |
| `alignOffset` | `number \| OffsetFunction` |  | Moves it along that edge, in pixels. |
| `side` | `Side` | `"top"` | The side it opens on. It changes sides when there is no room. |
| `sideOffset` | `number \| OffsetFunction` | `arrow ? 8 : 6` | The distance to the trigger, in pixels. |
| `arrow` | `boolean` | `false` | Points at the trigger. |

### TruncationTooltip

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `targetRef` (required) | `React.RefObject<HTMLElement \| null>` |  | The element with the text. It can be smaller than the trigger. |
| `axis` | `"horizontal" \| "vertical" \| "both"` | `"horizontal"` | `vertical` and `both` are for text on several lines. |

### TruncatedText

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `delay` | `number` |  | Milliseconds until it opens. Make it short where people run down a list. |

## Samples

### Names a control that has only an icon

Never hide anything people need in one.

```tsx
import { Copy01Icon, UserAdd01Icon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"
import { Kbd } from "ordinalui/kbd"
import { Tooltip, TooltipContent, TooltipTrigger } from "ordinalui/tooltip"

export function TooltipBasicExample() {
  return (
    <div className="flex gap-2">
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Invite" />}>
          <Icon icon={UserAdd01Icon} />
        </TooltipTrigger>
        <TooltipContent>Invite</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Duplicate" />}>
          <Icon icon={Copy01Icon} />
        </TooltipTrigger>
        <TooltipContent arrow>
          Duplicate <Kbd>⌘D</Kbd>
        </TooltipContent>
      </Tooltip>
    </div>
  )
}
```

### Text without room

It opens only where something is cut off, so nothing is said twice.

```tsx
import { TruncatedText } from "ordinalui/tooltip"
import { money, orders } from "ordinalui/samples/data"

export function TooltipShortenedExample() {
  return (
    <ul className="grid w-full max-w-64 grid-cols-1 gap-2 text-sm">
      {orders.slice(0, 4).map((order) => (
        <li key={order.id} className="flex items-baseline gap-3">
          <TruncatedText className="flex-1">{order.title}</TruncatedText>
          <span className="shrink-0 text-muted-foreground tabular-nums">{money(order.total)}</span>
        </li>
      ))}
    </ul>
  )
}
```

### Text on two lines

Name the element that cuts, then anything can be the trigger.

```tsx
"use client"

import * as React from "react"
import { Note01Icon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"
import { TooltipContent, TooltipTrigger, TruncationTooltip } from "ordinalui/tooltip"

export function TooltipLinesExample() {
  const text = React.useRef<HTMLSpanElement>(null)
  return (
    <TruncationTooltip targetRef={text} axis="vertical">
      <TooltipTrigger render={<Button variant="outline" className="h-auto max-w-60 justify-start py-2 text-start" />}>
        <Icon icon={Note01Icon} className="mt-0.5 self-start" />
        <span ref={text} className="line-clamp-2 whitespace-normal">
          The customer rides to work every day and needs the bike back by Friday evening, with lights that work.
        </span>
      </TooltipTrigger>
      <TooltipContent className="max-w-64">
        The customer rides to work every day and needs the bike back by Friday evening, with lights that work.
      </TooltipContent>
    </TruncationTooltip>
  )
}
```

### On every side

An arrow helps when several small controls stand close together.

```tsx
import { Button } from "ordinalui/button"
import { Kbd } from "ordinalui/kbd"
import { Tooltip, TooltipContent, TooltipTrigger } from "ordinalui/tooltip"

export function TooltipSidesExample() {
  return (
    <div className="flex flex-wrap gap-2">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger render={<Button variant="outline" size="sm" />}>{side}</TooltipTrigger>
          <TooltipContent side={side} arrow>
            Share <Kbd>S</Kbd>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}
```
