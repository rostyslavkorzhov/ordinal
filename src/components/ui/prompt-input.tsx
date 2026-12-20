"use client"

import * as React from "react"
import { ArrowUp02Icon, RefreshIcon, SquareIcon } from "@hugeicons/core-free-icons"

import { Button, type ButtonProps } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Spinner } from "@/components/ui/spinner"
import { useFileDrop } from "@/hooks/use-file-drop"
import { fieldSurface } from "@/lib/styles"
import { cn } from "@/lib/utils"

const looks = {
  default: ["rounded-3xl", fieldSurface.outline],
  panel: ["rounded-2xl", fieldSurface.outline],
  card: "rounded-3xl border-input ground-card p-2",
} as const

/**
 * The assistant's box: attachments on top, a field that grows with the text, tools and send below.
 * Enter sends, Shift+Enter starts a new line. What the button at the end does follows the `status`.
 */
function PromptInput({
  className,
  variant = "default",
  value,
  onValueChange,
  onSubmit,
  status = "ready",
  onStop,
  onFiles,
  disabled = false,
  readOnly = false,
  placeholder = "Ask anything…",
  label = "Message",
  sendLabel = "Send",
  stopLabel = "Stop",
  retryLabel = "Try again",
  attachments,
  tools,
  size = "default",
  ...props
}: Omit<React.ComponentProps<"form">, "onSubmit" | "children"> & {
  /** `default` stands under a conversation, `panel` in a side panel, `card` in the middle of an empty page. */
  variant?: keyof typeof looks
  value: string
  onValueChange: (value: string) => void
  onSubmit: (value: string) => void
  /** `submitted` waits for the first word, `streaming` writes the answer, `error` offers to send again. */
  status?: "ready" | "submitted" | "streaming" | "error"
  /** Turns the send button into a stop button while the assistant is at work. */
  onStop?: () => void
  /** Gets the files that are pasted into the field or dropped on the box. */
  onFiles?: (files: File[]) => void
  disabled?: boolean
  readOnly?: boolean
  placeholder?: string
  /** The name of the field for screen readers. */
  label?: string
  /** The names of the button at the end for screen readers. */
  sendLabel?: string
  stopLabel?: string
  retryLabel?: string
  /** Chips for files and records the message refers to. */
  attachments?: React.ReactNode
  /** Buttons at the bottom left: `PromptInputButton`. */
  tools?: React.ReactNode
  /** `lg` is for a page that starts with the question. */
  size?: "default" | "lg"
}) {
  const working = status === "submitted" || status === "streaming"
  const ready = value.trim().length > 0 && !disabled && !readOnly
  const send = () => ready && !working && onSubmit(value.trim())
  const stops = working && onStop !== undefined
  const drop = useFileDrop(disabled || readOnly ? undefined : onFiles)
  return (
    <form
      data-slot="prompt-input"
      data-variant={variant}
      data-size={size}
      data-status={status}
      onSubmit={(event) => {
        event.preventDefault()
        send()
      }}
      className={cn(
        "vstack w-full border transition-[border-color,box-shadow,background-color] duration-quick has-[textarea:disabled]:bg-field-off has-[textarea:disabled]:opacity-50 has-[textarea:disabled]:[--pale:1] has-[textarea:focus-visible]:border-ring has-[textarea:focus-visible]:ring-3 has-[textarea:focus-visible]:ring-ring/30 data-drag-active:border-interactive-border data-drag-active:bg-interactive-soft",
        looks[variant],
        className
      )}
      {...drop}
      {...props}
    >
      {attachments && (
        <div
          data-slot="prompt-input-attachments"
          className={cn("flex flex-wrap gap-2", variant === "card" ? "ps-2 pe-1 pt-1 pb-1" : "px-3 pt-3")}
        >
          {attachments}
        </div>
      )}
      <textarea
        aria-label={label}
        rows={1}
        value={value}
        disabled={disabled}
        readOnly={readOnly}
        placeholder={placeholder}
        enterKeyHint="send"
        onChange={(event) => onValueChange(event.target.value)}
        onKeyDown={(event) => {
          // `isComposing` keeps Enter working for people who type Japanese, Chinese or Korean.
          if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
            event.preventDefault()
            send()
          }
        }}
        onPaste={(event) => {
          const files = [...event.clipboardData.files]
          if (!files.length || !onFiles) return
          event.preventDefault()
          onFiles(files)
        }}
        className={cn(
          "field-sizing-content max-h-48 w-full resize-none bare-field read-only:text-subtle-foreground",
          variant === "card" ? "min-h-10 px-2 py-2 leading-6" : "min-h-14 px-3.5 pt-3",
          size === "lg" ? "min-h-16 px-3 py-2.5 text-base" : "text-md"
        )}
      />
      <div data-slot="prompt-input-bar" className={cn("ends gap-2", variant === "card" ? "pt-1" : "p-2")}>
        <div className="hstack min-w-0 gap-1.5">{tools}</div>
        <Button
          // The same button for all of it, so the focus stays where it is when the answer begins.
          type={stops ? "button" : "submit"}
          size="icon-sm"
          aria-label={stops ? stopLabel : status === "error" ? retryLabel : sendLabel}
          disabled={stops ? false : working || !ready}
          onClick={stops ? onStop : undefined}
        >
          {status === "submitted" ? (
            <Spinner size="sm" />
          ) : status === "streaming" ? (
            <Icon icon={SquareIcon} className="size-3 [&_*]:fill-current" />
          ) : status === "error" ? (
            <Icon icon={RefreshIcon} className="size-3.5" />
          ) : (
            <Icon icon={ArrowUp02Icon} />
          )}
        </Button>
      </div>
    </form>
  )
}

/** A tool in the bar of the box: an icon, or an icon with a word. What can be chosen there is a pill, such as a `Select`. */
function PromptInputButton({ variant = "muted", size, children, ...props }: ButtonProps) {
  const words = React.Children.toArray(children).some((child) => typeof child === "string")
  return (
    <Button
      data-slot="prompt-input-button"
      type="button"
      variant={variant}
      size={size ?? (words ? "sm" : "icon-sm")}
      {...props}
    >
      {children}
    </Button>
  )
}

/** A soft frame around the box, for the middle of an empty page. `header` is a line above it, such as a question. */
function PromptFrame({
  className,
  header,
  children,
  ...props
}: React.ComponentProps<"div"> & { header?: React.ReactNode }) {
  return (
    <div data-slot="prompt-frame" className={cn("w-full rounded-4xl bg-muted p-2", className)} {...props}>
      {header && <div className="px-3 pt-1 pb-2.5 text-sm text-muted-foreground">{header}</div>}
      {children}
    </div>
  )
}

export { PromptFrame, PromptInput, PromptInputButton }
