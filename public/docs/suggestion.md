# Suggestion

Questions people can ask with one click.

```tsx
import { Suggestions, Suggestion } from "ordinalui/suggestion"
```

## Do

- Write whole questions people would ask: "Which parts run out this week?"
- Three or four are enough. Small buttons belong to a prompt, a list to an answer, cards to an empty page.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Enter` `Space` | Runs it. |

## Parts

- `Suggestions`: Things people can ask for. `row` wraps small buttons, `list` stacks lines under an answer, `cards` fills a grid. Takes everything `<ul>` takes.
- `Suggestion`: One suggestion. It takes its shape from `Suggestions`, and is a small button when it stands alone. Takes everything `Button` takes.

### Suggestions

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `layout` | `"row" \| "list" \| "cards"` | `"row"` | Small buttons next to a prompt, lines under an answer, or cards on an empty page. |

### Suggestion

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `icon` | `React.ReactNode` |  | Stands in front of the text, in a card above it. In a list an arrow takes its place when there is none. |
| `description` | `React.ReactNode` |  | A second line. Only cards have room for it. |
| `pressed` | `boolean` |  | Marks the one that was picked. |

## Samples

### Next to a prompt

Small buttons that wrap. Long ones are cut at the width of the row.

```tsx
import { PencilEdit02Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { Suggestion, Suggestions } from "ordinalui/suggestion"
import { people } from "ordinalui/samples/data"

const [] = people

export function SuggestionRowExample() {
  return (
    <Suggestions aria-label="Often asked">
      <Suggestion>What is due today?</Suggestion>
      <Suggestion>Which parts run out this week?</Suggestion>
      <Suggestion icon={<Icon icon={PencilEdit02Icon} />}>Write to Halden Couriers</Suggestion>
    </Suggestions>
  )
}
```

### Under an answer

The arrow says that it goes on from here. An icon of your own takes its place.

```tsx
import { Invoice01Icon } from "@hugeicons/core-free-icons"
import { Response } from "ordinalui/chain-of-thought"
import { Icon } from "ordinalui/icon"
import { Suggestion, Suggestions } from "ordinalui/suggestion"
import { people } from "ordinalui/samples/data"

const [] = people

export function SuggestionListExample() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Response>
        <p>Nine orders need an 11 speed chain, and three are left on the shelf.</p>
      </Response>
      <Suggestions layout="list" aria-label="What comes next">
        <Suggestion>Which of the nine are due first?</Suggestion>
        <Suggestion>Compare with the stock at Harbour Street</Suggestion>
        <Suggestion icon={<Icon icon={Invoice01Icon} />}>Order 12 chains from Nordwheel</Suggestion>
      </Suggestions>
    </div>
  )
}
```

### On an empty page

An icon, what you get, and one line about it.

```tsx
import { Calendar03Icon, PencilEdit02Icon, Search01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { Suggestion, Suggestions } from "ordinalui/suggestion"
import { people } from "ordinalui/samples/data"

const [] = people

export function SuggestionCardsExample() {
  return (
    <Suggestions layout="cards" aria-label="Ways to start" className="w-full max-w-2xl">
      <Suggestion icon={<Icon icon={Search01Icon} />} description="Orders, parts and customers">
        Look something up
      </Suggestion>
      <Suggestion icon={<Icon icon={PencilEdit02Icon} />} description="In the language of the customer">
        Write a message
      </Suggestion>
      <Suggestion icon={<Icon icon={Calendar03Icon} />} description="For both shops">
        Plan next week
      </Suggestion>
    </Suggestions>
  )
}
```

### Picked

One of them can stay pressed, such as the tone of an answer.

```tsx
"use client"

import * as React from "react"
import { Suggestion, Suggestions } from "ordinalui/suggestion"

export function SuggestionPickedExample() {
  const [tone, setTone] = React.useState("Friendly")
  return (
    <Suggestions aria-label="Tone">
      {["Friendly", "Short", "Formal"].map((name) => (
        <Suggestion key={name} pressed={tone === name} onClick={() => setTone(name)}>
          {name}
        </Suggestion>
      ))}
    </Suggestions>
  )
}
```
