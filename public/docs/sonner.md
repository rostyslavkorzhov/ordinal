# Toast

A short message that leaves by itself.

```tsx
import { Toaster } from "ordinalui/sonner"
```

## Do

- Say what was done, with undo when it can be undone: "Order deleted. Undo".

## Avoid

- Errors people have to read. They need an `alert` that stays.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Alt T` | Moves into the messages. |

## Accessibility

- Messages are read out and wait while the pointer or the focus is on them.

## Parts

- `Toaster`: Confirms what just happened. Bottom right on large screens, top centre on phones. Takes everything `Toaster` takes.

## Samples

### After the fact

What happened, and a way back when there is one.

```tsx
"use client"

import { Button } from "ordinalui/button"
import { toast } from "ordinalui/sonner"

export function SonnerKindsExample() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        onClick={() => toast("Order moved to Thursday", { action: { label: "Undo", onClick: () => {} } })}
      >
        With undo
      </Button>
      <Button variant="outline" onClick={() => toast.success("Message sent to Halden Couriers")}>
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.error("The invoice was not sent", { description: "The address is missing. Add it and try again." })
        }
      >
        Error
      </Button>
    </div>
  )
}
```
