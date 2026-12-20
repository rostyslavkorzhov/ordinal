"use client"

import * as React from "react"
import { AiMagicIcon, ArrowLeft02Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { CardSuggestion } from "@/components/ui/card"
import { Chip, ChipLabel } from "@/components/ui/chip"
import { Dot } from "@/components/ui/dot"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Icon } from "@/components/ui/icon"
import { Marker, MarkerContent } from "@/components/ui/marker"
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageHeader } from "@/components/ui/message"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Face, StageMark } from "@/components/samples/order-pills"
import { cn } from "@/lib/utils"

import { letterTo, matters, tones, type Tone } from "./answers"
import { CustomerFace } from "./customer-face"
import { greeting, isOpen, me, type Talk } from "./data"
import { useShop } from "./shop"

/** What customers write. Next to every conversation stand the orders it is about. */
export default function Inbox() {
  const { talks, talk, read } = useShop()
  const list = talks.filter((one) => !one.put)
  const open = list.find((one) => one.customer === talk)
  // What is in view has been read.
  React.useEffect(() => {
    if (open?.unread) read(open.customer)
  })
  return (
    <Page>
      <div className="grid min-h-0 flex-1 md:grid-cols-[17rem_minmax(0,1fr)]">
        <div className={cn("vstack min-h-0 min-w-0 border-border md:border-e", open && "max-md:hidden")}>
          <PageHeader>
            <SidebarTrigger className="md:hidden" />
            <PageHeaderTitle>Inbox</PageHeaderTitle>
          </PageHeader>
          <ul className="vstack gap-px overflow-y-auto p-2">
            {list.map((one) => {
              const { customer, letters, draft, typing, unread } = one
              const last = letters.at(-1)
              return (
                <li key={customer}>
                  <button
                    type="button"
                    aria-current={customer === talk || undefined}
                    onClick={() => read(customer)}
                    className="flex w-full cursor-pointer gap-2.5 row-ground px-2.5 py-2.5 text-start text-sm focus-line"
                  >
                    <CustomerFace talk={one} aria-hidden />
                    <span className="take-rest">
                      <span className="hstack gap-1.5">
                        <span className="take-rest truncate font-medium">{customer}</span>
                        {unread && <Dot color="blue" role="img" aria-label="New" />}
                        <span className="text-xs text-muted-foreground">
                          {last?.day === "Today" ? last.time : last?.day}
                        </span>
                      </span>
                      <span className={cn("block truncate", unread ? "text-foreground" : "text-muted-foreground")}>
                        {typing ? (
                          <span className="shimmer">Writing…</span>
                        ) : draft ? (
                          `Draft: ${draft}`
                        ) : (
                          `${last?.from ? "You: " : ""}${last?.text ?? "No letters yet"}`
                        )}
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
        {open ? (
          <Thread key={open.customer} talk={open} />
        ) : (
          <Empty className="max-md:hidden">
            <EmptyHeader>
              <EmptyMedia>
                <Icon icon={Tick02Icon} />
              </EmptyMedia>
              <EmptyTitle>All answered</EmptyTitle>
              <EmptyDescription>What customers write next shows up here.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </div>
    </Page>
  )
}

function Thread({ talk }: { talk: Talk }) {
  const { jobs, open, setOpen, setTalk, putAway, setDraft } = useShop()
  const { customer, letters, typing, wish } = talk
  const own = jobs.filter((job) => job.customer === customer)
  const answered = letters.findLastIndex((letter) => !letter.from)
  return (
    <div className="vstack min-h-0 min-w-0">
      <PageHeader
        actions={
          <Button variant="muted" size="sm" onClick={() => putAway(customer)}>
            <Icon data-icon="inline-start" icon={Tick02Icon} /> Done
          </Button>
        }
      >
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Back to the inbox"
          className="md:hidden"
          onClick={() => setTalk(null)}
        >
          <Icon icon={ArrowLeft02Icon} flip />
        </Button>
        <PageHeaderTitle aria-level={2}>{customer}</PageHeaderTitle>
      </PageHeader>
      {own.length > 0 && (
        <div className="flex shrink-0 flex-wrap gap-1.5 px-4 pt-3">
          {own.map(({ id, title, stage }) => (
            <Chip
              key={id}
              variant="outline"
              render={
                <button
                  type="button"
                  aria-pressed={id === open}
                  onClick={() => setOpen(id === open ? undefined : id)}
                />
              }
            >
              <StageMark stage={stage} />
              <ChipLabel>{title}</ChipLabel>
            </Chip>
          ))}
        </div>
      )}
      <MessageScrollerProvider>
        <MessageScroller className="min-h-0 flex-1">
          <MessageScrollerViewport>
            <MessageScrollerContent className="gap-4 p-4">
              {letters.map(({ from, day, time, text }, at) => (
                <React.Fragment key={at}>
                  {day !== letters[at - 1]?.day && (
                    <MessageScrollerItem className="vstack">
                      <Marker className="justify-center">
                        <MarkerContent>{day}</MarkerContent>
                      </Marker>
                    </MessageScrollerItem>
                  )}
                  <MessageScrollerItem>
                    <Message align={from ? "end" : "start"}>
                      <MessageAvatar>
                        {from ? <Face person={from} size="default" /> : <CustomerFace talk={talk} />}
                      </MessageAvatar>
                      <MessageContent>
                        {from && from.id !== me.id && <MessageHeader>{from.name}</MessageHeader>}
                        <Bubble variant={from ? "secondary" : "muted"} align={from ? "end" : "start"}>
                          <BubbleContent className="whitespace-pre-line">{text}</BubbleContent>
                        </Bubble>
                        <MessageFooter>
                          {time}
                          {from && (typing || at < answered) && ", read"}
                        </MessageFooter>
                      </MessageContent>
                    </Message>
                  </MessageScrollerItem>
                </React.Fragment>
              ))}
              {wish && !own.some(isOpen) && (
                <MessageScrollerItem>
                  <CardSuggestion
                    className="ms-10 max-w-80"
                    icon={<Icon icon={AiMagicIcon} className="size-4 text-muted-foreground" />}
                    tagline="Suggested"
                    title={wish}
                    description={`${greeting(talk)} has no open order. The title comes from the letter.`}
                  >
                    <Button size="sm" onClick={() => setDraft({ title: wish, customer })}>
                      Make an order
                    </Button>
                  </CardSuggestion>
                </MessageScrollerItem>
              )}
              {typing && (
                <MessageScrollerItem>
                  <p role="status" className="ms-10 shimmer small-print">
                    {greeting(talk)} is writing…
                  </p>
                </MessageScrollerItem>
              )}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
      <div className="shrink-0 px-4 pb-4">
        <Reply talk={talk} />
      </div>
    </div>
  )
}

/** The field for the answer. The assistant can write the first version, word by word, and the rest is up to people. */
function Reply({ talk }: { talk: Talk }) {
  const { jobs, talks, send, keepDraft } = useShop()
  const { customer, draft } = talk
  const [tone, setTone] = React.useState<Tone>("Friendly")
  /** How far the assistant has come. The whole letter is there already, in case somebody goes to another page. */
  const [written, setWritten] = React.useState<number>()
  const writing = written !== undefined

  const compose = (next: Tone) => {
    setTone(next)
    keepDraft(customer, letterTo(talk, matters(customer, jobs, talks))[next])
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setWritten(0)
  }
  React.useEffect(() => {
    if (written === undefined) return
    const timer = setTimeout(() => {
      const next = draft.slice(written + 1).search(/\s/)
      setWritten(next < 0 ? undefined : written + 1 + next)
    }, 28)
    return () => clearTimeout(timer)
  }, [written, draft])

  return (
    <PromptInput
      value={writing ? draft.slice(0, written) : draft}
      onValueChange={(text) => keepDraft(customer, text)}
      readOnly={writing}
      status={writing ? "streaming" : "ready"}
      onStop={() => {
        keepDraft(customer, draft.slice(0, written))
        setWritten(undefined)
      }}
      onSubmit={(text) => send(customer, text.trim())}
      label={`Answer to ${customer}`}
      placeholder={`Write to ${greeting(talk)}…`}
      tools={
        <>
          <PromptInputButton disabled={writing} onClick={() => compose(tone)}>
            <Icon data-icon="inline-start" icon={AiMagicIcon} /> Draft a reply
          </PromptInputButton>
          <Select value={tone} onValueChange={(next) => (draft ? compose(next as Tone) : setTone(next as Tone))}>
            <SelectTrigger variant="pill" aria-label="Tone" disabled={writing}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {tones.map((name) => (
                <SelectItem key={name} value={name}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      }
    />
  )
}
