# Activity

The history of a record: who did what, with comments in between.

```tsx
import { Activity, ActivityItem, ActivityActor } from "ordinalui/activity"
```

## Do

- Write one sentence per event, with the person first and the time last.

## Avoid

- One line per changed field. "Priya changed 4 fields" says the same.

## Accessibility

- It is a list. The pictures are decoration, the sentence carries the name.

## Parts

- `Activity`: What happened to a record, oldest first, with comments in between. Takes everything `<ol>` takes.
- `ActivityItem`: `glyph` is a 16px avatar or icon. Children are the comment, if there is one. Takes everything `<li>` takes.
- `ActivityActor`: The person, or the changed value, inside a sentence. Takes everything `<span>` takes.

### ActivityItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `glyph` (required) | `React.ReactNode` |  |  |
| `sentence` (required) | `React.ReactNode` |  | Who did what: "Priya created the order". |
| `time` (required) | `string` |  |  |
| `dateTime` | `string` |  | Machine-readable time, for example `2026-09-15T07:45`. |

## Samples

### What happened to a record, with the comments in between

One line ties the entries together.

```tsx
import { PencilEdit02Icon } from "@hugeicons/core-free-icons"
import { Activity, ActivityActor, ActivityItem } from "ordinalui/activity"
import { Avatar, AvatarFallback } from "ordinalui/avatar"
import { Icon } from "ordinalui/icon"
import { people } from "ordinalui/samples/data"

export function ActivityFeedExample() {
  const avatar = (index: number) => (
    <Avatar size="xs" color={people[index].color}>
      <AvatarFallback>{people[index].initials}</AvatarFallback>
    </Avatar>
  )
  return (
    <Activity className="max-w-md">
      <ActivityItem
        glyph={avatar(4)}
        time="3 h ago"
        sentence={
          <>
            <ActivityActor>Priya</ActivityActor> created the order
          </>
        }
      />
      <ActivityItem
        glyph={avatar(1)}
        time="2 h ago"
        sentence={
          <>
            <ActivityActor>Tomasz</ActivityActor> commented
          </>
        }
      >
        Rear rim is worn. I would replace it now instead of truing it again.
      </ActivityItem>
      <ActivityItem
        glyph={<Icon icon={PencilEdit02Icon} />}
        time="just now"
        sentence={
          <>
            <ActivityActor>Ines</ActivityActor> moved it to <ActivityActor>Test ride</ActivityActor>
          </>
        }
      />
    </Activity>
  )
}
```
