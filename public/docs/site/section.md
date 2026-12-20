# Section

Every block of a page: its width, its space and its headline.

```tsx
import { SiteSection, SiteSectionHeader, SiteStatement } from "ordinalui/site/section"
```

## Do

- Build a page as a stack of these. Space sets them apart, so no section needs a line or a ground of its own.
- One headline per section. The second half of it can be grey.

## Parts

- `SiteSection`: One block of a page. `spacing` adds 96px above and below. Takes everything `<section>` takes.
- `SiteSectionHeader`: A 40px headline with a paragraph. `split` puts the text on the right and the button under the headline; `center` stacks them. `muted` is the second half of the headline, in grey. Takes everything `<div>` takes.
- `SiteStatement`: One thought in large text, with the name of who said it or a link below. Takes everything `<figure>` takes.

### SiteSection

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `spacing` | `"none" \| "top" \| "both"` | `"none"` |  |

### SiteSectionHeader

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` |  | A badge or a few words above the headline. |
| `title` (required) | `React.ReactNode` |  |  |
| `muted` | `React.ReactNode` |  |  |
| `description` | `React.ReactNode` |  |  |
| `align` | `"split" \| "center" \| "start"` | `"split"` | Where the text stands: next to the headline, centred, or under it. |

### SiteStatement

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `source` | `React.ReactNode` |  |  |

## Samples

### Headings

`start` stacks everything on one side, and a few words above the headline say which part of the page this is.

```tsx
import { SiteAction } from "ordinalui/site/button"
import { SiteSection, SiteSectionHeader } from "ordinalui/site/section"
import { Badge } from "ordinalui/badge"

export function SiteSectionHeadingsExample() {
  return (
    <>
      <SiteSection spacing="both">
        <SiteSectionHeader
          align="start"
          eyebrow="For teams"
          title="Three benches, one list."
          muted="Everybody sees what comes next."
          description="New orders arrive at the top. Whoever has time takes the first one."
        >
          <SiteAction>Start with your list</SiteAction>
        </SiteSectionHeader>
      </SiteSection>
      <SiteSection spacing="both">
        <SiteSectionHeader
          eyebrow={<Badge variant="outline">New</Badge>}
          title="Parts order themselves."
          muted="You only say yes."
          description="When stock runs low, the next order is ready. It leaves when you agree."
        />
      </SiteSection>
    </>
  )
}
```

### Blocks

1352 pixels wide at most, with 96 pixels of space above and below.

```tsx
import { SiteAction } from "ordinalui/site/button"
import { SiteSection, SiteSectionHeader } from "ordinalui/site/section"

export function SiteSectionFrameExample() {
  return (
    <>
      <SiteSection spacing="both">
        <SiteSectionHeader
          title="One calendar for both shops."
          muted="Nobody has to call the other bench."
          description="Every order has a place, a person and a day. When one of them changes, the others follow."
        >
          <SiteAction>See the calendar</SiteAction>
        </SiteSectionHeader>
      </SiteSection>
      <SiteSection spacing="both">
        <SiteSectionHeader
          align="center"
          title="Parts that are there"
          muted="when the bike is."
          description="Stock is checked when you book, not when you arrive."
        />
      </SiteSection>
    </>
  )
}
```

### One sentence that matters

Large, centred and with the person who said it.

```tsx
import { SiteSection, SiteStatement } from "ordinalui/site/section"

export function SiteSectionStatementExample() {
  return (
    <SiteSection spacing="both">
      <SiteStatement source="Mara Ellison, rides to work every day">
        I bring it on the way to work and ride it home in the evening.
      </SiteStatement>
    </SiteSection>
  )
}
```
