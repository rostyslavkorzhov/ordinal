# Link

Goes somewhere. For an action, use a button.

```tsx
import { Link } from "ordinalui/link"
```

## Do

- Make the link say where it goes: "See the price list", not "here".
- `interactive` is for links outside of a sentence. Inside one, the underline is enough.

## Avoid

- Running an action. That is a `button`.

## Parts

- `Link`: Links in running text are underlined. `color` takes a hue, for a link inside a tinted box. Takes everything `<a>` takes.

### Link

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "subtle" \| "muted" \| "interactive" \| "quiet"` | `"default"` |  |
| `color` | `Hue` |  | One of the 18 hues. |

## Samples

### In text and on its own

Links inside a sentence are underlined; standing alone they need not be.

```tsx
import { Link } from "ordinalui/link"

export function LinkUsesExample() {
  return (
    <div className="flex flex-col gap-3 text-sm">
      <p>
        The order follows the <Link href="#Link">service checklist</Link> and the rates of this year.
      </p>
      <Link href="#Link" variant="muted">
        See all 24 orders
      </Link>
    </div>
  )
}
```

### Looks

Underlined in text, quiet in menus and footers, in a hue inside a tinted box.

```tsx
import { Link } from "ordinalui/link"

export function LinkLooksExample() {
  return (
    <div className="flex flex-col items-start gap-3 text-sm">
      <div className="flex flex-wrap gap-5">
        {(["default", "interactive", "muted", "subtle", "quiet"] as const).map((variant) => (
          <Link key={variant} href="#Link" variant={variant}>
            {variant}
          </Link>
        ))}
      </div>
      <p className="hue-amber rounded-lg bg-hue-soft px-3 py-2 text-hue-soft-foreground">
        The shop closes early on Friday.{" "}
        <Link href="#Link" color="amber">
          See the hours
        </Link>
      </p>
    </div>
  )
}
```
