# Page

The area next to the sidebar: header, title and scrolling body.

```tsx
import {
  Page,
  PageHeader,
  PageHeaderTitle,
  PageColumns,
  PageBody,
  PageTitle,
  PageShare,
  PageSaveStatus,
} from "ordinalui/page"
```

## Do

- On a panel, the header holds everything: the name on the left, the views next to it, the actions on the right.
- On a page that is read, the header holds the breadcrumb, and a large `PageTitle` starts the text.
- Choose the body by what is in it: `list` for rows, `centered` for text, `bounded` for tables and boards that scroll by themselves.
- Put a list and the record beside it into `PageColumns`, under one header.

## Accessibility

- `PageTitle` is the `h1`. `PageSaveStatus` is read out when it changes.

## Parts

- `Page`: The area next to the sidebar. It owns the header, the scroll and the gutters. Takes everything `<div>` takes.
- `PageHeader`: A 46px row: where you are and the views of the page at the start, its actions at the end, and a line under it. In an `AppShell` with `layout="page"` that line fades in as `PageBody` scrolls; `scrolled` forces it, for pages that scroll something else. When room is short the tabs give way first, so that the name of the page stays whole. Takes everything `<header>` takes.
- `PageHeaderTitle`: The name of the page in its header, for a page without a larger title below. Takes everything `<h1>` takes.
- `PageColumns`: Puts a list and the record beside it under the same header. Children: a `PageBody` and an `AppShellAside`. Takes everything `<div>` takes.
- `PageBody`: The part that scrolls. It adds the gutters of the page and the distance between its blocks. Takes everything `<div>` takes.
- `PageTitle`: The large title of a page, in three sizes, with an introduction under it and buttons beside it. Takes everything `<div>` takes.
- `PageShare`: Copies the address of the page and says so. Pass children to open your own panel with people and rights instead. Takes everything `Button` takes.
- `PageSaveStatus`: Tells people their work is safe. Announced politely. In a narrow header only the sign is left, unless something is wrong. Takes everything `<span>` takes.

### PageHeader

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `actions` | `React.ReactNode` |  |  |
| `scrolled` | `boolean` | `false` |  |

### PageBody

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `layout` | `"full" \| "list" \| "centered" \| "bounded"` | `"full"` | `full` uses the whole width, `list` is for rows with a ground of their own, `centered` keeps text at a readable 42rem, and `bounded` does not scroll: its last child fills the page and scrolls itself. `full`: The whole width, with 16px around it and between the blocks. `list`: For rows, which have a ground of their own. 8px around them, so that their words line up with the header. `centered`: Text at a readable 42rem, in the middle. `bounded`: Does not scroll. Its last child fills the page and scrolls itself, such as a table or a board. |

### PageTitle

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `actions` | `React.ReactNode` |  |  |
| `description` | `React.ReactNode` |  |  |
| `size` | `"small" \| "default" \| "lead"` | `"default"` | `small` is 18px, for a record beside a list. `lead` is 30px, for the first page of a document. `small`: 18px, for a record beside a list or in a panel. `default`: 26px. `lead`: 30px with a larger introduction, for the first page of a document or a report. |
| `level` | `1 \| 2 \| 3` | `1` | The level of the heading, for the outline of the page. A record beside a list is the second one. |

### PageShare

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `url` | `string` |  | The address that is copied. The page itself unless it is set. |
| `label` | `string` | `"Share"` | The name of the button. |
| `copiedLabel` | `string` | `"Link copied"` | What the tooltip says after a click. |

### PageSaveStatus

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `status` (required) | `"saving" \| "saved" \| "error"` |  |  |
| `labels` | `Partial<{ error, saving, saved }>` | `{ saving: "Saving…", saved: "Saved", error: "Not saved" }` | The words inside, for other languages. |

## Samples

### A 46px header and a body that scrolls

Its line appears once something is under it. On a panel it is always there.

```tsx
import { MoreHorizontalIcon, Search01Icon, Share08Icon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"
import { Page, PageBody, PageHeader, PageSaveStatus, PageTitle } from "ordinalui/page"
import { BreadcrumbPathExample } from "./breadcrumb-path-example" // a sample on the page "Breadcrumb"

export function PageHeaderExample() {
  return (
    <div className="flex h-72 overflow-hidden rounded-3xl border [--page-line:transparent]">
      <Page>
        <PageHeader
          actions={
            <>
              <PageSaveStatus status="saved" />
              <Button variant="muted" size="icon-sm" aria-label="Share">
                <Icon icon={Share08Icon} />
              </Button>
              <Button variant="muted" size="icon-sm" aria-label="More">
                <Icon icon={MoreHorizontalIcon} />
              </Button>
            </>
          }
        >
          <BreadcrumbPathExample />
        </PageHeader>
        <PageBody>
          <PageTitle
            actions={
              <Button size="sm" variant="outline">
                <Icon data-icon="inline-start" icon={Search01Icon} />
                Find
              </Button>
            }
          >
            Full service before touring season
          </PageTitle>
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="h-16 shrink-0 rounded-lg bg-band" />
          ))}
        </PageBody>
      </Page>
    </div>
  )
}
```

### Three layouts

Text keeps to a readable width, a list uses all of it, a table fills the page and scrolls inside.

```tsx
import { Button } from "ordinalui/button"
import {
  Page,
  PageBody,
  PageHeader,
  PageHeaderTitle,
  PageSaveStatus,
  PageShare,
  PageTitle,
} from "ordinalui/page"
import { Text } from "ordinalui/typography"

export function PageLayoutsExample() {
  const lines = (count: number) =>
    Array.from({ length: count }, (_, i) => (
      <Text key={i}>
        {i + 1}. Check the brakes, the lights and the bolts before the bike leaves the stand, and write down what you
        find.
      </Text>
    ))
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="flex h-80 overflow-hidden rounded-xl border">
        <Page>
          <PageHeader
            actions={
              <>
                <PageSaveStatus status="saving" />
                <PageShare />
              </>
            }
          >
            <PageHeaderTitle>Handbook</PageHeaderTitle>
          </PageHeader>
          <PageBody layout="centered" className="pb-10">
            <PageTitle size="lead" description="What every bike gets, before anything else.">
              The first ten minutes
            </PageTitle>
            {lines(4)}
          </PageBody>
        </Page>
      </div>
      <div className="flex h-80 overflow-hidden rounded-xl border">
        <Page>
          <PageHeader actions={<PageSaveStatus status="error" />}>
            <PageHeaderTitle>Stock</PageHeaderTitle>
          </PageHeader>
          <PageBody layout="bounded">
            <PageTitle
              description="Counted on Monday"
              actions={
                <Button size="sm" variant="outline">
                  Count again
                </Button>
              }
            >
              Harbour Street
            </PageTitle>
            <div
              role="region"
              aria-label="Lines"
              tabIndex={0}
              className="overflow-y-auto rounded-lg border border-border p-3"
            >
              {lines(8)}
            </div>
          </PageBody>
        </Page>
      </div>
    </div>
  )
}
```
