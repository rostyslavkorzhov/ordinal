# Key

A key or a shortcut.

```tsx
import { Kbd, KbdGroup } from "ordinalui/kbd"
```

## Do

- Show the key of the system people are on: Cmd on a Mac, Ctrl elsewhere.

## Parts

- `Kbd`: One key. Keys read from left to right on every page, also in a group. Takes everything `<kbd>` takes.
- `KbdGroup`: Keys that are pressed together, or one after the other. Takes everything `<kbd>` takes.

### Kbd

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "outline" \| "ghost"` | `"default"` |  |

## Samples

### Keys

In menus, tooltips and help text.

```tsx
import { Kbd, KbdGroup } from "ordinalui/kbd"

export function KbdKeysExample() {
  return (
    <div className="flex items-center gap-4 text-sm text-muted-foreground">
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
      <span>
        Press <Kbd>Esc</Kbd> to close
      </span>
    </div>
  )
}
```
