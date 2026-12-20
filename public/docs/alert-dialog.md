# Alert dialog

Asks before something that cannot be undone.

```tsx
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from "ordinalui/alert-dialog"
```

## Do

- Ask before something that cannot be undone, and name it: "Delete WO-1042?"
- Say on the button what happens: "Delete order", not "OK".

## Avoid

- Asking before something that can be undone. Do it, and offer undo in a toast.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Tab` | Moves through the window and stays inside. |
| `Esc` | Closes it and returns to where you were. |

## Accessibility

- A click outside does not close it. The first focus is on the safe button.

## Parts

- `AlertDialog`: A question that has to be answered. A click outside does not close it. Takes everything `Base UI AlertDialog.Root` takes.
- `AlertDialogTrigger`: Takes everything `Base UI AlertDialog.Trigger` takes.
- `AlertDialogContent`: Interrupts. Keep it for things that cannot be undone, and name the action on the button. On a phone the question comes up from the bottom edge, where the thumb is; `presentation="dialog"` keeps it in the middle there too. Takes everything `Base UI AlertDialog.Popup` takes.
- `AlertDialogHeader`: The question and what it means, with an icon in front of both if there is one. Takes everything `<div>` takes.
- `AlertDialogMedia`: An icon before the title. The tone repeats what the title says; it never says more. Takes everything `<div>` takes.
- `AlertDialogTitle`: Takes everything `Base UI AlertDialog.Title` takes.
- `AlertDialogDescription`: Takes everything `Base UI AlertDialog.Description` takes.
- `AlertDialogFooter`: The buttons, the one that does it last. Takes everything `<div>` takes.
- `AlertDialogAction`: Does it and closes. For something that takes a while, use a `Button` and close the dialog yourself. Takes everything `Button` takes.
- `AlertDialogCancel`: Takes everything `Button` takes.

### AlertDialogContent

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"sm" \| "default" \| "md"` | `"default"` | 320, 384 and 448px wide. |
| `presentation` | `"dialog" \| "drawer" \| "responsive"` | `"responsive"` | `responsive` is a drawer on phones. |

### AlertDialogMedia

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `tone` | `"muted" \| "interactive" \| "success" \| "warning" \| "destructive"` | `"muted"` | What the question is about: `destructive` for what cannot be undone. |

### AlertDialogAction

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `color` | `Hue` |  | One of the 18 hues. |

### AlertDialogCancel

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "outline" \| "subtle" \| "secondary" \| "glass" \| "destructive" \| "ghost" \| "muted" \| "link"` | `"outline"` | `default`: The main action. One per view. `outline`: The other actions next to it. `subtle`: A quiet filled button, for toolbars on a white page. `secondary`: Filled in grey. For an action that stands alone but is not the main one. `glass`: See-through with a blur, for pictures and maps. `destructive`: Deletes or ends something. `ghost`: Only a background on hover. For icon buttons and rows of tools. `muted`: Like `ghost`, in grey until the pointer is on it. `link`: Looks like a link, acts like a button. |

## Samples

### Before something that cannot be undone

Say what will happen and name the button after it.

```tsx
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "ordinalui/alert-dialog"
import { Button } from "ordinalui/button"

export function AlertDialogDeleteExample() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive" />}>Delete order</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete WO-1042?</AlertDialogTitle>
          <AlertDialogDescription>
            The order and its 4 photos are removed for everyone. This cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep it</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete order</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
```

### Tones

The colour repeats what the words already say. On phones the question comes up from below.

```tsx
import { CheckmarkCircle02Icon, CreditCardIcon, Delete02Icon } from "@hugeicons/core-free-icons"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "ordinalui/alert-dialog"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"

const questions = [
  {
    tone: "destructive",
    icon: Delete02Icon,
    button: "Delete",
    title: "Delete three orders?",
    text: "Their photos and messages go too. This cannot be undone.",
    action: "Delete orders",
  },
  {
    tone: "warning",
    icon: CreditCardIcon,
    button: "Change price",
    title: "Change an accepted price?",
    text: "Halden Couriers said yes to €248. They will be asked again.",
    action: "Change and ask",
  },
  {
    tone: "success",
    icon: CheckmarkCircle02Icon,
    button: "Hand over",
    title: "Hand the bike over?",
    text: "The order closes and the invoice goes out.",
    action: "Hand over",
  },
] as const

export function AlertDialogTonesExample() {
  return (
    <div className="flex flex-wrap gap-2">
      {questions.map((question) => (
        <AlertDialog key={question.tone}>
          <AlertDialogTrigger render={<Button variant="outline" />}>{question.button}</AlertDialogTrigger>
          <AlertDialogContent size="sm" presentation={question.tone === "success" ? "dialog" : "responsive"}>
            <AlertDialogHeader>
              <AlertDialogMedia tone={question.tone}>
                <Icon icon={question.icon} />
              </AlertDialogMedia>
              <AlertDialogTitle>{question.title}</AlertDialogTitle>
              <AlertDialogDescription>{question.text}</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction variant={question.tone === "destructive" ? "destructive" : "default"}>
                {question.action}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      ))}
    </div>
  )
}
```

### One line

A short question needs no text under it.

```tsx
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "ordinalui/alert-dialog"
import { Button } from "ordinalui/button"

export function AlertDialogShortExample() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline" />}>Clear the list</AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>Clear all 3 entries?</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel />
          <AlertDialogAction variant="destructive">Clear</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
```
