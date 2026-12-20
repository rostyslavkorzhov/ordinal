# Handover

Something that goes from one person to the next, with both of them in view.

```tsx
import { Handover, HandoverParty } from "ordinalui/handover"
```

## Do

- Use it as a record that something changed hands, with the time.

## Avoid

- More than two people. That is a `relay`.

## Parts

- `Handover`: Something passes from one person or place to the next. Two or three `HandoverParty` in order. Takes everything `<ol>` takes.
- `HandoverParty`: `avatar` is a 32px avatar or an icon in one. Takes everything `<li>` takes.

### HandoverParty

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `avatar` (required) | `React.ReactNode` |  |  |
| `role` (required) | `React.ReactNode` |  | "From", "To", "Checked by". |
| `name` (required) | `React.ReactNode` |  |  |

## Samples

### From one to the other

Read from left to right, with the thing itself above.

```tsx
import { BicycleIcon, PackageReceive01Icon } from "@hugeicons/core-free-icons"
import { Avatar, AvatarFallback } from "ordinalui/avatar"
import { Badge } from "ordinalui/badge"
import { Handover, HandoverParty } from "ordinalui/handover"
import { Icon } from "ordinalui/icon"
import { Widget, WidgetBody, WidgetFooter, WidgetGlyph, WidgetHeader } from "ordinalui/widget"
import { people, type Person } from "ordinalui/samples/data"

const [, , amara, , priya] = people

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

export function HandoverBikeExample() {
  return (
    <Widget>
      <WidgetHeader
        icon={<Icon icon={PackageReceive01Icon} />}
        title="Handed over"
        action={<Badge variant="success">Confirmed</Badge>}
      />
      <WidgetBody className="gap-4">
        <div className="flex items-center gap-2">
          <WidgetGlyph>
            <Icon icon={BicycleIcon} />
          </WidgetGlyph>
          <div className="min-w-0">
            <div className="truncate text-sm font-medium">City bike, dark green</div>
            <div className="truncate text-xs text-muted-foreground">WO-1041, with two keys</div>
          </div>
        </div>
        <Handover>
          <HandoverParty avatar={<Face person={priya} size="default" />} role="Front desk" name="Priya Nair" />
          <HandoverParty avatar={<Face person={amara} size="default" />} role="Mechanic" name="Amara Okafor" />
        </Handover>
      </WidgetBody>
      <WidgetFooter>
        <span>17 September 2026</span>
        <span>09:42</span>
      </WidgetFooter>
    </Widget>
  )
}
```
