# Block

One part of a form or document that people build themselves, with its handle and settings.

```tsx
import { Block, BlockHandle, BlockTitle, BlockInsert } from "ordinalui/block"
```

## Do

- Put the handle and the tools in the margin, so that the text never moves.

## Accessibility

- The buttons appear with the pointer and with the focus.

## Parts

- `Block`: One part of something people build from parts: a question of a form, a paragraph of a document, a line of an invoice. Takes everything `<div>` takes.
- `BlockHandle`: The buttons left of a block: its settings, a grip to move it. They wait in the margin until the block has the pointer or the focus, so leave at least 32px of room there. On touch screens they are always visible. Takes everything `<div>` takes.
- `BlockTitle`: The question of a form block. `handle` is a `BlockHandle` that lines up with the first line. Takes everything `<div>` takes.
- `BlockInsert`: Adds a block here. A thin line that thickens into a button when the pointer comes near. Takes everything `<button>` takes.

### Block

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `selected` | `boolean` | `false` | Draws the outline that says: this is the block the tools act on. |

### BlockHandle

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `align` | `"start" \| "center"` | `"start"` | `center` for blocks of one line. |

### BlockTitle

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `required` | `boolean` | `false` | Adds the red asterisk. |
| `requiredLabel` | `string` | `"required"` | What screen readers hear instead of the asterisk. |
| `handle` | `React.ReactNode` |  |  |

### BlockInsert

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `label` | `string` | `"Add a block here"` | The name of the button, such as "Add a question here". |

## Samples

### Blocks of a document

Point at one to see its handle, its frame and the line that adds another.

```tsx
"use client"

import * as React from "react"
import { DragDropVerticalIcon } from "@hugeicons/core-free-icons"
import { Block, BlockHandle, BlockInsert, BlockTitle } from "ordinalui/block"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"
import { Input } from "ordinalui/input"
import { RadioGroup, RadioGroupItem } from "ordinalui/radio-group"
import { people } from "ordinalui/samples/data"

const [] = people

export function BlockFormExample() {
  const [selected, setSelected] = React.useState("bike")
  const [blocks, setBlocks] = React.useState(["bike", "problem", "date"])
  const questions: Record<string, { title: string; required?: boolean; field: React.ReactNode }> = {
    bike: {
      title: "Which bike is it?",
      required: true,
      field: <Input variant="subtle" aria-label="Which bike is it?" placeholder="Make, colour or frame number" />,
    },
    problem: {
      title: "What is wrong with it?",
      field: (
        <RadioGroup aria-label="What is wrong with it?">
          {["It makes a noise", "The brakes are weak", "Something else"].map((answer) => (
            <label key={answer} className="flex items-center gap-2 text-sm">
              <RadioGroupItem value={answer} /> {answer}
            </label>
          ))}
        </RadioGroup>
      ),
    },
    date: {
      title: "When do you need it back?",
      field: <Input variant="subtle" aria-label="When do you need it back?" type="date" />,
    },
    note: {
      title: "Anything else?",
      field: <Input variant="subtle" aria-label="Anything else?" placeholder="Your answer" />,
    },
  }
  return (
    <div className="flex w-full max-w-lg flex-col gap-1 ps-10">
      {blocks.map((id) => (
        <React.Fragment key={id}>
          <Block selected={selected === id} onClick={() => setSelected(id)}>
            <BlockHandle>
              <Button variant="muted" size="icon-xs" aria-label="Move this block">
                <Icon icon={DragDropVerticalIcon} />
              </Button>
            </BlockHandle>
            <div className="flex flex-col gap-2 py-1">
              <BlockTitle required={questions[id].required}>{questions[id].title}</BlockTitle>
              {questions[id].field}
            </div>
          </Block>
          {!blocks.includes("note") && (
            <BlockInsert onClick={() => setBlocks(blocks.flatMap((one) => (one === id ? [one, "note"] : [one])))} />
          )}
        </React.Fragment>
      ))}
      <Button className="mt-6 self-start">Send</Button>
    </div>
  )
}
```

### Tools for a block

They float at its corner and only show while it has the focus.

```tsx
import { Delete02Icon, PlusSignIcon } from "@hugeicons/core-free-icons"
import { Block, BlockHandle } from "ordinalui/block"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"
import { people } from "ordinalui/samples/data"

const [] = people

export function BlockToolsExample() {
  return (
    <Block selected className="ms-10 max-w-md">
      <BlockHandle align="center">
        <Button variant="muted" size="icon-xs" aria-label="Add a block">
          <Icon icon={PlusSignIcon} />
        </Button>
        <Button variant="muted" size="icon-xs" aria-label="Delete this block">
          <Icon icon={Delete02Icon} />
        </Button>
      </BlockHandle>
      <p className="py-1 text-sm">
        A paragraph that is selected. The buttons sit in the margin, so the text never moves.
      </p>
    </Block>
  )
}
```
