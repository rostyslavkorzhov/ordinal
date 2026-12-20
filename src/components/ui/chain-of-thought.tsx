"use client"

import * as React from "react"
import { Collapsible as Base } from "@base-ui/react/collapsible"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { ArrowDown01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { CollapsibleContent } from "@/components/ui/collapsible"
import { Icon } from "@/components/ui/icon"
import { Longform } from "@/components/ui/typography"
import { useKeyboardScroll } from "@/hooks/use-keyboard-scroll"
import { cn } from "@/lib/utils"

const trigger =
  "group/thought-trigger icons-16 hstack h-7 max-w-full cursor-pointer gap-2 rounded-sm text-sm text-muted-foreground transition-colors duration-quick ease-smooth-out focus-glow hover:text-foreground"

const chevron = (
  <Icon
    icon={ArrowDown01Icon}
    className="-rotate-90 transition-transform duration-fast ease-in-out group-data-panel-open/thought-trigger:rotate-0 rtl:rotate-90"
  />
)

/** Each line rises 4px out of a blur. With `--arrive-delay` several of them follow each other. */
const arrive =
  "animate-in duration-medium ease-smooth-out fill-mode-backwards blur-in-8 fade-in slide-in-from-bottom-1 [animation-delay:var(--arrive-delay,0ms)] motion-reduce:animate-none"

/** What an assistant did before it answered. `working` makes the title shimmer. */
function ChainOfThought({
  className,
  title,
  working = false,
  elapsed,
  children,
  ...props
}: Omit<Base.Root.Props, "className" | "title"> & {
  className?: string
  title: React.ReactNode
  working?: boolean
  /** The time so far, next to the title while it works, such as "12s". */
  elapsed?: string
}) {
  return (
    <Base.Root data-slot="chain-of-thought" className={cn("not-longform vstack w-full", className)} {...props}>
      <Base.Trigger data-slot="chain-of-thought-header" className={cn(trigger, "w-full")}>
        {chevron}
        <span role="status" className={cn("min-w-0 truncate", working && "shimmer")}>
          {title}
        </span>
        {working && elapsed && (
          <span aria-hidden className="shrink-0 text-muted-foreground tabular-nums">
            {elapsed}
          </span>
        )}
      </Base.Trigger>
      <CollapsibleContent>
        <ChainOfThoughtSteps>{children}</ChainOfThoughtSteps>
      </CollapsibleContent>
    </Base.Root>
  )
}

/** Half a screen at most, then it scrolls. */
function ChainOfThoughtSteps({ children }: { children: React.ReactNode }) {
  return (
    <div
      data-slot="chain-of-thought-content"
      className="my-1 max-h-[50vh] overflow-y-auto focus-line"
      {...useKeyboardScroll<HTMLDivElement>()}
    >
      <ol className="vstack gap-1.5 py-1">{children}</ol>
    </div>
  )
}

/** One thing it did. `detail` is the quiet figure after the title: how many, how long, where. */
function ChainOfThoughtStep({
  className,
  icon,
  status = "done",
  title,
  detail,
  description,
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "title"> & {
  icon?: React.ReactNode
  /** `active` shimmers, `pending` is still to come. */
  status?: "done" | "active" | "pending"
  title: React.ReactNode
  detail?: React.ReactNode
  /** A second line below the title. */
  description?: React.ReactNode
}) {
  return (
    <li
      data-slot="chain-of-thought-step"
      data-status={status}
      className={cn(
        "relative flex icons-16 min-h-7 items-start gap-2 text-sm",
        arrive,
        // The line to the next step grows as soon as there is one.
        "before:absolute before:start-[7.5px] before:top-6 before:-bottom-1.5 before:origin-top before:border-s last:before:scale-y-0",
        "before:transition-[scale] before:duration-medium before:ease-smooth-out motion-reduce:before:transition-none",
        className
      )}
      {...props}
    >
      <span
        className={cn(
          "centered h-7 w-4 shrink-0 text-subtle-foreground transition-colors duration-medium ease-smooth-out",
          status === "active" && !icon && "text-foreground"
        )}
      >
        {icon ?? <span className="size-1.5 rounded-full bg-current" />}
      </span>
      <div className="vstack take-rest gap-2 py-1">
        <div className="flex items-baseline gap-2">
          <span
            className={cn(
              "min-w-0 transition-colors duration-medium ease-smooth-out",
              status === "active" && "shimmer text-foreground",
              status === "done" && "text-muted-foreground",
              status === "pending" && "text-subtle-foreground"
            )}
          >
            {title}
          </span>
          {detail && <span className="shrink-0 small-print">{detail}</span>}
        </div>
        {description && <div className="small-print">{description}</div>}
        {children}
      </div>
    </li>
  )
}

/** The last line: it is finished, or how long it took. The tick draws itself. */
function ChainOfThoughtFinish({ className, children = "Finished thinking", ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="chain-of-thought-finish"
      className={cn("relative hstack min-h-7 gap-2 text-sm", arrive, className)}
      {...props}
    >
      <span aria-hidden className="centered h-7 w-4 shrink-0">
        <span className="centered size-4 rounded-2xs bg-pill text-foreground transition-[scale] duration-medium ease-bounce motion-reduce:transition-none starting:scale-50">
          <Icon icon={Tick02Icon} className="size-2.5 draw-in [--icon-stroke:3px]" />
        </span>
      </span>
      <span className="min-w-0">{children}</span>
    </li>
  )
}

/** What a search turned up, two in a row. They arrive one after the other, and `more` counts the rest. */
function ChainOfThoughtResults({
  className,
  more,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** What stands after the last one, such as "8 more". */
  more?: React.ReactNode
}) {
  const found = React.Children.toArray(children)
  const rows = Array.from({ length: Math.ceil(found.length / 2) }, (_, row) => found.slice(row * 2, row * 2 + 2))
  if (rows.length === 0 && more) rows.push([])
  return (
    <div data-slot="chain-of-thought-search-results" className={cn("vstack gap-1.5", className)} {...props}>
      {rows.map((pair, row) => (
        <div key={row} className="hstack min-w-0 gap-1.5">
          {pair.map((result, index) => (
            <span
              key={index}
              className={cn("inline-flex min-w-0", arrive)}
              style={{ "--arrive-delay": `calc(var(--duration-micro) * ${row * 2 + index})` } as React.CSSProperties}
            >
              {result}
            </span>
          ))}
          {more && row === rows.length - 1 && (
            <span className={cn("ps-1 text-sm text-muted-foreground", arrive)}>{more}</span>
          )}
        </div>
      ))}
    </div>
  )
}

/** One of the results: an icon or a picture, and a name. Give it a `render` to make it a link. */
function ChainOfThoughtResult({ className, render, ...props }: useRender.ComponentProps<"span">) {
  return useRender({
    defaultTagName: "span",
    render,
    props: mergeProps<"span">(
      {
        className: cn(
          "inline-hstack icons-16 h-7 min-w-0 gap-2 rounded-lg bg-secondary px-2.5 text-sm whitespace-nowrap text-secondary-foreground focus-glow [button,a]:cursor-pointer [button,a]:transition-colors [button,a]:hover:bg-secondary-strong",
          className
        ),
      },
      props
    ),
    state: { slot: "chain-of-thought-search-result" },
  })
}

/** A picture it looked at or made, with a caption. */
function ChainOfThoughtImage({
  className,
  caption,
  children,
  ...props
}: React.ComponentProps<"figure"> & { caption?: React.ReactNode }) {
  return (
    <figure data-slot="chain-of-thought-image" className={cn("mt-2 space-y-2", className)} {...props}>
      <div className="centered max-h-88 overflow-hidden rounded-lg bg-muted p-3 **:[img]:max-h-82 **:[img]:max-w-full **:[img]:object-contain">
        {children}
      </div>
      {caption && <figcaption className="small-print">{caption}</figcaption>}
    </figure>
  )
}

/** The assistant's thinking as plain text, folded by default. */
function Reasoning({
  className,
  title = "Thought for a moment",
  working = false,
  children,
  ...props
}: Omit<Base.Root.Props, "className" | "title"> & {
  className?: string
  title?: React.ReactNode
  /** Still thinking: it stays open and the title shimmers. */
  working?: boolean
}) {
  return (
    <Base.Root data-slot="reasoning" className={cn("not-longform", className)} {...props}>
      <Base.Trigger data-slot="reasoning-trigger" className={cn(trigger, "w-fit")}>
        {chevron}
        <span role="status" className={cn("min-w-0 truncate text-start", working && "shimmer")}>
          {title}
        </span>
      </Base.Trigger>
      <CollapsibleContent>
        <div data-slot="reasoning-content" className="ps-6 pt-1 pb-2 text-sm text-muted-foreground">
          {children}
        </div>
      </CollapsibleContent>
    </Base.Root>
  )
}

/** The answer itself. While `streaming`, a caret follows the last word. */
function Response({
  className,
  streaming = false,
  ...props
}: React.ComponentProps<typeof Longform> & { streaming?: boolean }) {
  return (
    <Longform
      data-slot="response"
      data-streaming={streaming || undefined}
      aria-busy={streaming || undefined}
      size="sm"
      className={cn("leading-relaxed", className)}
      {...props}
    />
  )
}

export {
  ChainOfThought,
  ChainOfThoughtFinish,
  ChainOfThoughtImage,
  ChainOfThoughtResult,
  ChainOfThoughtResults,
  ChainOfThoughtStep,
  Reasoning,
  Response,
}
