import * as React from "react"

import { Button, type ButtonProps } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

/** One entry of a conversation: a face, and next to it what was said. */
function Message({
  align = "start",
  className,
  ...props
}: Div & {
  /** `end` is your own side. */
  align?: "start" | "end"
}) {
  return (
    <div
      data-slot="message"
      data-align={align}
      className={cn(
        "group/message relative flex w-full min-w-0 gap-2 text-sm",
        align === "end" && "flex-row-reverse",
        className
      )}
      {...props}
    />
  )
}

/** Entries that belong together. */
function MessageGroup({ className, ...props }: Div) {
  return <div data-slot="message-group" className={cn("vstack min-w-0 gap-4", className)} {...props} />
}

/** Stands next to the last line. With a footer below the text it moves up by the height of it. */
function MessageAvatar({ className, ...props }: Div) {
  return (
    <div
      data-slot="message-avatar"
      className={cn(
        "grid min-w-8 shrink-0 place-items-center self-end overflow-hidden rounded-full bg-muted group-has-data-[slot=message-footer]/message:-translate-y-8",
        // An avatar has a shape of its own.
        "has-data-[slot=avatar]:overflow-visible has-data-[slot=avatar]:rounded-none has-data-[slot=avatar]:bg-transparent",
        className
      )}
      {...props}
    />
  )
}

/** Bubbles, files and the lines around them. On your own side they all stand at the end. */
function MessageContent({ className, ...props }: Div) {
  return (
    <div
      data-slot="message-content"
      className={cn(
        "vstack take-rest gap-2.5 wrap-break-word group-data-[align=end]/message:*:data-slot:self-end",
        className
      )}
      {...props}
    />
  )
}

/** The small print above and under a message starts where the words in the bubble do. */
const smallPrint = "hstack max-w-full min-w-0 px-3 small-print font-medium group-has-data-[variant=ghost]/message:px-0"

/** Who wrote it. */
function MessageHeader({ className, ...props }: Div) {
  return <div data-slot="message-header" className={cn(smallPrint, className)} {...props} />
}

/** When, and whether it was read. */
function MessageFooter({ className, ...props }: Div) {
  return (
    <div
      data-slot="message-footer"
      className={cn(smallPrint, "group-data-[align=end]/message:justify-end", className)}
      {...props}
    />
  )
}

/** Small buttons under an answer: copy, rate, try again. They show on hover, or always with `always`. */
function MessageActions({ always = false, className, ...props }: Div & { always?: boolean }) {
  return (
    <div
      role="group"
      data-slot="message-actions"
      className={cn(
        "hstack gap-0.5 text-muted-foreground",
        !always &&
          "opacity-0 transition-opacity duration-quick group-focus-within/message:opacity-100 group-hover/message:opacity-100 pointer-coarse:opacity-100",
        className
      )}
      {...props}
    />
  )
}

/** One of the `MessageActions`: a button with an icon. `size="icon-xs"` makes it smaller. */
function MessageAction({
  className,
  label,
  pressed,
  variant = "ghost",
  size = "icon-sm",
  ...props
}: Omit<ButtonProps, "aria-label"> & {
  /** What it does. It names the button and shows as a tooltip. */
  label: string
  /** Stays marked, such as a rating that was given. */
  pressed?: boolean
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            data-slot="message-action"
            variant={variant}
            size={size}
            aria-label={label}
            aria-pressed={pressed}
            className={cn(
              "text-muted-foreground hover:text-foreground aria-pressed:bg-(--surface-active) aria-pressed:text-(--surface-hover-foreground)",
              className
            )}
            {...props}
          />
        }
      />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

export {
  Message,
  MessageAction,
  MessageActions,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
}
