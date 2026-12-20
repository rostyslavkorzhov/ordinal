# Button group

Buttons that belong together, joined at the edges.

```tsx
import { ButtonGroup, ButtonGroupText, ButtonGroupSeparator } from "ordinalui/button-group"
```

## Do

- Join actions that work on the same thing, such as "Save" and its menu.

## Avoid

- A choice between options. That is a `segment` or a `toggle-group`.

## Accessibility

- Give the group an `aria-label`.

## Parts

- `ButtonGroup`: Joins buttons, inputs and text into one control. Takes everything `<div>` takes.
- `ButtonGroupText`: A label or unit inside a group. Takes everything `<div>` takes.
- `ButtonGroupSeparator`: A line between two filled buttons, which have no border of their own. Two blue ones that touch draw it by themselves. Takes everything `Separator` takes.

### ButtonGroup

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"default" \| "sm" \| "xs"` | `"default"` | Sets the height of everything inside: 24, 28 or 32px. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` |  |
| `fullWidth` | `boolean` | `false` | Fills the row and shares it evenly. |

### ButtonGroupSeparator

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `orientation` | `Orientation` | `"vertical"` | The orientation of the separator. |

## Samples

### Split button

The main action on the left, its relatives behind the chevron.

```tsx
import {
  ArrowDown01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Copy01Icon,
} from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { ButtonGroup, ButtonGroupText } from "ordinalui/button-group"
import { Icon } from "ordinalui/icon"

export function ButtonGroupSplitExample() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ButtonGroup>
        <Button variant="outline" size="xs">
          New
        </Button>
        <Button variant="outline" size="icon-xs" aria-label="More ways to create">
          <Icon icon={ArrowDown01Icon} />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline" size="icon" aria-label="Previous week">
          <Icon flip icon={ArrowLeft01Icon} />
        </Button>
        <Button variant="outline">Week 38</Button>
        <Button variant="outline" size="icon" aria-label="Next week">
          <Icon flip icon={ArrowRight01Icon} />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <ButtonGroupText>Order</ButtonGroupText>
        <Button variant="outline">
          <Icon data-icon="inline-start" icon={Copy01Icon} />
          WO-1042
        </Button>
      </ButtonGroup>
    </div>
  )
}
```

### Text and lines inside a group

A separator is only needed between grey buttons, which have no border.

```tsx
import { ArrowDown01Icon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "ordinalui/button-group"
import { Icon } from "ordinalui/icon"

export function ButtonGroupPartsExample() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ButtonGroup aria-label="Send the offer">
        <Button>Send offer</Button>
        <Button size="icon" aria-label="Other ways to send">
          <Icon icon={ArrowDown01Icon} />
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Keep the offer">
        <Button variant="secondary">Save draft</Button>
        <ButtonGroupSeparator />
        <Button variant="secondary" size="icon" aria-label="Other ways to keep it">
          <Icon icon={ArrowDown01Icon} />
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Zoom">
        <ButtonGroupText>Zoom</ButtonGroupText>
        <Button variant="outline">50%</Button>
        <Button variant="outline">100%</Button>
      </ButtonGroup>
    </div>
  )
}
```
