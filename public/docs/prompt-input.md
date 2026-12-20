# Prompt input

The box for writing to an assistant, with files and tools.

```tsx
import { PromptInput, PromptInputButton, PromptFrame } from "ordinalui/prompt-input"
```

## Do

- Set `status` and `onStop`, so that people can always stop an answer.
- Offer a few ways to start with `suggestion`.
- Take files with `onFiles` and show them as `chip` in `attachments`.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Enter` | Sends the message. |
| `Shift Enter` | Starts a new line. |

## Parts

- `PromptInput`: The assistant's box: attachments on top, a field that grows with the text, tools and send below. Enter sends, Shift+Enter starts a new line. What the button at the end does follows the `status`. Takes everything `<form>` takes.
- `PromptInputButton`: A tool in the bar of the box: an icon, or an icon with a word. What can be chosen there is a pill, such as a `Select`. Takes everything `Button` takes.
- `PromptFrame`: A soft frame around the box, for the middle of an empty page. `header` is a line above it, such as a question. Takes everything `<div>` takes.

### PromptInput

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "panel" \| "card"` | `"default"` | `default` stands under a conversation, `panel` in a side panel, `card` in the middle of an empty page. |
| `value` (required) | `string` |  |  |
| `onValueChange` (required) | `(value: string) => void` |  |  |
| `onSubmit` (required) | `(value: string) => void` |  |  |
| `status` | `"ready" \| "submitted" \| "streaming" \| "error"` | `"ready"` | `submitted` waits for the first word, `streaming` writes the answer, `error` offers to send again. |
| `onStop` | `() => void` |  | Turns the send button into a stop button while the assistant is at work. |
| `onFiles` | `(files: File[]) => void` |  | Gets the files that are pasted into the field or dropped on the box. |
| `disabled` | `boolean` | `false` |  |
| `readOnly` | `boolean` | `false` |  |
| `placeholder` | `string` | `"Ask anything…"` |  |
| `label` | `string` | `"Message"` | The name of the field for screen readers. |
| `sendLabel` | `string` | `"Send"` | The names of the button at the end for screen readers. |
| `stopLabel` | `string` | `"Stop"` |  |
| `retryLabel` | `string` | `"Try again"` |  |
| `attachments` | `React.ReactNode` |  | Chips for files and records the message refers to. |
| `tools` | `React.ReactNode` |  | Buttons at the bottom left: `PromptInputButton`. |
| `size` | `"default" \| "lg"` | `"default"` | `lg` is for a page that starts with the question. |

### PromptInputButton

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "outline" \| "subtle" \| "secondary" \| "glass" \| "destructive" \| "ghost" \| "muted" \| "link"` | `"muted"` | `default`: The main action. One per view. `outline`: The other actions next to it. `subtle`: A quiet filled button, for toolbars on a white page. `secondary`: Filled in grey. For an action that stands alone but is not the main one. `glass`: See-through with a blur, for pictures and maps. `destructive`: Deletes or ends something. `ghost`: Only a background on hover. For icon buttons and rows of tools. `muted`: Like `ghost`, in grey until the pointer is on it. `link`: Looks like a link, acts like a button. |

### PromptFrame

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `header` | `React.ReactNode` |  |  |

## Samples

### The box

Enter sends, Shift and Enter starts a new line. Try it, and paste or drop a file.

```tsx
"use client"

import * as React from "react"
import { Add01Icon, File01Icon } from "@hugeicons/core-free-icons"
import { Chip, ChipLabel, ChipRemove } from "ordinalui/chip"
import { Icon } from "ordinalui/icon"
import { PromptInput, PromptInputButton } from "ordinalui/prompt-input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "ordinalui/select"

function Choice({ label, options }: { label: string; options: string[] }) {
  return (
    <Select defaultValue={options[0]}>
      <SelectTrigger variant="pill" aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export function PromptInputBasicExample() {
  const [value, setValue] = React.useState("")
  const [status, setStatus] = React.useState<"ready" | "submitted" | "streaming">("ready")
  const [files, setFiles] = React.useState(["Checklist.pdf"])
  React.useEffect(() => {
    if (status === "ready") return
    const timer = setTimeout(() => setStatus(status === "submitted" ? "streaming" : "ready"), 2000)
    return () => clearTimeout(timer)
  }, [status])
  return (
    <PromptInput
      className="max-w-xl"
      value={value}
      onValueChange={setValue}
      status={status}
      onStop={() => setStatus("ready")}
      onSubmit={() => {
        setValue("")
        setFiles([])
        setStatus("submitted")
      }}
      onFiles={(added) => setFiles([...files, ...added.map((file) => file.name)])}
      placeholder="Ask about an order, a part or a customer…"
      attachments={
        files.length > 0 &&
        files.map((file) => (
          <Chip key={file}>
            <Icon data-icon="inline-start" icon={File01Icon} />
            <ChipLabel>{file}</ChipLabel>
            <ChipRemove onClick={() => setFiles(files.filter((other) => other !== file))} />
          </Chip>
        ))
      }
      tools={
        <>
          <PromptInputButton aria-label="Attach">
            <Icon icon={Add01Icon} />
          </PromptInputButton>
          <Choice label="Shop" options={["Both shops", "Harbour Street", "Mill Lane"]} />
        </>
      }
    />
  )
}
```

### Three places

Under a conversation, in a side panel, and on a page that starts with the question.

```tsx
"use client"

import * as React from "react"
import { Add01Icon } from "@hugeicons/core-free-icons"
import { Icon } from "ordinalui/icon"
import { PromptInput, PromptInputButton } from "ordinalui/prompt-input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "ordinalui/select"

function Choice({ label, options }: { label: string; options: string[] }) {
  return (
    <Select defaultValue={options[0]}>
      <SelectTrigger variant="pill" aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export function PromptInputPlacesExample() {
  const [value, setValue] = React.useState("")
  return (
    <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] items-start gap-6">
      {(["default", "panel", "card"] as const).map((variant) => (
        <PromptInput
          key={variant}
          variant={variant}
          value={value}
          onValueChange={setValue}
          onSubmit={() => setValue("")}
          placeholder="Ask anything…"
          tools={
            <>
              <PromptInputButton aria-label="Attach">
                <Icon icon={Add01Icon} />
              </PromptInputButton>
              <Choice label="Answer" options={["Auto", "Fast", "Thorough"]} />
            </>
          }
        />
      ))}
    </div>
  )
}
```

### States

Ready, sent, writing, failed, read only, disabled. The button at the end always says what it does next.

```tsx
"use client"

import { PromptInput } from "ordinalui/prompt-input"

export function PromptInputStatesExample() {
  const states = [
    ["Ready", { value: "Which orders are late?" }],
    ["Sent, no answer yet", { status: "submitted", value: "" }],
    ["Writing the answer", { status: "streaming", value: "" }],
    ["Failed", { status: "error", value: "Which orders are late?" }],
    ["Read only", { readOnly: true, value: "This conversation is closed." }],
    ["Disabled", { disabled: true, value: "" }],
  ] as const
  return (
    <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {states.map(([name, state]) => (
        <div key={name} className="flex flex-col gap-2">
          <span className="text-xs text-muted-foreground">{name}</span>
          <PromptInput
            variant="panel"
            label={name}
            onValueChange={() => {}}
            onSubmit={() => {}}
            onStop={() => {}}
            {...state}
          />
        </div>
      ))}
    </div>
  )
}
```
