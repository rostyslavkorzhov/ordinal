# Comment

Notes on a passage or a record, answered and resolved in place.

```tsx
import {
  CommentThread,
  Comment,
  CommentComposer,
  CommentAnchor,
  CommentBlock,
} from "ordinalui/comment"
```

## Do

- Mark the passage a thread belongs to, and link both ways with `useCommentHighlight`.

## Avoid

- Deleting a thread that is done. Resolve it, so it can be opened again.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Enter` | Sends the comment. |
| `Shift Enter` | Starts a new line. |

## Parts

- `CommentThread`: A conversation about one place in a record or a document. Put it in a popover at that place (`floating={false}`) or let it float in the margin. Takes everything `<section>` takes.
- `Comment`: One remark. `actions` show while the pointer or the focus is on it. Takes everything `<article>` takes.
- `CommentComposer`: The field under a thread. Enter sends, Shift and Enter starts a new line. Takes everything `<form>` takes.
- `CommentAnchor`: Marks the words a thread is about. It opens the thread like a button and breaks into lines like the text around it. Takes everything `Base UI Button` takes.
- `CommentBlock`: Puts a thread on a whole block, such as a table, a picture or a row: a 2px outline that gets stronger. Takes everything `<div>` takes.

### CommentThread

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `quote` | `React.ReactNode` |  | The words it is about. |
| `floating` | `boolean` | `true` |  |
| `resolved` | `boolean` | `false` | Says that the thread is done, or offers to open it again. |
| `onResolvedChange` | `(resolved: boolean) => void` |  | Adds the button that resolves the thread or opens it again. |
| `labels` | `Partial<{ resolve, reopen, resolved, thread }>` | `{ resolve: "Resolve", reopen: "Reopen", resolved: "Resolved", thread: "Comment thread" }` | The words inside, for other languages. |

### Comment

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `avatar` (required) | `React.ReactNode` |  |  |
| `author` (required) | `React.ReactNode` |  |  |
| `time` (required) | `string` |  |  |
| `dateTime` | `string` |  | The time in a form machines read: `2026-09-17T09:12`. |
| `actions` | `React.ReactNode` |  |  |

### CommentComposer

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `onSend` (required) | `(text: string) => void` |  |  |
| `placeholder` | `string` | `"Reply…"` |  |
| `sendLabel` | `string` | `"Send"` | The name of the button that sends. |

### CommentAnchor

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `active` | `boolean` | `false` |  |

### CommentBlock

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `active` | `boolean` | `false` |  |
| `count` | `number` |  | How many comments there are. |
| `label` | `string` | `count === undefined \|\| count === 1 ? "1 comment" : `${count} comments`` | The name of the button with the count. |
| `onOpen` | `() => void` |  |  |

## Samples

### Next to the text

The words it is about are marked, and the thread opens beside them.

```tsx
"use client"

import * as React from "react"
import { Avatar, AvatarFallback } from "ordinalui/avatar"
import { Comment, CommentAnchor, CommentComposer, CommentThread } from "ordinalui/comment"
import { Longform } from "ordinalui/typography"
import { people, type Person } from "ordinalui/samples/data"

const [ines, tomasz, , jonas] = people

function Face({ person }: { person: Person }) {
  return (
    <Avatar size="sm" color={person.color}>
      <AvatarFallback>{person.initials}</AvatarFallback>
    </Avatar>
  )
}

export function CommentThreadExample() {
  const [open, setOpen] = React.useState(true)
  const [resolved, setResolved] = React.useState(false)
  const [replies, setReplies] = React.useState<string[]>([])
  return (
    <div className="grid w-full max-w-3xl grid-cols-[minmax(0,1fr)] items-start gap-8 md:grid-cols-[minmax(0,1fr)_20rem]">
      <Longform size="sm">
        <p>
          The school brings its bikes every autumn. Each one gets{" "}
          <CommentAnchor active={open} onClick={() => setOpen(!open)}>
            new pads and a fresh chain
          </CommentAnchor>
          , and a test ride before it goes back. Payment is due two weeks after the last bike.
        </p>
      </Longform>
      {open && (
        <CommentThread quote="new pads and a fresh chain" resolved={resolved} onResolvedChange={setResolved}>
          <Comment avatar={<Face person={ines} />} author={ines.name} time="09:12" dateTime="2026-09-17T09:12">
            Every bike? Last year half of the chains were still fine.
          </Comment>
          <Comment avatar={<Face person={tomasz} />} author={tomasz.name} time="09:40" dateTime="2026-09-17T09:40">
            We can measure them first. That takes a minute per bike.
          </Comment>
          {replies.map((reply, index) => (
            <Comment key={index} avatar={<Face person={jonas} />} author={jonas.name} time="now">
              {reply}
            </Comment>
          ))}
          {!resolved && <CommentComposer onSend={(text) => setReplies([...replies, text])} />}
        </CommentThread>
      )}
    </div>
  )
}
```

### On a whole paragraph or picture

A mark above its corner with the number of comments.

```tsx
"use client"

import * as React from "react"
import { CommentBlock } from "ordinalui/comment"
import { Longform } from "ordinalui/typography"
import { people } from "ordinalui/samples/data"

const [] = people

export function CommentBlocksExample() {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="flex w-full max-w-xl flex-col gap-4 pt-2">
      <CommentBlock count={2} active={open} onOpen={() => setOpen(!open)}>
        <Longform size="sm">
          <p>Payment is due two weeks after the last bike went back. Reminders go out after another week.</p>
        </Longform>
      </CommentBlock>
      <Longform size="sm">
        <p>Either side can end the contract until 30 November, in writing.</p>
      </Longform>
    </div>
  )
}
```
