# Bubble

The coloured shape around what somebody wrote.

```tsx
import { BubbleGroup, Bubble, BubbleContent, BubbleReactions } from "ordinalui/bubble"
```

## Do

- Between people, your own side is at the end and blue, everybody else is at the start and grey.
- With an assistant, your own side is grey and the answer has no bubble. Nothing then competes with the text.

## Avoid

- Long answers in a bubble. `ghost` gives them the full width.

## Parts

- `BubbleGroup`: Bubbles of one person, close together. Takes everything `<div>` takes.
- `Bubble`: One message. At most four fifths of the width, so that it is always clear which side it belongs to. Takes everything `<div>` takes.
- `BubbleContent`: The bubble itself. With `render` it is a link or a button, and answers to the pointer. Takes everything `<div>` takes.
- `BubbleReactions`: Small signs that hang on a corner of the bubble, three quarters outside. Takes everything `<div>` takes.

### Bubble

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "secondary" \| "muted" \| "outline" \| "ghost" \| "destructive"` | `"default"` | `default`: What you wrote. `secondary`: What you wrote, when a strong colour would shout. `muted`: What others wrote. `ghost`: Text without a bubble, for long answers. |
| `align` | `"start" \| "end"` | `"start"` | `end` is your own side. |

### BubbleReactions

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `side` | `"top" \| "bottom"` | `"bottom"` | Above or under the bubble. |
| `align` | `"start" \| "end"` | `"end"` | The corner the reactions hang on. |

## Samples

### Looks

Blue or grey for people, an edge where the ground is grey already.

```tsx
import { Bubble, BubbleContent } from "ordinalui/bubble"

export function BubbleLooksExample() {
  return (
    <div className="flex max-w-sm flex-col gap-3">
      {(["default", "secondary", "muted", "outline"] as const).map((variant, i) => (
        <Bubble key={variant} variant={variant} align={i % 2 ? "start" : "end"}>
          <BubbleContent>
            {
              [
                "The chain came today.",
                "Good, then I start with the cargo bike.",
                "Which one first?",
                "The blue one. It is due on Friday.",
              ][i]
            }
          </BubbleContent>
        </Bubble>
      ))}
    </div>
  )
}
```

### Several in a row, and answers without words

The reaction sits on the edge of the bubble.

```tsx
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "ordinalui/bubble"

export function BubbleReactionsExample() {
  return (
    <BubbleGroup className="max-w-sm">
      <Bubble variant="muted">
        <BubbleContent>All 14 school bikes are done.</BubbleContent>
      </Bubble>
      <Bubble variant="muted">
        <BubbleContent>The van can come tomorrow at eight.</BubbleContent>
        <BubbleReactions aria-label="Reactions">
          <span role="img" aria-label="Thumbs up, two people">
            👍 2
          </span>
        </BubbleReactions>
      </Bubble>
    </BubbleGroup>
  )
}
```
