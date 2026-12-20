# Mention

A person or a record inside a sentence.

```tsx
import { Mention, MentionLabel } from "ordinalui/mention"
```

## Do

- Make it a link when there is a page behind it.

## Avoid

- A value in a field. That is a `chip`.

## Parts

- `Mention`: A person, record or file named inside a sentence. Takes everything `<span>` takes.
- `MentionLabel`: Takes everything `<span>` takes.

### Mention

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "muted" \| "interactive" \| "attachment"` | `"default"` | `interactive`: Blue. For the people who are asked to read it. `attachment`: A file with a thin line around it, 20px high. |

## Samples

### Kinds

Plain, quiet, for the person who should read it, and a file.

```tsx
import { CheckmarkCircle02Icon, File01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { Mention, MentionLabel } from "ordinalui/mention"

export function MentionKindsExample() {
  return (
    <p className="max-w-md text-sm leading-7">
      <Mention variant="interactive" render={<button type="button" />}>
        <MentionLabel>@Priya</MentionLabel>
      </Mention>{" "}
      the plan for{" "}
      <Mention render={<a href="#Mention" />}>
        <Icon data-icon="inline-start" icon={CheckmarkCircle02Icon} />
        <MentionLabel>WO-1041</MentionLabel>
      </Mention>{" "}
      is in{" "}
      <Mention variant="attachment" render={<button type="button" />}>
        <Icon data-icon="inline-start" icon={File01Icon} />
        <MentionLabel>Checklist.pdf</MentionLabel>
      </Mention>
      , as agreed in{" "}
      <Mention variant="muted">
        <MentionLabel>the meeting on Monday</MentionLabel>
      </Mention>
      .
    </p>
  )
}
```

### In a sentence

A person, a record or a setting that the text points to.

```tsx
import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { Mention, MentionLabel } from "ordinalui/mention"

export function MentionInlineExample() {
  return (
    <p className="max-w-md text-sm leading-6">
      <Mention>
        <MentionLabel>@Amara</MentionLabel>
      </Mention>{" "}
      can you check{" "}
      <Mention>
        <Icon icon={CheckmarkCircle02Icon} />
        <MentionLabel>WO-1041</MentionLabel>
      </Mention>{" "}
      before the customer arrives?
    </p>
  )
}
```
