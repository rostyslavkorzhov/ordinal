import * as React from "react"
import {
  Add01Icon,
  Cancel01Icon,
  File01Icon,
  Image01Icon,
  Package01Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  FileName,
} from "@/components/ui/attachment"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { ChainOfThought, ChainOfThoughtStep, Reasoning, Response } from "@/components/ui/chain-of-thought"
import { Chip, ChipLabel, ChipRemove } from "@/components/ui/chip"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import { Icon } from "@/components/ui/icon"
import { Marker, MarkerContent } from "@/components/ui/marker"
import { Message, MessageContent, MessageGroup } from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import { PromptInput, PromptInputButton } from "@/components/ui/prompt-input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import {
  Thumbnail,
  ThumbnailContent,
  ThumbnailDescription,
  ThumbnailMedia,
  ThumbnailTitle,
} from "@/components/ui/thumbnail"
import { Trace, TraceDescription, TraceIcon, TraceLine, TraceTitle } from "@/components/ui/trace"
import { Hills } from "@/components/samples/hills"

/** What belongs to a message and can be changed is a pill: which shop it is about, or how long the answer may take. */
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

/** The box. Enter sends, Shift and Enter starts a new line. Try it, and paste or drop a file. */
export function PromptInput_Basic() {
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

/** Three places. Under a conversation, in a side panel, and on a page that starts with the question. */
export function PromptInput_Places() {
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

/** States. Ready, sent, writing, failed, read only, disabled. The button at the end always says what it does next. */
export function PromptInput_States() {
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

/** A conversation. People in a bubble, the assistant as plain text with its work folded above. */
export function Message_Conversation() {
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

/** While it works. The title shimmers and counts the seconds, the steps arrive one by one, and the last one is still to come. */
export function ChainOfThought_Working() {
  return (
    <div className="flex flex-col gap-6">
      <ChainOfThought title="Looking through September" working elapsed="12s" defaultOpen>
        <ChainOfThoughtStep title="Read the orders" detail="212 orders" />
        <ChainOfThoughtStep icon={<Icon icon={Search01Icon} />} title="Looked up the prices of August" />
        <ChainOfThoughtStep status="active" title="Comparing with August" description="Work, parts and rental" />
        <ChainOfThoughtStep status="pending" title="Writing the answer" />
      </ChainOfThought>
      <Reasoning title="Thought for 8 seconds">
        The question is about this week, so only orders due by Friday count. Two of them wait for parts.
      </Reasoning>
    </div>
  )
}

/** A file someone sent. The picture, its name and where it came from. */
export function Thumbnail_Files() {
  return (
    <div className="flex flex-wrap gap-3">
      <Thumbnail>
        <ThumbnailMedia>
          <Hills />
        </ThumbnailMedia>
        <ThumbnailContent>
          <ThumbnailTitle>halden-route.jpg</ThumbnailTitle>
          <ThumbnailDescription>Sent by Ines Halden</ThumbnailDescription>
        </ThumbnailContent>
      </Thumbnail>
      <Thumbnail>
        <ThumbnailMedia>
          <Icon icon={File01Icon} />
        </ThumbnailMedia>
        <ThumbnailContent>
          <ThumbnailTitle>Checklist.pdf</ThumbnailTitle>
          <ThumbnailDescription>2 pages</ThumbnailDescription>
        </ThumbnailContent>
      </Thumbnail>
    </div>
  )
}

/** Grounds. Filled in a conversation, a thin line on a page, nothing at all in a list that has its own rows. */
export function Thumbnail_Grounds() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["default", "outline", "ghost"] as const).map((variant) => (
        <Thumbnail key={variant} variant={variant}>
          <ThumbnailMedia>
            <Icon icon={File01Icon} />
          </ThumbnailMedia>
          <ThumbnailContent>
            <ThumbnailTitle>Checklist.pdf</ThumbnailTitle>
            <ThumbnailDescription>2 pages</ThumbnailDescription>
          </ThumbnailContent>
        </Thumbnail>
      ))}
    </div>
  )
}

/** Files in a message. While one uploads, its outline moves. */
export function Attachment_States() {
  return (
    <AttachmentGroup className="flex-wrap">
      <Attachment>
        <AttachmentMedia>
          <Icon icon={File01Icon} />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Checklist.pdf</AttachmentTitle>
          <AttachmentDescription>2 pages</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove">
            <Icon icon={Cancel01Icon} />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Attachment state="uploading">
        <AttachmentMedia>
          <Spinner />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Rear wheel.jpg</AttachmentTitle>
          <AttachmentDescription>Uploading, 60%</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment state="error">
        <AttachmentMedia>
          <Icon icon={Image01Icon} />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Frame.tiff</AttachmentTitle>
          <AttachmentDescription>Too large. The limit is 20 MB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </AttachmentGroup>
  )
}

/** Long names. They give way in the middle, so the kind of file can always be read. */
export function Attachment_Names() {
  return (
    <div className="grid w-full max-w-60 gap-2">
      {[
        "Rear wheel, measured after the second truing.pdf",
        "Invoice from the wholesaler, September.xlsx",
        "Frame.jpg",
      ].map((name) => (
        <Attachment key={name} size="sm" className="w-full flex-nowrap">
          <AttachmentMedia>
            <Icon icon={File01Icon} />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{name}</AttachmentTitle>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label={`Remove ${name}`}>
              <Icon icon={Cancel01Icon} />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      ))}
    </div>
  )
}

/** Names in plain rows. `FileName` works anywhere a file is listed. */
export function Attachment_Rows() {
  return (
    <ul className="grid w-full max-w-64 gap-1.5 text-sm">
      {[
        ["Rear wheel, measured after the second truing.pdf", "240 KB"],
        ["Invoice from the wholesaler, September.xlsx", "18 KB"],
        ["Frame.jpg", "2.1 MB"],
      ].map(([name, size]) => (
        <li key={name} className="flex items-center gap-2">
          <Icon icon={File01Icon} className="size-4 shrink-0 text-muted-foreground" />
          <FileName className="flex-1">{name}</FileName>
          <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{size}</span>
        </li>
      ))}
    </ul>
  )
}

/** Between messages. A day, a change of topic, a person joining. */
export function Marker_Days() {
  return (
    <div className="flex max-w-xl flex-col gap-4">
      <Marker variant="separator">
        <MarkerContent>Today</MarkerContent>
      </Marker>
      <Marker>
        <MarkerContent>Jonas joined the conversation</MarkerContent>
      </Marker>
    </div>
  )
}

/** Tool calls in one line each. For people who want to see what ran. */
export function Trace_Lines() {
  return (
    <Trace className="max-w-md">
      <TraceLine>
        <TraceIcon>
          <Icon icon={Search01Icon} />
        </TraceIcon>
        <TraceTitle>Searched orders</TraceTitle>
        <TraceDescription>8 found</TraceDescription>
      </TraceLine>
      <TraceLine status="running">
        <TraceIcon>
          <Icon icon={Package01Icon} />
        </TraceIcon>
        <TraceTitle>Checking stock</TraceTitle>
      </TraceLine>
    </Trace>
  )
}

const snippet = `const order = await orders.create({
  customer: "Halden Couriers",
  checklist: "touring",
})`

/** Code with a copy button. Line numbers when someone will talk about a line. */
export function CodeBlock_Basic() {
  return (
    <CodeBlock className="max-w-xl">
      <CodeBlockHeader>
        <CodeBlockTitle>create-order.ts</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={snippet} aria-label="Copy the code" />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers>
        {snippet.split("\n").map((line, i) => (
          <CodeBlockLine key={i}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}

/** Looks. Blue or grey for people, an edge where the ground is grey already. */
export function Bubble_Looks() {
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

/** Follows the end. Add a few lines, scroll up and add more: the view stays where you are reading. */
export function MessageScroller_Follow() {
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
