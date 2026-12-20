# Dialog

A window in front of the page for one short task.

```tsx
import {
  Dialog,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "ordinalui/dialog"
```

## Do

- One short task, with the main action at the end: "Add customer".
- Put one `form` around the header, the fields and the footer. Enter then sends it, and the distances stay the same.
- `presentation="responsive"` turns it into a drawer on phones.

## Avoid

- A question that only needs yes or no. That is an `alert-dialog`.
- A long form or a record people compare with the page. Use a `sheet`, or a page of its own.
- A dialog that opens a second one.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Tab` | Moves through the window and stays inside. |
| `Esc` | Closes it and returns to where you were. |

## Accessibility

- `DialogTitle` is its name. Use `sr-only` when it should not be seen.

## Parts

- `Dialog`: A task on top of the page. Until it is done or left, the page behind it waits. Takes everything `Base UI Dialog.Root` takes.
- `DialogTrigger`: Takes everything `Base UI Dialog.Trigger` takes.
- `DialogClose`: Takes everything `Base UI Dialog.Close` takes.
- `DialogContent`: 384px wide unless `size` says otherwise. `placement="top"` hangs it 48px from the top, so a growing list never moves the title. `presentation="drawer"` turns it into a sheet at the bottom, `responsive` does so on phones only. Takes everything `Base UI Dialog.Popup` takes.
- `DialogHeader`: The title and what it is about. Not printed: on paper there is no dialog. Takes everything `<header>` takes.
- `DialogTitle`: Takes everything `Base UI Dialog.Title` takes.
- `DialogDescription`: Takes everything `Base UI Dialog.Description` takes.
- `DialogFooter`: The buttons, the main one last. On a phone they stand one below the other, and the main one comes first. Takes everything `<footer>` takes.

### Dialog

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `modal` | `boolean \| "trap-focus"` |  | Whether the page behind it can be used while it is open. |

### DialogContent

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"default" \| "md" \| "lg" \| "3xl" \| "full"` | `"default"` |  |
| `placement` | `"center" \| "top"` | `"center"` |  |
| `presentation` | `"dialog" \| "drawer" \| "responsive"` | `"dialog"` | `responsive` is a drawer on phones. |
| `showCloseButton` | `boolean` | `true` | The cross in the corner. Escape and a click outside close the dialog in any case. |
| `closeLabel` | `string` | `"Close"` | The name of the cross. |

## Samples

### A short task

It stops everything else, so keep it to one decision. With a form around its parts, Enter sends it.

```tsx
"use client"

import * as React from "react"
import { Button } from "ordinalui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "ordinalui/dialog"
import { Field, FieldGroup, FieldLabel } from "ordinalui/field"
import { Input } from "ordinalui/input"

export function DialogFormExample() {
  const [open, setOpen] = React.useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" />}>New customer</DialogTrigger>
      <DialogContent>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            // What people have typed is in `new FormData(event.currentTarget)`.
            setOpen(false)
          }}
        >
          <DialogHeader>
            <DialogTitle>New customer</DialogTitle>
            <DialogDescription>You can add an address later.</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="d-name">Name</FieldLabel>
              <Input id="d-name" name="name" placeholder="Halden Couriers" />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <Button type="submit">Add customer</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
```

### On a phone

`responsive` is a dialog on a wide screen and a drawer on a phone. This one always is a drawer.

```tsx
import { Button } from "ordinalui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "ordinalui/dialog"

export function DialogPhoneExample() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Hand over the bike</DialogTrigger>
      <DialogContent presentation="drawer">
        <DialogHeader>
          <DialogTitle>Hand over the bike</DialogTitle>
          <DialogDescription>Mara Ellison gets the invoice by email.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button>Done</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
```
