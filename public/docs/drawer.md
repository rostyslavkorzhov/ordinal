# Drawer

A panel that follows the finger. Made for phones.

```tsx
import {
  Drawer,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
} from "ordinalui/drawer"
```

## Do

- Use it for short choices on a phone.

## Avoid

- Large screens. A `popover` or a `dialog` is closer to where people look.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Tab` | Moves through the window and stays inside. |
| `Esc` | Closes it and returns to where you were. |

## Parts

- `Drawer`: A sheet people can push away with a finger. `src/styles/drawer.css` works out where it is while it moves. Takes everything `Base UI Drawer.Root` takes.
- `DrawerTrigger`: Takes everything `Base UI Drawer.Trigger` takes.
- `DrawerClose`: Takes everything `Base UI Drawer.Close` takes.
- `DrawerContent`: The surface with everything around it: the scrim, and the bar to drag it with. Takes everything `Base UI Drawer.Popup` takes.
- `DrawerHeader`: Takes everything `<header>` takes.
- `DrawerTitle`: Takes everything `Base UI Drawer.Title` takes.
- `DrawerDescription`: Takes everything `Base UI Drawer.Description` takes.
- `DrawerFooter`: The buttons, one below the other across the whole width. They stay at the far end. Takes everything `<footer>` takes.

### Drawer

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `modal` | `boolean \| "trap-focus"` | `true` | Whether the page behind it can be used while it is open. |
| `swipeDirection` | `SwipeDirection` | `"down"` | The swipe direction used to dismiss the drawer. |
| `grip` | `boolean` | `false` | The short bar that says: this can be dragged. |

## Samples

### On a phone

It follows the finger and can be thrown away.

```tsx
import { Button } from "ordinalui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "ordinalui/drawer"

export function DrawerBottomExample() {
  return (
    <Drawer grip>
      <DrawerTrigger render={<Button variant="outline" />}>Open the drawer</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Ready for pickup</DrawerTitle>
          <DrawerDescription>Send a message to Halden Couriers?</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button />}>Send</DrawerClose>
          <DrawerClose render={<Button variant="outline" />}>Not now</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
```
