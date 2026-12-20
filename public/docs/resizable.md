# Resizable

Panels with a line between them that can be moved.

```tsx
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "ordinalui/resizable"
```

## Do

- Use it for two or three panels that share a screen.
- Give every panel a `minSize`, so that none can vanish.

## Keyboard

| Keys | What they do |
| --- | --- |
| `←` `→` `↑` `↓` | Moves the line. |
| `Home` `End` | As far as it goes. |

## Accessibility

- The handle needs an `aria-label`.

## Parts

- `ResizablePanelGroup`: Panels next to each other, or with `orientation="vertical"` one above the other, that share the room. Takes everything `Group` takes.
- `ResizablePanel`: Takes everything `Panel` takes.
- `ResizableHandle`: The line between two panels. It is 1px wide, the pointer catches it within 4px. The arrow keys move it too. Takes everything `Separator` takes.

### ResizableHandle

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `grip` | `boolean` | `false` | Draws the grip. |

## Samples

### Panels

Drag the line, or focus it and use the arrow keys.

```tsx
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "ordinalui/resizable"

export function ResizablePanelsExample() {
  return (
    <div className="h-48 max-w-2xl rounded-xl border">
      <ResizablePanelGroup>
        <ResizablePanel defaultSize="35%" minSize="20%" className="p-4 text-sm text-muted-foreground">
          List
        </ResizablePanel>
        <ResizableHandle grip />
        <ResizablePanel defaultSize="65%" className="p-4 text-sm text-muted-foreground">
          Record
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
```
