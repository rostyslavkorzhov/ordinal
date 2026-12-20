# Workflow

Steps of an automation and the lines between them.

```tsx
import { WorkflowCanvas, WorkflowNode, WorkflowHandle, WorkflowEdge } from "ordinalui/workflow"
```

## Do

- One thing per step, named with a verb.
- Keep the lines straight. Two paths are easier to follow than three.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Enter` `Space` | Runs it. |

## Parts

- `WorkflowCanvas`: The parts of a step diagram. They only draw: for dragging, zooming and connecting, render WorkflowNode inside a node of React Flow and keep the handles and the dotted ground from here. Takes everything `<div>` takes.
- `WorkflowNode`: A 320px step: tinted icon and title on top, one line about what it does below. Takes everything `<div>` takes.
- `WorkflowHandle`: An 8px dot on the node's edge where a line starts or ends.
- `WorkflowEdge`: A straight line to the next step, with an optional label for a branch.

### WorkflowNode

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `icon` | `React.ReactNode` |  |  |
| `color` | `Hue` | `"blue"` | One of the 18 hues. |
| `title` (required) | `React.ReactNode` |  |  |
| `kind` | `React.ReactNode` |  | A muted word at the end of the header, such as the app the step runs in. |
| `description` | `React.ReactNode` |  |  |
| `selected` | `boolean` | `false` | The step whose settings are open. |
| `onClick` | `() => void` |  | Turns the step into a button. |

### WorkflowHandle

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `side` | `"top" \| "bottom"` | `"bottom"` | The edge the line starts or ends at. |

### WorkflowEdge

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` |  | A word on the line: "if it is late". |

## Samples

### Steps that run by themselves

Put the nodes into React Flow when people need to move them.

```tsx
"use client"

import * as React from "react"
import { Mail01Icon, Package01Icon, Search01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { WorkflowCanvas, WorkflowEdge, WorkflowHandle, WorkflowNode } from "ordinalui/workflow"

export function WorkflowNodesExample() {
  const [selected, setSelected] = React.useState("stock")
  return (
    <WorkflowCanvas className="rounded-3xl border">
      <WorkflowNode
        icon={<Icon icon={Mail01Icon} />}
        color="violet"
        title="Order booked"
        description="From the website or the front desk"
      >
        <WorkflowHandle />
      </WorkflowNode>
      <WorkflowEdge />
      <WorkflowNode
        icon={<Icon icon={Search01Icon} />}
        color="emerald"
        title="Check the stock"
        kind="Parts"
        description="Every part on the order"
        selected={selected === "stock"}
        onClick={() => setSelected("stock")}
      >
        <WorkflowHandle side="top" />
        <WorkflowHandle />
      </WorkflowNode>
      <WorkflowEdge label="Something is missing" />
      <WorkflowNode
        icon={<Icon icon={Package01Icon} />}
        color="rose"
        title="Order the parts"
        description="Ask Jonas first above €200"
        selected={selected === "order"}
        onClick={() => setSelected("order")}
      >
        <WorkflowHandle side="top" />
      </WorkflowNode>
    </WorkflowCanvas>
  )
}
```
