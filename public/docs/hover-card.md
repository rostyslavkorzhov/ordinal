# Hover card

A preview that opens when the pointer rests on a link.

```tsx
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
  HoverCardSeparator,
} from "ordinalui/hover-card"
```

## Do

- Repeat what the link leads to. Nothing may live only here, because touch screens do not hover.
- Change `--hovercard-padding` instead of the padding, so that `HoverCardSeparator` still reaches both edges.

## Avoid

- Buttons inside. That is a `popover`.

## Accessibility

- It opens with the focus as well.

## Parts

- `HoverCard`: Takes everything `Base UI PreviewCard.Root` takes.
- `HoverCardTrigger`: A link. The card opens when the pointer rests on it, or when it has the focus. Takes everything `Base UI PreviewCard.Trigger` takes.
- `HoverCardContent`: A look at a record without leaving the page. Anything in it must also be reachable by opening the record. Takes everything `Base UI PreviewCard.Popup` takes.
- `HoverCardSeparator`: A line from edge to edge. Set the padding of the card with `--hovercard-padding`, so that the line follows it. Takes everything `<div>` takes.

### HoverCardContent

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `align` | `Align` |  | Which edge of the trigger it lines up with. |
| `alignOffset` | `number \| OffsetFunction` | `4` | Moves it along that edge, in pixels. |
| `side` | `Side` |  | The side it opens on. It changes sides when there is no room. |
| `sideOffset` | `number \| OffsetFunction` | `4` | The distance to the trigger, in pixels. |

## Samples

### A preview

It opens after a moment, so passing over a name does nothing.

```tsx
import { Avatar, AvatarFallback } from "ordinalui/avatar"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "ordinalui/hover-card"
import { Link } from "ordinalui/link"
import { people } from "ordinalui/samples/data"

export function HoverCardPersonExample() {
  const person = people[2]
  return (
    <HoverCard>
      <HoverCardTrigger render={<Link href="#HoverCard" className="text-sm" />}>{person.name}</HoverCardTrigger>
      <HoverCardContent className="flex items-center gap-3">
        <Avatar size="lg" color={person.color}>
          <AvatarFallback>{person.initials}</AvatarFallback>
        </Avatar>
        <div className="text-sm">
          <div className="font-medium">{person.name}</div>
          <div className="text-muted-foreground">{person.role}, at the bench today</div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
```

### Two parts

A line from edge to edge, and more room with `--hovercard-padding`.

```tsx
import {
  HoverCard,
  HoverCardContent,
  HoverCardSeparator,
  HoverCardTrigger,
} from "ordinalui/hover-card"
import { Link } from "ordinalui/link"
import { orders, stages } from "ordinalui/samples/data"
import { StageMark } from "ordinalui/samples/order-pills"

export function HoverCardPartsExample() {
  const order = orders[0]
  return (
    <HoverCard>
      <HoverCardTrigger render={<Link href="#HoverCard" className="text-sm" />}>{order.id}</HoverCardTrigger>
      <HoverCardContent className="flex w-72 flex-col gap-3 [--hovercard-padding:--spacing(4)]">
        <div className="flex flex-col gap-0.5">
          <div className="font-medium">{order.title}</div>
          <div className="text-muted-foreground">{order.customer}</div>
        </div>
        <HoverCardSeparator />
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5">
            <StageMark stage={order.stage} /> {stages[order.stage].label}
          </span>
          <span className="text-muted-foreground">{order.hours} hours</span>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
```
