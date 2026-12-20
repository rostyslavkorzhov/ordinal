"use client"

import * as React from "react"
import {
  Add01Icon,
  ArrowReloadHorizontalIcon,
  Copy01Icon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons"

import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { ChainOfThought, ChainOfThoughtStep, Response } from "@/components/ui/chain-of-thought"
import { Chip, ChipLabel, ChipRemove } from "@/components/ui/chip"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Icon } from "@/components/ui/icon"
import { Mention, MentionLabel } from "@/components/ui/mention"
import { Message, MessageAction, MessageActions, MessageContent } from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import { Page, PageHeader, PageHeaderTitle } from "@/components/ui/page"
import { PromptInput, PromptInputButton } from "@/components/ui/prompt-input"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Suggestion, Suggestions } from "@/components/ui/suggestion"
import { StageMark } from "@/components/samples/order-pills"
import { useCopy } from "@/hooks/use-copy"

import { starters, word } from "./answers"
import { TurnCard } from "./cards"
import { few, first, isLate, isOpen, me, today } from "./data"
import { useShop, type Turn } from "./shop"

/** Asks about the orders, the calendar and the letters, and gets answers that can be acted on. */
export default function Assistant() {
  const { turns, forget } = useShop()
  return (
    <Page>
      <PageHeader
        actions={
          turns.length > 0 && (
            <Button variant="muted" size="sm" onClick={forget}>
              <Icon data-icon="inline-start" icon={Add01Icon} /> New chat
            </Button>
          )
        }
      >
        <SidebarTrigger className="md:hidden" />
        <PageHeaderTitle>Assistant</PageHeaderTitle>
      </PageHeader>
      {turns.length > 0 ? <Conversation /> : <Start />}
    </Page>
  )
}

/** The empty page: what is on today, the box, and four ways to begin. */
function Start() {
  const { jobs, talks, ask } = useShop()
  const late = jobs.filter(isLate).length
  const now = jobs.filter((job) => isOpen(job) && job.due === today).length
  const wait = talks.filter((talk) => talk.unread).length
  const news = [
    ...(late ? [`${few(late)} ${late === 1 ? "is" : "are"} late`] : []),
    ...(now ? [`${late ? word(now) : few(now)} ${now === 1 ? "is" : "are"} due today`] : []),
    ...(wait ? [`${few(wait, "letter")} ${wait === 1 ? "is" : "are"} new`] : []),
  ].map((one, at) => (at ? one[0].toLowerCase() + one.slice(1) : one))
  const said =
    news.length > 1 ? `${news.slice(0, -1).join(", ")} and ${news.at(-1)}` : (news[0] ?? "Everything is done for today")
  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto vstack min-h-full w-full max-w-2xl justify-center gap-6 px-4 py-8">
        <div>
          <h2 className="text-2xl font-semibold">Good morning, {first(me.name)}</h2>
          <p className="mt-1 text-muted-foreground">{said}.</p>
        </div>
        <Ask variant="card" size="lg" />
        <Suggestions layout="cards" className="grid-cols-2">
          {starters.map(({ icon, text, hint }) => (
            <Suggestion
              key={text}
              icon={<Icon icon={icon} className="size-5 text-muted-foreground" />}
              description={hint}
              className="gap-3 max-sm:p-3 max-sm:[&_span]:text-sm"
              onClick={() => ask(text)}
            >
              {text}
            </Suggestion>
          ))}
        </Suggestions>
      </div>
    </div>
  )
}

/** The box. An order can be attached, and then the question is about that one. */
function Ask({
  stop,
  ...props
}: { stop?: () => void } & Pick<React.ComponentProps<typeof PromptInput>, "variant" | "size" | "ref">) {
  const { jobs, ask, turns } = useShop()
  const [text, setText] = React.useState("")
  const [about, setAbout] = React.useState<string[]>([])
  const state = turns.at(-1)?.state
  return (
    <PromptInput
      value={text}
      onValueChange={setText}
      status={state === "working" ? "submitted" : state === "writing" ? "streaming" : "ready"}
      onStop={stop}
      onSubmit={(value) => {
        ask(value, about)
        setText("")
        setAbout([])
      }}
      placeholder={about.length ? "What about this order?" : "Ask about an order, a person or a day…"}
      attachments={
        about.length > 0 &&
        about.map((id) => (
          <Chip key={id}>
            <StageMark stage={jobs.find((job) => job.id === id)?.stage ?? "done"} />
            <ChipLabel>{id}</ChipLabel>
            <ChipRemove aria-label={`Remove ${id}`} onClick={() => setAbout(about.filter((one) => one !== id))} />
          </Chip>
        ))
      }
      tools={
        <DropdownMenu>
          <DropdownMenuTrigger render={<PromptInputButton aria-label="Attach an order" />}>
            <Icon icon={Add01Icon} />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="max-h-64 max-w-72">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Attach an order</DropdownMenuLabel>
              {jobs
                .filter((job) => isOpen(job) && !about.includes(job.id))
                .map(({ id, title, stage }) => (
                  <DropdownMenuItem key={id} onClick={() => setAbout([...about, id])}>
                    <StageMark stage={stage} />
                    <span className="truncate">{title}</span>
                  </DropdownMenuItem>
                ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      }
      {...props}
    />
  )
}

function Conversation() {
  const { turns, ask, patchTurn } = useShop()
  const last = turns.at(-1)!
  /** How far the answer has been written that is being written now. */
  const said = React.useRef(0)
  const box = React.useRef<HTMLFormElement>(null)
  const busy = last.state === "working" || last.state === "writing"
  // Whoever has just asked goes on typing here. On a phone that would bring up the keyboard.
  React.useEffect(() => {
    if (busy && matchMedia("(pointer: fine)").matches)
      box.current?.querySelector("textarea")?.focus({ preventScroll: true })
  }, [busy])
  return (
    <>
      {/* The question stays at the top, so that people read the answer from its first word. */}
      <MessageScrollerProvider defaultPosition="anchor" peek={32}>
        <MessageScroller className="min-h-0 flex-1">
          <MessageScrollerViewport>
            <MessageScrollerContent className="mx-auto w-full max-w-2xl gap-5 px-4 py-5">
              {turns.map((turn) => (
                <React.Fragment key={turn.id}>
                  <MessageScrollerItem scrollAnchor messageId={`ask-${turn.id}`}>
                    <Question turn={turn} />
                  </MessageScrollerItem>
                  <MessageScrollerItem messageId={`answer-${turn.id}`}>
                    <Answer turn={turn} said={said} />
                    {turn === last && turn.state === "done" && (
                      <Suggestions
                        layout="list"
                        className="mt-3 animate-in duration-medium fade-in motion-reduce:animate-none"
                      >
                        {turn.answer.next.map((text) => (
                          <Suggestion key={text} onClick={() => ask(text)}>
                            {text}
                          </Suggestion>
                        ))}
                      </Suggestions>
                    )}
                  </MessageScrollerItem>
                </React.Fragment>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
      <div className="mx-auto w-full max-w-2xl shrink-0 px-4 pb-4">
        <Ask
          ref={box}
          stop={
            busy
              ? () => patchTurn(last.id, { state: "stopped", said: last.state === "writing" ? said.current : 0 })
              : undefined
          }
        />
      </div>
    </>
  )
}

function Question({ turn: { ask, about } }: { turn: Turn }) {
  const { job, setOpen } = useShop()
  return (
    <Message align="end">
      <MessageContent>
        {about.map((id) => {
          const order = job(id)
          if (!order) return null
          return (
            <Chip key={id} render={<button type="button" onClick={() => setOpen(id)} />}>
              <StageMark stage={order.stage} />
              <ChipLabel>{order.title}</ChipLabel>
            </Chip>
          )
        })}
        <Bubble variant="muted" align="end">
          <BubbleContent>{ask}</BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  )
}

/** First the steps, one by one with what they found. Then they fold away, the words come, and what can be done with them. */
function Answer({ turn, said }: { turn: Turn; said: React.RefObject<number> }) {
  const { patchTurn, again } = useShop()
  const { steps, working, worked, text } = turn.answer
  const plain = text.replaceAll("**", "")
  const [unfolded, setUnfolded] = React.useState(false)
  const [rating, setRating] = React.useState<"good" | "bad">()
  const [copied, copy] = useCopy()
  const [written, setWritten] = React.useState(0)
  const atWork = turn.state === "working"
  const writing = turn.state === "writing"

  React.useEffect(() => {
    if (!writing) return
    const timer = setTimeout(() => {
      const next = plain.indexOf(" ", written + 1)
      const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches
      if (next < 0 || quiet) {
        patchTurn(turn.id, { state: "done" })
        setWritten(0)
      } else setWritten(next)
      said.current = next
    }, 28)
    return () => clearTimeout(timer)
  })

  const stopped = turn.state === "stopped"
  /** It was stopped before it had said a word. */
  const silent = stopped && !turn.said
  const upTo = writing ? written : stopped ? (turn.said ?? 0) : atWork ? 0 : plain.length
  return (
    <Message>
      <MessageContent className="w-full">
        {steps.length > 0 && !silent && (
          <ChainOfThought
            working={atWork}
            title={atWork ? working : worked}
            open={atWork || unfolded}
            onOpenChange={setUnfolded}
          >
            {steps.slice(0, turn.step + 1).map(({ icon, title, detail }, at) => {
              const done = at < turn.step
              return (
                <ChainOfThoughtStep
                  key={title}
                  icon={<Icon icon={icon} />}
                  status={done ? "done" : "active"}
                  title={title}
                  detail={done && detail}
                />
              )
            })}
          </ChainOfThought>
        )}
        {upTo > 0 && (
          <Response streaming={writing}>
            <p>
              <Words text={text} upTo={upTo} />
            </p>
          </Response>
        )}
        {stopped && <p className="small-print">Stopped</p>}
        {turn.state === "done" && <TurnCard turn={turn} />}
        {(turn.state === "done" || stopped) && (
          <MessageActions always aria-label="This answer">
            {!silent && (
              <>
                <MessageAction label={copied ? "Copied" : "Copy"} onClick={() => void copy(plain)}>
                  <Icon icon={copied ? Tick02Icon : Copy01Icon} />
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
              </>
            )}
            <MessageAction label="Try again" onClick={() => again(turn)}>
              <Icon icon={ArrowReloadHorizontalIcon} />
            </MessageAction>
          </MessageActions>
        )}
      </MessageContent>
    </Message>
  )
}

/** The first so many letters of an answer. Two stars make words strong, and the number of an order opens it. */
function Words({ text, upTo }: { text: string; upTo: number }) {
  const { job, setOpen } = useShop()
  const parts = text.split(/(\*\*.+?\*\*|WO-\d{4})/)
  const from = (at: number) => parts.slice(0, at).join("").replaceAll("**", "").length
  return parts.map((part, at) => {
    const strong = part.startsWith("**")
    const plain = part.replaceAll("**", "")
    const shown = plain.slice(0, Math.max(0, upTo - from(at)))
    if (!shown) return null
    if (strong) return <strong key={at}>{shown}</strong>
    const order = job(part)
    if (!order) return <React.Fragment key={at}>{shown}</React.Fragment>
    return (
      <Mention key={at} render={<button type="button" onClick={() => setOpen(order.id)} />}>
        <StageMark stage={order.stage} />
        <MentionLabel>{order.id}</MentionLabel>
      </Mention>
    )
  })
}
