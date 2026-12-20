# Relay

A job that travels from one person to the next.

```tsx
import { Relay, RelayStop } from "ordinalui/relay"
```

## Do

- Use it for a job that passes through several hands.

## Parts

- `Relay`: A job on its way from one person to the next, joined by a curve. For two to four stops. Takes everything `<ol>` takes.
- `RelayStop`: Takes everything `<li>` takes.

### RelayStop

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `avatar` (required) | `React.ReactNode` |  | A 32px avatar, with a badge for the state. |
| `name` (required) | `React.ReactNode` |  |  |
| `detail` | `React.ReactNode` |  |  |
| `aside` | `React.ReactNode` |  | At the end of the name, such as a travel time. |
| `even` | `boolean` | `false` | Set by `Relay`. |
| `last` | `boolean` | `false` | Set by `Relay`. |

## Samples

### Stop by stop

The dotted line shows the way the job takes.

```tsx
import { Tick02Icon, TruckDeliveryIcon } from "@hugeicons/core-free-icons"
import { Avatar, AvatarBadge, AvatarFallback } from "ordinalui/avatar"
import { Badge } from "ordinalui/badge"
import { Icon } from "ordinalui/icon"
import { Relay, RelayStop } from "ordinalui/relay"
import { Widget, WidgetHeader } from "ordinalui/widget"
import { people, type Person } from "ordinalui/samples/data"

const [, tomasz, , jonas, priya] = people

function Face({
  person,
  alone,
  size = "xs",
}: {
  person: Person
  alone?: boolean
  size?: "xs" | "sm" | "default" | "lg"
}) {
  return (
    <Avatar size={size} color={person.color} aria-label={alone ? person.name : undefined}>
      <AvatarFallback>{person.initials}</AvatarFallback>
    </Avatar>
  )
}

export function RelayCourierExample() {
  const done = (person: Person) => (
    <Avatar color={person.color}>
      <AvatarFallback>{person.initials}</AvatarFallback>
      <AvatarBadge>
        <Icon icon={Tick02Icon} />
      </AvatarBadge>
    </Avatar>
  )
  return (
    <Widget>
      <WidgetHeader
        icon={<Icon icon={TruckDeliveryIcon} />}
        title="Pick-up at the school"
        action={<Badge>14 bikes</Badge>}
      />
      <Relay>
        <RelayStop avatar={done(priya)} name="Priya Nair" detail="Booked the van" aside={<Badge>08:10</Badge>} />
        <RelayStop
          avatar={done(jonas)}
          name="Jonas Lind"
          detail="Loads at Riverside School"
          aside={<Badge>25 min</Badge>}
        />
        <RelayStop avatar={<Face person={tomasz} size="default" />} name="Tomasz Reid" detail="Checks them in" />
      </Relay>
    </Widget>
  )
}
```
