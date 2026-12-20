# Icon

Draws a Hugeicon at the size its container asks for.

```tsx
import { Icon } from "ordinalui/icon"
```

## Do

- Let the container set the size (`icons-14`, `icons-16`). The stroke follows.
- Set `flip` on arrows that point forward or back.

## Avoid

- An icon people have to guess. Add the word.

## Accessibility

- Icons are hidden from screen readers. The name belongs to the button around it.

## Parts

- `Icon`: Draws one Hugeicons icon. It is 16px unless the control around it, or a `size-*` class, says otherwise. The stroke thickens as the icon shrinks, so every icon on screen carries the same weight. `flip` mirrors it on pages that read from right to left: for arrows and everything else that points along the line. The sizing rules hang on `data-glyph`, so a component can give the icon its own `data-slot`. Takes everything `HugeiconsIcon` takes.

### Icon

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `flip` | `boolean` | `false` |  |

## Samples

### Sizes

The stroke gets thicker as the icon gets smaller, so all of them look equally dark.

```tsx
import { Calendar03Icon, Settings01Icon, Wrench01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { cn } from "ordinalui/lib/utils"

export function IconsSizesExample() {
  return (
    <div className="flex flex-wrap items-end gap-8">
      {(
        [
          ["icons-10", 10],
          ["icons-12", 12],
          ["icons-14", 14],
          ["icons-16", 16],
          ["icons-20", 20],
          ["icons-24", 24],
        ] as const
      ).map(([className, size]) => (
        <div key={size} className={cn("flex flex-col items-center gap-2", className)}>
          <span className="flex gap-2">
            <Icon icon={Settings01Icon} />
            <Icon icon={Calendar03Icon} />
            <Icon icon={Wrench01Icon} />
          </span>
          <span className="text-xs text-muted-foreground">{size}</span>
        </div>
      ))}
    </div>
  )
}
```

### The set

Hugeicons, outlined. These are the ones the components use; the library has thousands more.

```tsx
import {
  Add01Icon,
  ArrowDown01Icon,
  ArrowRight01Icon,
  ArrowUpDownIcon,
  Calendar03Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Copy01Icon,
  Delete02Icon,
  Download04Icon,
  FilterHorizontalIcon,
  Folder01Icon,
  Home03Icon,
  InboxIcon,
  Link01Icon,
  Mail01Icon,
  MoreHorizontalIcon,
  Package01Icon,
  PencilEdit02Icon,
  PinIcon,
  Search01Icon,
  Settings01Icon,
  Share08Icon,
  Tick02Icon,
  UserIcon,
  UserMultiple02Icon,
} from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"

const common = {
  Add01Icon,
  ArrowDown01Icon,
  ArrowRight01Icon,
  ArrowUpDownIcon,
  Calendar03Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Copy01Icon,
  Delete02Icon,
  Download04Icon,
  FilterHorizontalIcon,
  Folder01Icon,
  Home03Icon,
  InboxIcon,
  Link01Icon,
  Mail01Icon,
  MoreHorizontalIcon,
  Package01Icon,
  PencilEdit02Icon,
  PinIcon,
  Search01Icon,
  Settings01Icon,
  Share08Icon,
  Tick02Icon,
  UserIcon,
  UserMultiple02Icon,
}

export function IconsSetExample() {
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(10.5rem,1fr))] gap-x-4 gap-y-3">
      {Object.entries(common).map(([name, icon]) => (
        <li key={name} className="flex min-w-0 items-center gap-2.5">
          <Icon icon={icon} />
          <span className="truncate font-mono text-2xs text-muted-foreground">{name.replace("Icon", "")}</span>
        </li>
      ))}
    </ul>
  )
}
```

### Directions

`flip` mirrors an icon that points along the line of text. Icons of things, such as a wrench, never turn.

```tsx
import { ArrowRight01Icon, Wrench01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { Input } from "ordinalui/input"

export function IconsDirectionExample() {
  return (
    <div className="flex icons-16 flex-wrap items-center gap-8 text-sm">
      {(["ltr", "rtl"] as const).map((dir) => (
        <div key={dir} dir={dir} className="flex items-center gap-3">
          <Icon icon={Wrench01Icon} />
          <Input
            readOnly
            size="sm"
            value={dir === "ltr" ? "Next step" : "الخطوة التالية"}
            aria-label={dir}
            className="w-32"
          />
          <Icon flip icon={ArrowRight01Icon} />
        </div>
      ))}
    </div>
  )
}
```
