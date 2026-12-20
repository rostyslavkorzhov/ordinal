"use client"

import * as React from "react"
import { Button as Base } from "@base-ui/react/button"
import { ArrowUp02Icon, Comment01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

/**
 * A conversation about one place in a record or a document. Put it in a popover at that place
 * (`floating={false}`) or let it float in the margin.
 */
function CommentThread({
  className,
  quote,
  floating = true,
  resolved = false,
  onResolvedChange,
  labels = { resolve: "Resolve", reopen: "Reopen", resolved: "Resolved", thread: "Comment thread" },
  children,
  ...props
}: React.ComponentProps<"section"> & {
  /** The words it is about. */
  quote?: React.ReactNode
  floating?: boolean
  /** Says that the thread is done, or offers to open it again. */
  resolved?: boolean
  /** Adds the button that resolves the thread or opens it again. */
  onResolvedChange?: (resolved: boolean) => void
  labels?: Record<"resolve" | "reopen" | "resolved" | "thread", string>
}) {
  return (
    <section
      data-slot="comment-thread"
      data-resolved={resolved || undefined}
      aria-label={labels.thread}
      className={cn(
        "vstack w-80 max-w-full gap-3 text-sm",
        floating && "rounded-xl ground-popover p-3 text-popover-foreground shadow-floating ring-1 ring-popover-border",
        className
      )}
      {...props}
    >
      {(quote || onResolvedChange || resolved) && (
        <div className="hstack min-h-6 gap-2">
          {quote && (
            <blockquote
              data-slot="comment-quote"
              className="take-rest truncate border-s-2 border-note-bar ps-2 small-print"
            >
              {quote}
            </blockquote>
          )}
          {onResolvedChange ? (
            <Button
              variant="muted"
              size={resolved ? "xs" : "icon-xs"}
              aria-label={resolved ? undefined : labels.resolve}
              className="ms-auto"
              onClick={() => onResolvedChange(!resolved)}
            >
              {resolved ? labels.reopen : <Icon icon={Tick02Icon} />}
            </Button>
          ) : (
            resolved && <span className="ms-auto small-print">{labels.resolved}</span>
          )}
        </div>
      )}
      {children}
    </section>
  )
}

/** One remark. `actions` show while the pointer or the focus is on it. */
function Comment({
  className,
  avatar,
  author,
  time,
  dateTime,
  actions,
  children,
  ...props
}: React.ComponentProps<"article"> & {
  avatar: React.ReactNode
  author: React.ReactNode
  time: string
  /** The time in a form machines read: `2026-09-17T09:12`. */
  dateTime?: string
  actions?: React.ReactNode
}) {
  return (
    <article data-slot="comment" className={cn("group/comment relative flex min-w-0 gap-2", className)} {...props}>
      <span className="hstack h-5 shrink-0">{avatar}</span>
      <div className="vstack take-rest gap-0.5">
        <div className="hstack h-5 min-w-0 gap-1.5">
          <span data-slot="comment-author" className="truncate font-medium">
            {author}
          </span>
          <time dateTime={dateTime} className="shrink-0 small-print">
            {time}
          </time>
          {actions && (
            <span
              data-slot="comment-actions"
              className="ms-auto hstack shrink-0 gap-0.5 opacity-0 transition-opacity duration-quick group-focus-within/comment:opacity-100 group-hover/comment:opacity-100 pointer-coarse:opacity-100"
            >
              {actions}
            </span>
          )}
        </div>
        <div data-slot="comment-body" className="wrap-anywhere whitespace-pre-wrap">
          {children}
        </div>
      </div>
    </article>
  )
}

/** The field under a thread. Enter sends, Shift and Enter starts a new line. */
function CommentComposer({
  className,
  onSend,
  placeholder = "Reply…",
  sendLabel = "Send",
  autoFocus,
  ...props
}: Omit<React.ComponentProps<"form">, "onSubmit"> & {
  onSend: (text: string) => void
  placeholder?: string
  /** The name of the button that sends. */
  sendLabel?: string
}) {
  const [text, setText] = React.useState("")
  const ready = text.trim() !== ""
  const send = () => {
    if (!ready) return
    onSend(text.trim())
    setText("")
  }
  return (
    <form
      data-slot="comment-composer"
      className={cn(
        "flex items-end gap-1 rounded-lg border border-input bg-control p-0.75 transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30",
        className
      )}
      onSubmit={(event) => {
        event.preventDefault()
        send()
      }}
      {...props}
    >
      <textarea
        rows={1}
        autoFocus={autoFocus}
        aria-label={placeholder}
        placeholder={placeholder}
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
            event.preventDefault()
            send()
          }
        }}
        className="field-sizing-content max-h-40 min-h-6 take-rest resize-none bare-field px-1.5 py-0.5 text-sm"
      />
      <Button type="submit" size="icon-xs" aria-label={sendLabel} disabled={!ready}>
        <Icon icon={ArrowUp02Icon} />
      </Button>
    </form>
  )
}

/** Marks the words a thread is about. It opens the thread like a button and breaks into lines like the text around it. */
function CommentAnchor({ className, active = false, ...props }: Base.Props & { active?: boolean }) {
  return (
    <Base
      nativeButton={false}
      render={<span />}
      data-slot="comment-anchor"
      data-state={active ? "active" : "idle"}
      className={cn(
        "cursor-pointer rounded-[2px] bg-note-soft box-decoration-clone underline decoration-note/35 decoration-2 underline-offset-3 focus-glow hover:bg-note-selected data-[state=active]:bg-note-selected data-[state=active]:decoration-note/80 print:bg-transparent print:no-underline",
        className
      )}
      {...props}
    />
  )
}

/** Puts a thread on a whole block, such as a table, a picture or a row: a 2px outline that gets stronger. */
function CommentBlock({
  className,
  active = false,
  count,
  label = count === undefined || count === 1 ? "1 comment" : `${count} comments`,
  onOpen,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  active?: boolean
  /** How many comments there are. */
  count?: number
  /** The name of the button with the count. */
  label?: string
  onOpen?: () => void
}) {
  return (
    <div
      data-slot="comment-block"
      data-state={active ? "active" : "idle"}
      className={cn(
        "group/comment-block relative rounded-2xs ring-2 ring-note-soft transition-shadow hover:ring-note-bar data-[state=active]:ring-note-bar print:ring-0",
        className
      )}
      {...props}
    >
      {children}
      {onOpen && (
        <Button
          variant="outline"
          size="xs"
          aria-label={label}
          className="absolute -end-3 -top-5.5 z-10 px-1.5 print:hidden"
          onClick={onOpen}
        >
          <Icon icon={Comment01Icon} />
          {count}
        </Button>
      )}
    </div>
  )
}

const marked = (name: string, ground: string, line: number) => `::highlight(${name}) {
  background-color: var(${ground});
  text-decoration: underline 2px color-mix(in oklab, var(--note) ${line}%, transparent);
  text-underline-offset: 3px;
}`

let coloured = false
/** These two rules are not in the stylesheet, because Next.js warns about `::highlight` in every build. */
function addColours() {
  if (coloured) return
  coloured = true
  const sheet = new CSSStyleSheet()
  sheet.replaceSync(
    marked("comment-thread", "--note-soft", 35) + marked("comment-thread-active", "--note-selected", 80)
  )
  document.adoptedStyleSheets.push(sheet)
}

/**
 * Colours any piece of text without touching the page, for editors that own their HTML. Give it the ranges and
 * the one that is open. Browsers without the highlight API show nothing, so keep another way to the thread.
 */
function useCommentHighlight(ranges: Range[], active?: Range) {
  React.useEffect(() => {
    if (typeof Highlight === "undefined" || !CSS.highlights) return
    addColours()
    CSS.highlights.set("comment-thread", new Highlight(...ranges.filter((range) => range !== active)))
    CSS.highlights.set("comment-thread-active", new Highlight(...(active ? [active] : [])))
    return () => {
      CSS.highlights.delete("comment-thread")
      CSS.highlights.delete("comment-thread-active")
    }
  }, [ranges, active])
}

export { Comment, CommentAnchor, CommentBlock, CommentComposer, CommentThread, useCommentHighlight }
