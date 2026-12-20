"use client"

import * as React from "react"
import { ArrowMoveDownRightIcon } from "@hugeicons/core-free-icons"

import { Button, type ButtonProps } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

type SuggestionLayout = "row" | "list" | "cards"

const LayoutContext = React.createContext<SuggestionLayout | null>(null)

/** Things people can ask for. `row` wraps small buttons, `list` stacks lines under an answer, `cards` fills a grid. */
function Suggestions({
  className,
  layout = "row",
  ...props
}: React.ComponentProps<"ul"> & {
  /** Small buttons next to a prompt, lines under an answer, or cards on an empty page. */
  layout?: SuggestionLayout
}) {
  return (
    <LayoutContext value={layout}>
      <ul
        data-slot="suggestions"
        data-layout={layout}
        className={cn(
          "not-longform",
          layout === "row" && "flex flex-wrap gap-2",
          layout === "list" && "vstack",
          layout === "cards" && "grid grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] gap-3",
          className
        )}
        {...props}
      />
    </LayoutContext>
  )
}

/** One suggestion. It takes its shape from `Suggestions`, and is a small button when it stands alone. */
function Suggestion({
  className,
  icon,
  description,
  pressed,
  children,
  ...props
}: ButtonProps & {
  /** Stands in front of the text, in a card above it. In a list an arrow takes its place when there is none. */
  icon?: React.ReactNode
  /** A second line. Only cards have room for it. */
  description?: React.ReactNode
  /** Marks the one that was picked. */
  pressed?: boolean
}) {
  const group = React.useContext(LayoutContext)
  const layout = group ?? "row"
  const button = (
    <Button
      data-slot="suggestion"
      variant={layout === "row" ? "outline" : "ghost"}
      size={layout === "row" ? "sm" : "default"}
      aria-pressed={pressed}
      className={cn(
        "aria-pressed:border-transparent! aria-pressed:bg-interactive-soft! aria-pressed:text-interactive-foreground",
        layout === "row" && "max-w-full",
        layout === "list" &&
          "h-auto w-full items-start justify-start gap-2 px-2 py-1.5 text-start whitespace-normal text-foreground *:[svg]:mt-0.5",
        layout === "cards" &&
          "icons-24 h-auto w-full flex-col items-start justify-start gap-6 rounded-2xl border-border bg-card p-4 text-start font-normal whitespace-normal",
        className
      )}
      {...props}
    >
      {icon ?? (layout === "list" && <Icon icon={ArrowMoveDownRightIcon} flip className="text-muted-foreground" />)}
      {layout === "cards" ? (
        <span className="vstack gap-1">
          <span className="text-base font-medium text-foreground">{children}</span>
          {description && <span className="text-sm text-muted-foreground">{description}</span>}
        </span>
      ) : (
        <span className={cn(layout === "row" && "truncate")}>{children}</span>
      )}
    </Button>
  )
  if (!group) return button
  return (
    <li data-slot="suggestions-item" className={cn("flex min-w-0", layout === "row" && "max-w-full")}>
      {button}
    </li>
  )
}

export { Suggestion, Suggestions }
