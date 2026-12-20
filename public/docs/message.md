# Message

One entry of a conversation, from a person or an assistant.

```tsx
import {
  Message,
  MessageGroup,
  MessageAvatar,
  MessageContent,
  MessageHeader,
  MessageFooter,
  MessageActions,
  MessageAction,
} from "ordinalui/message"
```

## Do

- Show the name once for several messages in a row.
- Keep it to four small buttons. Whatever is left belongs into a menu.

## Accessibility

- `MessageActions` appear with the pointer and with the focus. The `label` of a `MessageAction` is its name and its tooltip.

## Parts

- `Message`: One entry of a conversation: a face, and next to it what was said. Takes everything `<div>` takes.
- `MessageGroup`: Entries that belong together. Takes everything `<div>` takes.
- `MessageAvatar`: Stands next to the last line. With a footer below the text it moves up by the height of it. Takes everything `<div>` takes.
- `MessageContent`: Bubbles, files and the lines around them. On your own side they all stand at the end. Takes everything `<div>` takes.
- `MessageHeader`: Who wrote it. Takes everything `<div>` takes.
- `MessageFooter`: When, and whether it was read. Takes everything `<div>` takes.
- `MessageActions`: Small buttons under an answer: copy, rate, try again. They show on hover, or always with `always`. Takes everything `<div>` takes.
- `MessageAction`: One of the `MessageActions`: a button with an icon. `size="icon-xs"` makes it smaller. Takes everything `Button` takes.

### Message

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `align` | `"start" \| "end"` | `"start"` | `end` is your own side. |

### MessageActions

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `always` | `boolean` | `false` |  |

### MessageAction

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "outline" \| "subtle" \| "secondary" \| "glass" \| "destructive" \| "ghost" \| "muted" \| "link"` | `"ghost"` | `default`: The main action. One per view. `outline`: The other actions next to it. `subtle`: A quiet filled button, for toolbars on a white page. `secondary`: Filled in grey. For an action that stands alone but is not the main one. `glass`: See-through with a blur, for pictures and maps. `destructive`: Deletes or ends something. `ghost`: Only a background on hover. For icon buttons and rows of tools. `muted`: Like `ghost`, in grey until the pointer is on it. `link`: Looks like a link, acts like a button. |
| `size` | `"3xs" \| "2xs" \| "xs" \| "sm" \| "default" \| "lg" \| "xl" \| "icon-3xs" \| "icon-2xs" \| "icon-xs" \| "icon-sm" \| "icon" \| "icon-lg" \| "icon-xl"` | `"icon-sm"` | 16, 20, 24, 28, 32, 36 and 44px high. The `icon` sizes are squares of the same height. |
| `label` (required) | `string` |  | What it does. It names the button and shows as a tooltip. |
| `pressed` | `boolean` |  | Stays marked, such as a rating that was given. |

## Samples

### A conversation

People in a bubble, the assistant as plain text with its work folded above.

```tsx
import { Bubble, BubbleContent } from "ordinalui/bubble"
import { ChainOfThought, ChainOfThoughtStep, Response } from "ordinalui/chain-of-thought"
import { Message, MessageContent, MessageGroup } from "ordinalui/message"

export function MessageConversationExample() {
  return (
    <MessageGroup className="max-w-xl">
      <Message align="end">
        <MessageContent>
          <Bubble variant="muted" align="end">
            <BubbleContent>Can we finish the Halden bikes this week?</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message>
        <MessageContent>
          <ChainOfThought title="Checked orders, parts and the calendar" defaultOpen>
            <ChainOfThoughtStep title="Read the open orders" detail="8 orders" />
            <ChainOfThoughtStep title="Counted the chains in stock" detail="5 missing" />
            <ChainOfThoughtStep title="Added up the free bench hours until Friday" detail="18 hours" />
          </ChainOfThought>
          <Response>
            <p>
              <strong>Yes, if the chains arrive by Wednesday.</strong> The work needs 14 hours and 18 are free.
            </p>
            <ul>
              <li>Five chains are missing. An order placed today arrives on Wednesday.</li>
              <li>Tomasz has the most room, so I would give him six of the eight.</li>
            </ul>
          </Response>
        </MessageContent>
      </Message>
    </MessageGroup>
  )
}
```

### Between people

A picture, a name and a time. Without `always` the small buttons appear with the pointer.

```tsx
"use client"

import * as React from "react"
import {
  ArrowReloadHorizontalIcon,
  Copy01Icon,
  ThumbsDownIcon,
  ThumbsUpIcon,
} from "@hugeicons/core-free-icons"
import { Avatar, AvatarFallback } from "ordinalui/avatar"
import { Bubble, BubbleContent } from "ordinalui/bubble"
import { Icon } from "ordinalui/icon"
import {
  Message,
  MessageAction,
  MessageActions,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "ordinalui/message"
import { Text } from "ordinalui/typography"
import { people } from "ordinalui/samples/data"

const [ines, tomasz] = people

export function MessagePeopleExample() {
  const [rating, setRating] = React.useState<"good" | "bad" | undefined>("good")
  return (
    <MessageGroup className="max-w-lg">
      <Message>
        <MessageAvatar>
          <Avatar color={tomasz.color}>
            <AvatarFallback>{tomasz.initials}</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>{tomasz.name}</MessageHeader>
          <Bubble variant="muted">
            <BubbleContent>The chain is worn past the mark. Shall I change the cassette too?</BubbleContent>
          </Bubble>
          <MessageFooter>09:40</MessageFooter>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageAvatar>
          <Avatar color={ines.color} aria-label={ines.name}>
            <AvatarFallback>{ines.initials}</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble align="end">
            <BubbleContent>Yes, they agreed to both.</BubbleContent>
          </Bubble>
          <MessageFooter>09:42, read</MessageFooter>
        </MessageContent>
      </Message>
      <Message>
        <MessageContent>
          <Text>I added a cassette to the order. The new total is €306.</Text>
          <MessageActions always aria-label="This answer">
            <MessageAction label="Copy">
              <Icon icon={Copy01Icon} />
            </MessageAction>
            <MessageAction
              label="Good answer"
              pressed={rating === "good"}
              onClick={() => setRating(rating === "good" ? undefined : "good")}
            >
              <Icon icon={ThumbsUpIcon} />
            </MessageAction>
            <MessageAction
              label="Bad answer"
              pressed={rating === "bad"}
              onClick={() => setRating(rating === "bad" ? undefined : "bad")}
            >
              <Icon icon={ThumbsDownIcon} />
            </MessageAction>
            <MessageAction label="Try again">
              <Icon icon={ArrowReloadHorizontalIcon} />
            </MessageAction>
          </MessageActions>
        </MessageContent>
      </Message>
    </MessageGroup>
  )
}
```
