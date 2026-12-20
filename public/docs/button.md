# Button

Starts an action. One per view is the main one.

```tsx
import { Button } from "ordinalui/button"
```

## Do

- One `default` button per view, the blue one. The other actions are `outline` or `ghost`.
- Start the label with a verb and say what happens: "Send invoice".

## Avoid

- Going somewhere. Use a `link`, or pass `render={<a href="…" />}` when it has to look like a button.
- Showing a value that changes with a click. That is a `chip`, or a `select` with `variant="pill"`.
- Switching it off without a reason people can see.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Enter` `Space` | Runs it. |

## Accessibility

- An icon alone needs an `aria-label`, and a `tooltip` with the same words.
- While `loading`, the button keeps its focus and its label and ignores clicks.

## Parts

- `Button`: Does something. For a link that looks like one, pass `render={<a href="…" />}`. Takes everything `Base UI Button` takes.

### Button

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `color` | `Hue` |  | One of the 18 hues. |
| `loading` | `boolean` |  | Cross-fades the leading icon into a spinner. The label stays, so people still know what they pressed. |
| `press` | `boolean` | `true` | The 1px nudge on press. Turn it off for buttons that act as large cards or rows. |
| `variant` | `"default" \| "outline" \| "subtle" \| "secondary" \| "glass" \| "destructive" \| "ghost" \| "muted" \| "link"` | `"default"` | `default`: The main action. One per view. `outline`: The other actions next to it. `subtle`: A quiet filled button, for toolbars on a white page. `secondary`: Filled in grey. For an action that stands alone but is not the main one. `glass`: See-through with a blur, for pictures and maps. `destructive`: Deletes or ends something. `ghost`: Only a background on hover. For icon buttons and rows of tools. `muted`: Like `ghost`, in grey until the pointer is on it. `link`: Looks like a link, acts like a button. |
| `size` | `"3xs" \| "2xs" \| "xs" \| "sm" \| "default" \| "lg" \| "xl" \| "icon-3xs" \| "icon-2xs" \| "icon-xs" \| "icon-sm" \| "icon" \| "icon-lg" \| "icon-xl"` | `"default"` | 16, 20, 24, 28, 32, 36 and 44px high. The `icon` sizes are squares of the same height. |

## Samples

### Variants

One default button per view. The others step back so the eye finds it.

```tsx
import { Button } from "ordinalui/button"

export function ButtonVariantsExample() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button>Save order</Button>
      <Button variant="outline">Duplicate</Button>
      <Button variant="secondary">Assign</Button>
      <Button variant="subtle">Preview</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="muted">Skip</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="link">Read more</Button>
    </div>
  )
}
```

### Sizes

16, 20, 24, 28, 32, 36 and 44 pixels high. 32 is the default, 28 fits toolbars.

```tsx
import { Button } from "ordinalui/button"

export function ButtonSizesExample() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="3xs" variant="outline">
        3xs
      </Button>
      <Button size="xs" variant="outline">
        Extra small
      </Button>
      <Button size="sm" variant="outline">
        Small
      </Button>
      <Button variant="outline">Default</Button>
      <Button size="lg" variant="outline">
        Large
      </Button>
      <Button size="xl" variant="outline">
        Extra large
      </Button>
    </div>
  )
}
```

### With icons

Mark the icon with `data-icon` and the padding on that side tightens by itself.

```tsx
import {
  Add01Icon,
  ArrowDown01Icon,
  FilterHorizontalIcon,
  MoreHorizontalIcon,
} from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"
import { Kbd, KbdGroup } from "ordinalui/kbd"

export function ButtonIconsExample() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button>
        <Icon data-icon="inline-start" icon={Add01Icon} />
        New order
      </Button>
      <Button variant="outline">
        This week
        <Icon data-icon="inline-end" icon={ArrowDown01Icon} />
      </Button>
      <Button variant="outline" size="icon" aria-label="Filter">
        <Icon icon={FilterHorizontalIcon} />
      </Button>
      <Button variant="muted" size="icon-sm" aria-label="More">
        <Icon icon={MoreHorizontalIcon} />
      </Button>
      <Button variant="ghost">
        Search
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Button>
    </div>
  )
}
```

### As a link

It looks like a button and stays a link: people can open it in a new tab, and screen readers say where they are going. The link of a router works the same way.

```tsx
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"

export function ButtonLinkExample() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button render={<a href="/docs" />}>Read the documentation</Button>
      <Button variant="outline" render={<a href="/docs/components" />}>
        All components
        <Icon flip data-icon="inline-end" icon={ArrowRight01Icon} />
      </Button>
    </div>
  )
}
```

### Colour

Any of the 18 hues, filled, tinted or outlined. Keep it for meaning, not decoration.

```tsx
import { Button } from "ordinalui/button"

export function ButtonColourExample() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button color="emerald">Mark ready</Button>
      <Button color="orange">Call back</Button>
      <Button color="violet" variant="secondary">
        Suggest
      </Button>
      <Button color="rose" variant="secondary">
        Flag
      </Button>
      <Button color="amber" variant="outline">
        Remind
      </Button>
    </div>
  )
}
```

### States

While loading, the icon turns into a spinner, so the button keeps its width. One without an icon gets the spinner in front. Neither can be pressed twice.

```tsx
"use client"

import * as React from "react"
import { Download04Icon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"

export function ButtonStatesExample() {
  const [busy, setBusy] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        loading={busy}
        onClick={() => {
          setBusy(true)
          setTimeout(() => setBusy(false), 1600)
        }}
      >
        <Icon icon={Download04Icon} data-icon="inline-start" />
        Press me
      </Button>
      <Button variant="outline" loading>
        Saving
      </Button>
      <Button disabled>Disabled</Button>
    </div>
  )
}
```
