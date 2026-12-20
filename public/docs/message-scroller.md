# Message scroller

Keeps a conversation at its end while new text arrives, unless you scroll up.

```tsx
import {
  MessageScrollerProvider,
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
} from "ordinalui/message-scroller"
```

## Do

- Put the whole conversation into it, and mark your own messages with `scrollAnchor`.

## Accessibility

- The button that leads back to the end has a name; change it in `children`.

## Parts

- `MessageScrollerProvider`: Holds the place in the conversation. What scrolls it from outside, such as a list of topics, goes into it, too.
- `MessageScroller`: Takes everything `<div>` takes.
- `MessageScrollerViewport`: The box that scrolls. People reach it with the Tab key and scroll it with the arrows. Takes everything `<div>` takes.
- `MessageScrollerContent`: Takes everything `<div>` takes.
- `MessageScrollerItem`: One message. Long conversations stay fast, because the browser only draws what is in view. Takes everything `<div>` takes.
- `MessageScrollerButton`: Leads back to the end, or with `direction="start"` to the beginning. It is only there while there is more. Takes everything `Button` takes.

### MessageScrollerProvider

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `defaultPosition` | `"end" \| "anchor" \| "start"` | `"end"` | Where a conversation opens: at the newest message, at the last one with `scrollAnchor`, or at the beginning. |
| `follow` | `boolean` | `true` | Stay with the newest words while they come in, as long as nobody scrolled up. |
| `peek` | `number` | `64` | How much of the message before stays in view above a message that was scrolled to, in px. |

### MessageScrollerItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `messageId` | `string` | `""` | For `scrollToMessage` and for knowing what is in view. |
| `scrollAnchor` | `boolean` | `false` | Goes to the top when it arrives, and the answer grows below it. For the messages of the reader. |

### MessageScrollerButton

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `direction` | `"start" \| "end"` | `"end"` |  |

## Samples

### Follows the end

Add a few lines, scroll up and add more: the view stays where you are reading.

```tsx
"use client"

import * as React from "react"
import { Bubble, BubbleContent } from "ordinalui/bubble"
import { Button } from "ordinalui/button"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "ordinalui/message-scroller"

export function MessageScrollerFollowExample() {
  const [count, setCount] = React.useState(8)
  return (
    <div className="flex max-w-md flex-col gap-3">
      <div className="h-64 rounded-xl border">
        <MessageScrollerProvider>
          <MessageScroller>
            <MessageScrollerViewport>
              <MessageScrollerContent className="gap-3 p-4">
                {Array.from({ length: count }, (_, i) => (
                  <MessageScrollerItem key={i} className="flex flex-col">
                    <Bubble variant={i % 3 ? "ghost" : "muted"} align={i % 3 ? "start" : "end"}>
                      <BubbleContent>Message {i + 1}</BubbleContent>
                    </Bubble>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      </div>
      <Button variant="outline" size="sm" className="self-start" onClick={() => setCount((n) => n + 1)}>
        Add a message
      </Button>
    </div>
  )
}
```
