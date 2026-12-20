# Sheet

A panel from the side of the window.

```tsx
import {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetBody,
  SheetFooter,
} from "ordinalui/sheet"
```

## Do

- Use it for a record or a form people look at next to the page.

## Avoid

- A short question. That is a `dialog`.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Tab` | Moves through the window and stays inside. |
| `Esc` | Closes it and returns to where you were. |

## Accessibility

- `SheetTitle` is its name.

## Parts

- `Sheet`: A dialog at the edge of the window, for more than fits into the middle. Takes everything `Base UI Dialog.Root` takes.
- `SheetTrigger`: Takes everything `Base UI Dialog.Trigger` takes.
- `SheetClose`: Takes everything `Base UI Dialog.Close` takes.
- `SheetContent`: `inline-start` and `inline-end` follow the reading direction, `left` and `right` do not. `variant="inset"` floats the sheet 16px away from the window's edges. Takes everything `Base UI Dialog.Popup` takes.
- `SheetHeader`: Takes everything `<header>` takes.
- `SheetTitle`: Takes everything `Base UI Dialog.Title` takes.
- `SheetDescription`: Takes everything `Base UI Dialog.Description` takes.
- `SheetBody`: Scrolls between the header and the footer, from edge to edge. Takes everything `<div>` takes.
- `SheetFooter`: The buttons, always at the far end. Takes everything `<footer>` takes.

### Sheet

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `modal` | `boolean \| "trap-focus"` |  | Whether the page behind it can be used while it is open. |

### SheetContent

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `side` | `"top" \| "bottom" \| "left" \| "right" \| "inline-start" \| "inline-end"` | `"inline-end"` | `inline-end` is right in English and left in Arabic. `left` and `right` never change. |
| `variant` | `"default" \| "inset"` | `"default"` |  |
| `showCloseButton` | `boolean` | `true` | The cross in the corner. |
| `closeLabel` | `string` | `"Close"` | The name of the cross. |

## Samples

### From the side

For looking at something without losing the page.

```tsx
import { Button } from "ordinalui/button"
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "ordinalui/sheet"

export function SheetSideExample() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Open the order</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>WO-1042</SheetTitle>
          <SheetDescription>Full service before touring season</SheetDescription>
        </SheetHeader>
        <SheetBody>
          <p className="text-sm text-muted-foreground">
            Anything fits here. The header and the footer stay in place while this part scrolls.
          </p>
        </SheetBody>
        <SheetFooter>
          <SheetClose render={<Button variant="outline" />}>Close</SheetClose>
          <Button>Start work</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
```
