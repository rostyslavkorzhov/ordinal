# Avatar

A person or a company as a picture, initials or an icon.

```tsx
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarBadge,
  AvatarGroup,
  AvatarGroupCount,
} from "ordinalui/avatar"
```

## Do

- Always pass a fallback. Pictures fail, initials do not.
- Round is for people. Give a company, a team or a place `shape="square"`.
- Keep one colour per person everywhere.
- Let a group rise under the pointer with `interactive`, and give every face a tooltip with the name.
- Use `edge="clip"` on a picture or a colour. The gaps then show what is behind the group.

## Avoid

- An avatar without the name nearby, unless a tooltip has it.

## Accessibility

- Next to a name, the picture and the initials are skipped. Where an avatar stands alone, put the name in `aria-label`.

## Parts

- `Avatar`: People are circles, companies and workspaces are squares. Screen readers skip the initials, because the name stands next to them. Where it does not, put it in `aria-label`. Takes everything `Base UI Avatar.Root` takes.
- `AvatarImage`: The photo. Until it is there, and when there is none, the fallback stands in its place. Takes everything `Base UI Avatar.Image` takes.
- `AvatarFallback`: Initials or an icon, on a light tint of the colour. Takes everything `Base UI Avatar.Fallback` takes.
- `AvatarBadge`: A presence dot or a small mark in the corner, green unless it has another colour. The smallest sizes show the dot alone. Takes everything `<span>` takes.
- `AvatarGroup`: Overlapping people. Each size overlaps by as much as leaves the initials whole: 2, 3, 4, 6 and 8px. With `max`, the rest becomes "+3". With `interactive` the one under the pointer rises, and its neighbours a little with it. Takes everything `<div>` takes.
- `AvatarGroupCount`: "+3" or an icon at the end of a group. Takes everything `<div>` takes.

### Avatar

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"xs" \| "sm" \| "default" \| "lg" \| "xl"` | `"default"` | 18, 24, 32, 40 and 48px. |
| `shape` | `"circle" \| "square"` | `"circle"` | People are round, teams and workspaces square. |
| `color` | `Hue` |  | One of the 18 hues. |

### AvatarImage

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `alt` | `string` | `""` |  |

### AvatarFallback

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "solid" \| "inverse"` | `"default"` | `solid` is the full colour with white letters, for one face that stands alone. `inverse` is the dark tile of a workspace. |

### AvatarBadge

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `placement` | `"top-end" \| "bottom-end"` | `"bottom-end"` | The corner it hangs on. |
| `color` | `Hue` | `"emerald"` | One of the 18 hues. |

### AvatarGroup

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `edge` | `"ring" \| "clip" \| "none"` | `"ring"` | What separates them. `ring` is 2px in the colour of the surface, `clip` cuts the gap out, for a picture or a row that changes its colour, and with `none` they touch. |
| `interactive` | `boolean` | `false` |  |
| `max` | `number` |  |  |
| `moreLabel` | `string` | `"more"` | What screen readers hear after "+3". |

## Samples

### Sizes and shapes

Round for people, square for companies and things.

```tsx
import { Wrench01Icon } from "@hugeicons/core-free-icons"
import { Avatar, AvatarBadge, AvatarFallback } from "ordinalui/avatar"
import { Icon } from "ordinalui/icon"
import { people } from "ordinalui/samples/data"

export function AvatarSizesExample() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {(["xs", "sm", "default", "lg", "xl"] as const).map((size, i) => (
        <Avatar key={size} size={size} color={people[i].color} aria-label={people[i].name}>
          <AvatarFallback>{people[i].initials}</AvatarFallback>
        </Avatar>
      ))}
      <Avatar aria-label="Gesa Roth">
        <AvatarFallback>GR</AvatarFallback>
        <AvatarBadge />
      </Avatar>
      <Avatar shape="square" color="violet" aria-label="Halden Couriers">
        <AvatarFallback>H</AvatarFallback>
      </Avatar>
      <Avatar shape="square" size="lg" aria-label="The workshop">
        <AvatarFallback>
          <Icon icon={Wrench01Icon} />
        </AvatarFallback>
      </Avatar>
    </div>
  )
}
```

### Groups

They overlap less the smaller they are, and the rest becomes a number. With `interactive` they rise under the pointer.

```tsx
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "ordinalui/avatar"
import { Tooltip, TooltipContent, TooltipTrigger } from "ordinalui/tooltip"
import { people } from "ordinalui/samples/data"

export function AvatarGroupExample() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <AvatarGroup interactive max={3}>
        {people.map((person) => (
          <Tooltip key={person.id}>
            <TooltipTrigger render={<button type="button" className="rounded-full focus-glow" />}>
              <Avatar color={person.color} aria-label={person.name}>
                <AvatarFallback>{person.initials}</AvatarFallback>
              </Avatar>
            </TooltipTrigger>
            <TooltipContent>{person.name}</TooltipContent>
          </Tooltip>
        ))}
      </AvatarGroup>
      {(["sm", "xs"] as const).map((size) => (
        <AvatarGroup key={size} max={3}>
          {people.map((person) => (
            <Avatar key={person.id} size={size} color={person.color} aria-label={person.name}>
              <AvatarFallback>{person.initials}</AvatarFallback>
            </Avatar>
          ))}
        </AvatarGroup>
      ))}
      <AvatarGroup>
        {people.slice(0, 2).map((person) => (
          <Avatar key={person.id} color={person.color} aria-label={person.name}>
            <AvatarFallback>{person.initials}</AvatarFallback>
          </Avatar>
        ))}
        <AvatarGroupCount>+12</AvatarGroupCount>
      </AvatarGroup>
    </div>
  )
}
```

### On a picture

`clip` cuts the gaps out, so they show what lies behind.

```tsx
import { Avatar, AvatarFallback, AvatarGroup } from "ordinalui/avatar"
import { people } from "ordinalui/samples/data"
import { Hills } from "ordinalui/samples/hills"

export function AvatarClippedExample() {
  return (
    <div className="relative w-full max-w-sm overflow-hidden rounded-2xl">
      <Hills seed={4} />
      <AvatarGroup edge="clip" className="absolute start-3 bottom-3">
        {people.slice(0, 4).map((person) => (
          <Avatar key={person.id} color={person.color} aria-label={person.name}>
            <AvatarFallback>{person.initials}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
    </div>
  )
}
```

### Pictures and marks

Initials show until the picture is there, and stay when it never comes.

```tsx
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "ordinalui/avatar"

const portrait = (from: string, to: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><linearGradient id="g" x2="0" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient><path fill="url(#g)" d="M0 0h40v40H0z"/><circle cx="20" cy="16" r="7" fill="#fff" fill-opacity=".85"/><path d="M6 40a14 14 0 0 1 28 0z" fill="#fff" fill-opacity=".85"/></svg>`)}`

export function AvatarPictureExample() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="lg" aria-label="Ines Moreau">
        <AvatarImage src={portrait("#8fb3ff", "#3a5bd9")} />
        <AvatarFallback>IM</AvatarFallback>
      </Avatar>
      <Avatar size="lg" color="emerald" aria-label="Tomasz Reid, available">
        <AvatarImage src={portrait("#8fd6b4", "#1f8a5b")} />
        <AvatarFallback>TR</AvatarFallback>
        <AvatarBadge />
      </Avatar>
      <Avatar size="lg" color="amber" aria-label="Amara Okafor">
        <AvatarImage src="data:image/png;base64,broken" />
        <AvatarFallback>AO</AvatarFallback>
      </Avatar>
      <Avatar size="lg" shape="square" color="violet" aria-label="Fernhill Cycles">
        <AvatarFallback>F</AvatarFallback>
      </Avatar>
    </div>
  )
}
```
