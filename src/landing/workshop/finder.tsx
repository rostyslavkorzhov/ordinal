"use client"

import * as React from "react"
import {
  Add01Icon,
  AiMagicIcon,
  Calendar03Icon,
  InboxIcon,
  KanbanIcon,
  Moon02Icon,
  Sun03Icon,
  UserTime01Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"
import { defaultFilter } from "cmdk"

import { useTheme } from "@/components/theme-provider"
import {
  CommandDialog,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandItemValue,
  CommandList,
} from "@/components/ui/command"
import { Icon } from "@/components/ui/icon"
import { StageMark } from "@/components/samples/order-pills"

import { asks } from "./answers"
import { isOpen } from "./data"
import { useShop } from "./shop"

/** Letters that only happen to stand in the right order are no result. The row for the assistant always is, and the last. */
const rank: typeof defaultFilter = (value, search, keywords) => {
  if (value === "ask") return 1e-9
  const score = defaultFilter(value, search, keywords)
  return score < 0.1 ? 0 : score
}

/** ⌘K, or Search in the sidebar: every page, every order and the things people do most. Anything else goes to the assistant. */
export function Finder() {
  const { finding, setFinding, go, page, setOpen, setDraft, ask, jobs, talks } = useShop()
  const { resolved, setTheme } = useTheme()
  const [text, setText] = React.useState("")
  const unread = talks.filter((talk) => talk.unread).length
  const run = (what: () => void) => () => {
    setFinding(false)
    setText("")
    what()
  }
  return (
    <CommandDialog
      title="Search the workshop"
      description="Search for a page, an order or an action"
      size="lg"
      className="top-(--window-top)"
      filter={rank}
      open={finding}
      onOpenChange={setFinding}
      onOpenChangeComplete={(open) => !open && setText("")}
    >
      <CommandInput placeholder="Search, or ask the assistant…" value={text} onValueChange={setText} />
      <CommandList>
        <CommandGroup heading="Go to">
          <CommandItem current={page === "assistant"} onSelect={run(() => go("assistant"))}>
            <Icon icon={AiMagicIcon} /> Assistant
          </CommandItem>
          <CommandItem current={page === "inbox"} onSelect={run(() => go("inbox"))}>
            <Icon icon={InboxIcon} /> Inbox
            {unread > 0 && <CommandItemValue>{unread} new</CommandItemValue>}
          </CommandItem>
          <CommandItem current={page === "orders"} onSelect={run(() => go("orders", { view: "all" }))}>
            <Icon icon={Wrench01Icon} /> Orders
            <CommandItemValue>{jobs.filter(isOpen).length} open</CommandItemValue>
          </CommandItem>
          <CommandItem current={page === "board"} onSelect={run(() => go("board", { view: "all" }))}>
            <Icon icon={KanbanIcon} /> Board
          </CommandItem>
          <CommandItem current={page === "calendar"} onSelect={run(() => go("calendar"))}>
            <Icon icon={Calendar03Icon} /> Calendar
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading="Actions">
          <CommandItem onSelect={run(() => setDraft({}))}>
            <Icon icon={Add01Icon} /> New order
          </CommandItem>
          <CommandItem onSelect={run(() => ask(asks.ill))}>
            <Icon icon={UserTime01Icon} /> Somebody is ill
          </CommandItem>
          <CommandItem onSelect={run(() => setTheme(resolved === "dark" ? "light" : "dark"))}>
            <Icon icon={resolved === "dark" ? Sun03Icon : Moon02Icon} /> Change to{" "}
            {resolved === "dark" ? "light" : "dark"}
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading="Orders">
          {jobs.map((job) => (
            <CommandItem
              key={job.id}
              value={job.id}
              keywords={[job.title, job.customer, job.person.name]}
              onSelect={run(() => (page === "assistant" ? go("orders", { order: job.id }) : setOpen(job.id)))}
            >
              <span className="centered size-4 shrink-0">
                <StageMark stage={job.stage} />
              </span>
              <span className="truncate">{job.title}</span>
              <CommandItemValue>{job.customer}</CommandItemValue>
            </CommandItem>
          ))}
        </CommandGroup>
        {text.trim() && (
          <CommandGroup>
            <CommandItem value="ask" onSelect={run(() => ask(text.trim()))}>
              <Icon icon={AiMagicIcon} />
              <span className="truncate">Ask the assistant “{text.trim()}”</span>
            </CommandItem>
          </CommandGroup>
        )}
      </CommandList>
    </CommandDialog>
  )
}
