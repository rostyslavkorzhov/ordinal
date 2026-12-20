# Tree

Things inside things, with the keys of a file browser.

```tsx
import { Tree } from "ordinalui/tree"
```

## Do

- Use it for folders and other things that lie inside each other.

## Avoid

- More than four levels.

## Keyboard

| Keys | What they do |
| --- | --- |
| `↑` `↓` | Moves between the rows. |
| `→` | Opens the row, or goes to the first one inside. |
| `←` | Closes the row, or goes to the one around it. |
| `Home` `End` | First and last row. |
| `A` to `Z` | Jumps to the row that starts with the letter. |
| `Enter` `Space` | Picks the row. |

## Accessibility

- Set `label`.

## Parts

- `Tree`: Nested things in 28px rows: layers, folders, accounts. Arrow keys open, close and move. Takes everything `<ul>` takes.

### Tree

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `nodes` (required) | `TreeNode[]` |  | The rows, each with an `id`, a `label` and perhaps `children`. |
| `label` (required) | `string` |  | The name of the tree for screen readers. |
| `selected` | `string \| null` |  |  |
| `onSelectedChange` | `(id: string) => void` |  |  |
| `expanded` | `readonly string[]` |  | The rows that are open, by `id`. Leave out to let the tree remember it. |
| `defaultExpanded` | `readonly string[]` | `[]` |  |
| `onExpandedChange` | `(expanded: string[]) => void` |  |  |

## Types

### TreeNode

| Field | Type |  |
| --- | --- | --- |
| `id` (required) | `string` |  |
| `label` (required) | `string` |  |
| `icon` | `React.ReactNode` |  |
| `children` | `TreeNode[]` |  |

## Samples

### Things inside things

Right opens, left closes, letters jump.

```tsx
"use client"

import * as React from "react"
import { Folder01Icon, Home03Icon, TextIcon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { Tree, type TreeNode } from "ordinalui/tree"

const layers: TreeNode[] = [
  {
    id: "shop",
    label: "Workshop",
    icon: <Icon icon={Home03Icon} />,
    children: [
      {
        id: "manuals",
        label: "Manuals",
        icon: <Icon icon={Folder01Icon} />,
        children: [
          { id: "brakes", label: "Hydraulic brakes", icon: <Icon icon={TextIcon} /> },
          { id: "gears", label: "Indexing gears", icon: <Icon icon={TextIcon} /> },
        ],
      },
      { id: "prices", label: "Price list 2026", icon: <Icon icon={TextIcon} /> },
    ],
  },
]

export function TreeFilesExample() {
  const [selected, setSelected] = React.useState("gears")
  return (
    <Tree
      className="w-64"
      label="Files"
      nodes={layers}
      defaultExpanded={["shop", "manuals"]}
      selected={selected}
      onSelectedChange={setSelected}
    />
  )
}
```
