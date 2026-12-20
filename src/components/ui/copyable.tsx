"use client"

import * as React from "react"
import { ArrowUpRight01Icon, Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { TooltipContent, TooltipTrigger, TruncationTooltip } from "@/components/ui/tooltip"
import { useCopy } from "@/hooks/use-copy"
import { popMotion } from "@/lib/motion"
import { cn } from "@/lib/utils"

/** Copies text and says so for two seconds. */
function CopyButton({
  className,
  value,
  label = "Copy",
  copiedLabel = "Copied",
  onCopied,
  children,
  ...props
}: React.ComponentProps<typeof Button> & {
  value: string
  /** The name of the button, such as "Copy the number". */
  label?: string
  /** What the tooltip says after a click. */
  copiedLabel?: string
  /** Runs after the value is in the clipboard. */
  onCopied?: () => void
}) {
  const [copied, copy] = useCopy()
  return (
    <Button
      data-slot="copy-button"
      data-copied={copied || undefined}
      variant="ghost"
      size={children ? "sm" : "icon-xs"}
      aria-label={children ? undefined : copied ? copiedLabel : label}
      className={className}
      onClick={(event) => {
        event.stopPropagation()
        void copy(value).then((worked) => worked && onCopied?.())
      }}
      {...props}
    >
      <Icon icon={copied ? Tick02Icon : Copy01Icon} className={cn(copied && ["text-success-foreground", popMotion])} />
      {children && (copied ? copiedLabel : children)}
      <span role="status" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </Button>
  )
}

/**
 * A value with a copy button, and a link button when there is a place to go. They show on hover and on focus.
 * With `whole` a click anywhere on the value copies it, for numbers people take along all day.
 */
function Copyable({
  className,
  value,
  href,
  align = "start",
  multiline = false,
  whole = false,
  copyLabel,
  openLabel = "Open",
  children = value,
  ...props
}: Omit<React.ComponentProps<"span">, "value"> & {
  value: string
  /** Adds a second button that opens the value: `tel:`, `mailto:` or an address. */
  href?: string
  /** `end` puts the buttons in front of the value, for numbers at the right edge. */
  align?: "start" | "end"
  /** Lets the value break, for addresses. */
  multiline?: boolean
  whole?: boolean
  /** The name of the copy button. */
  copyLabel?: string
  /** The name of the button that opens the value. */
  openLabel?: string
}) {
  const text = React.useRef<HTMLElement>(null)
  const quiet =
    "shrink-0 text-muted-foreground opacity-0 transition-opacity duration-fast ease-in-out group-hover/copyable:opacity-100 hover:text-foreground focus-visible:opacity-100 data-copied:opacity-100 pointer-coarse:opacity-100 motion-reduce:transition-none"
  const tools = (
    <span className="hstack min-h-lh shrink-0 gap-0.5">
      <CopyButton value={value} label={copyLabel} className={cn(quiet, whole && "after:absolute after:inset-0")} />
      {href && (
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label={openLabel}
          className={cn(quiet, "z-10")}
          render={<a href={href} target="_blank" rel="noreferrer" />}
        >
          <Icon flip icon={ArrowUpRight01Icon} />
        </Button>
      )}
    </span>
  )
  return (
    <span
      data-slot="copyable"
      className={cn(
        "group/copyable relative flex w-full min-w-0 gap-1 text-sm",
        multiline ? "items-start" : "items-center",
        align === "end" && "justify-end",
        className
      )}
      {...props}
    >
      {align === "end" && tools}
      <TruncationTooltip targetRef={text}>
        <TooltipTrigger
          render={
            <bdi
              ref={text}
              data-slot="copyable-value"
              className={cn("min-w-0", multiline ? "whitespace-pre-wrap" : "truncate")}
            />
          }
        >
          {children}
        </TooltipTrigger>
        <TooltipContent>{children}</TooltipContent>
      </TruncationTooltip>
      {align === "start" && tools}
    </span>
  )
}

export { Copyable, CopyButton }
