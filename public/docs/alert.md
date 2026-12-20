# Alert

A message that stays on the page until the cause is gone.

```tsx
import { Alert, AlertIcon, AlertTitle, AlertDescription, AlertAction } from "ordinalui/alert"
```

## Do

- Say what is wrong first, then what to do about it. Put the way out into `AlertAction`.

## Avoid

- Good news that needs no answer. That is a toast, see `sonner`.
- A mistake in one field. `FieldError` stands closer to it.

## Accessibility

- `destructive` interrupts a screen reader, the other kinds wait for a pause.

## Parts

- `Alert`: `color` gives the tile any other hue. Takes everything `<div>` takes.
- `AlertIcon`: A 24px tile that lines up with the title. Takes everything `<span>` takes.
- `AlertTitle`: Its first line is as high as the icon, so both and a small button are on one line. Takes everything `<div>` takes.
- `AlertDescription`: Takes everything `<div>` takes.
- `AlertAction`: One or two small buttons at the end, in the middle of the height. They do not make the box any taller. Takes everything `<div>` takes.

### Alert

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "plain"` | `"default"` | `plain`: No box. For a note inside a panel that already has one. |
| `color` | `Hue` |  | One of the 18 hues. |

## Samples

### Kinds

What is wrong first, then what to do about it.

```tsx
import {
  Alert02Icon,
  CheckmarkCircle02Icon,
  InformationCircleIcon,
} from "@hugeicons/core-free-icons"
import { Alert, AlertAction, AlertDescription, AlertIcon, AlertTitle } from "ordinalui/alert"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"

export function AlertKindsExample() {
  return (
    <div className="grid max-w-lg gap-3">
      <Alert variant="info">
        <AlertIcon>
          <Icon icon={InformationCircleIcon} />
        </AlertIcon>
        <AlertTitle>Prices change on 1 October</AlertTitle>
        <AlertDescription>Orders booked before then keep the old ones.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertIcon>
          <Icon icon={Alert02Icon} />
        </AlertIcon>
        <AlertTitle>Three chains left</AlertTitle>
        <AlertAction>
          <Button variant="outline" size="xs">
            Order
          </Button>
        </AlertAction>
      </Alert>
      <Alert variant="destructive">
        <AlertIcon>
          <Icon icon={Alert02Icon} />
        </AlertIcon>
        <AlertTitle>The invoice was not sent</AlertTitle>
        <AlertDescription>The address is missing.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <AlertIcon>
          <Icon icon={CheckmarkCircle02Icon} />
        </AlertIcon>
        <AlertTitle>All 24 points checked</AlertTitle>
      </Alert>
    </div>
  )
}
```
