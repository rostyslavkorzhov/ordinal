# Page button

The buttons of a website.

```tsx
import { SiteButton, SiteAction } from "ordinalui/site/button"
```

## Do

- One filled button on a screen, with one quiet one next to it.

## Avoid

- Apps. They use `button`.

## Parts

- `SiteButton`: The button of a page: 44px on a phone, 40px with 14px text from there on. Takes everything `Button` takes.
- `SiteAction`: A button that leads on: its arrow goes a little ahead of the pointer. `size="xl"` is the one for a closing picture. Takes everything `Button` takes.

### SiteAction

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"3xs" \| "2xs" \| "xs" \| "sm" \| "default" \| "lg" \| "xl" \| "icon-3xs" \| "icon-2xs" \| "icon-xs" \| "icon-sm" \| "icon" \| "icon-lg" \| "icon-xl"` | `"default"` | 16, 20, 24, 28, 32, 36 and 44px high. The `icon` sizes are squares of the same height. |

## Samples

### Buttons of a page

A plain one, and one that leads on with an arrow.

```tsx
import { SiteAction, SiteButton } from "ordinalui/site/button"

export function SiteButtonPairExample() {
  return (
    <div className="flex flex-wrap items-center gap-3 p-6">
      <SiteButton>Book a slot</SiteButton>
      <SiteButton variant="secondary">See the prices</SiteButton>
      <SiteAction>See how it works</SiteAction>
      <SiteAction size="xl">Talk to us</SiteAction>
    </div>
  )
}
```
