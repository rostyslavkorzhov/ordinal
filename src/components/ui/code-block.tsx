"use client"

import * as React from "react"
import { Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons"
import { cva, type VariantProps } from "class-variance-authority"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { useCopy } from "@/hooks/use-copy"
import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

/**
 * The frame. `--pad` is the distance from its edge to the code, and every part inside keeps to it. The code is what
 * takes the focus, to scroll, and the frame shows it.
 */
const frame = cva(
  [
    "group/code relative vstack w-full min-w-0 overflow-hidden rounded-2xl border",
    "has-[>pre:focus-visible]:ring-3 has-[>pre:focus-visible]:ring-ring/30",
  ],
  {
    variants: {
      /** `destructive` for an error and its trace. */
      variant: {
        default: "border-border ground-card text-foreground has-[>pre:focus-visible]:border-ring",
        destructive: "border-destructive/30 text-destructive",
      },
      /** `sm` has 12px text, for code inside a message. */
      size: {
        default: "text-sm [--pad:--spacing(3)]",
        sm: "text-xs [--pad:--spacing(2.5)]",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

function CodeBlock({ variant = "default", size = "default", className, ...props }: Div & VariantProps<typeof frame>) {
  return (
    <div
      data-slot="code-block"
      data-variant={variant}
      data-size={size}
      className={cn(frame({ variant, size }), className)}
      {...props}
    />
  )
}

/** Whether a part stands in the header. The buttons look different there. */
const InHeader = React.createContext(false)

const strip = "hstack min-w-0 shrink-0 gap-2 px-(--pad) text-muted-foreground"

/** A line above the code for its title and the buttons. */
function CodeBlockHeader({ className, ...props }: Div) {
  return (
    <InHeader value>
      <div
        data-slot="code-block-header"
        className={cn(strip, "pt-(--pad) group-data-[variant=destructive]/code:text-destructive", className)}
        {...props}
      />
    </InHeader>
  )
}

/** The name of the file, with an icon in front if you like. */
function CodeBlockTitle({ className, ...props }: Div) {
  return (
    <div
      data-slot="code-block-title"
      className={cn(
        "icons-14 min-w-0 truncate font-sans font-medium [&_svg]:pointer-events-none [&_svg]:inline-block [&_svg]:align-middle *:[svg]:me-1.5",
        "text-foreground group-data-[variant=destructive]/code:text-destructive",
        className
      )}
      {...props}
    />
  )
}

/** Buttons for the code. In the header they stand at its end. Without a header they float over the corner on hover. */
function CodeBlockActions({ className, ...props }: Div) {
  const inHeader = React.use(InHeader)
  return (
    <div
      data-slot="code-block-actions"
      className={cn(
        "hstack shrink-0 gap-1",
        inHeader
          ? "-my-1 ms-auto -me-1.5"
          : [
              // Code runs from left to right in every language, so its lines end on the right. They fade before the buttons.
              "absolute top-[calc(var(--pad)-4px)] right-[calc(var(--pad)-4px)] z-10 *:bg-background *:ring-1 *:ring-border",
              "before:absolute before:-inset-y-0.5 before:-right-[calc(var(--pad)-4px)] before:-left-6 before:-z-1 before:bg-linear-to-l before:from-ground before:from-60% before:to-transparent",
              "opacity-0 transition-opacity group-focus-within/code:opacity-100 group-hover/code:opacity-100 pointer-coarse:opacity-100",
            ],
        className
      )}
      {...props}
    />
  )
}

/** Copies the code and shows a tick for two seconds. */
function CodeBlockCopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  onClick,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "value" | "children"> & {
  value: string
  label?: string
  /** What the button is called right after it has worked. */
  copiedLabel?: string
}) {
  const [copied, copy] = useCopy()
  return (
    <>
      <Button
        variant="ghost"
        size="icon-xs"
        data-slot="code-block-copy-button"
        data-copied={copied || undefined}
        aria-label={copied ? copiedLabel : label}
        onClick={(event) => {
          onClick?.(event)
          void copy(value)
        }}
        {...props}
      >
        <Icon icon={copied ? Tick02Icon : Copy01Icon} />
      </Button>
      <span role="status" className="sr-only">
        {copied && copiedLabel}
      </span>
    </>
  )
}

/** The code. Text with `lineNumbers` is cut into lines by itself, otherwise put `CodeBlockLine` around every line. */
function CodeBlockContent({
  wrap = false,
  lineNumbers = false,
  startLine = 1,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"pre"> & {
  /** Breaks long lines instead of scrolling. */
  wrap?: boolean
  /** Numbers in the margin. They are not copied along. */
  lineNumbers?: boolean
  /** The number of the first line, for a piece out of a longer file. */
  startLine?: number
}) {
  const lines = lineNumbers && typeof children === "string" && children.replace(/\n$/, "").split("\n")
  return (
    <pre
      dir="ltr"
      tabIndex={0}
      data-slot="code-block-content"
      data-numbered={lineNumbers || undefined}
      className={cn(
        "min-h-0 min-w-0 [scrollbar-width:thin] overflow-auto p-(--pad) text-start font-mono leading-relaxed outline-none",
        // Next to a header or a footer 4px less are enough.
        "group-has-data-[slot=code-block-footer]/code:pb-[calc(var(--pad)-4px)] group-has-data-[slot=code-block-header]/code:pt-[calc(var(--pad)-4px)]",
        wrap ? "edge-fade-y wrap-break-word whitespace-pre-wrap" : "edge-fade-x",
        className
      )}
      style={{ counterReset: `code ${startLine - 1}`, ...style }}
      {...props}
    >
      <code
        className={cn(
          "grid min-h-lh content-start",
          wrap ? "min-w-0" : "min-w-max",
          lineNumbers && "grid-cols-[auto_1fr]"
        )}
      >
        {lines ? lines.map((line, index) => <CodeBlockLine key={index}>{line}</CodeBlockLine>) : children}
      </code>
    </pre>
  )
}

/** Goes from edge to edge, so that its colour does too. `code-line` in effects.css draws the number and the sign. */
const row = cva("code-line relative -mx-(--pad) block min-h-lh px-(--pad)", {
  variants: {
    /** A changed line, or one worth looking at. */
    variant: {
      default: "",
      added: "bg-success/10 [--sign:'+'] after:text-success-foreground",
      removed: "bg-destructive/10 [--sign:'−'] after:text-destructive",
      highlighted: "bg-muted",
    },
  },
  defaultVariants: { variant: "default" },
})

function CodeBlockLine({
  variant = "default",
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof row>) {
  return (
    <span data-slot="code-block-line" data-variant={variant} className={cn(row({ variant }), className)} {...props}>
      {/* A line without words still breaks, so that a copied piece keeps its empty lines. */}
      <span className="min-w-0">{React.Children.toArray(children).join("") === "" ? "\n" : children}</span>
    </span>
  )
}

/** A line below the code, for a note or the result. */
function CodeBlockFooter({ className, ...props }: Div) {
  return <div data-slot="code-block-footer" className={cn(strip, "pb-(--pad)", className)} {...props} />
}

const kinds = {
  comment: "text-code-comment",
  keyword: "text-code-keyword",
  string: "text-code-string",
  number: "text-code-number",
  function: "text-code-function",
  property: "text-code-property",
  type: "text-code-type",
} as const

/** Colours a word. Highlighters can also use the classes: `text-code-keyword`, `text-code-string` and so on. */
function CodeToken({ kind, className, ...props }: React.ComponentProps<"span"> & { kind: keyof typeof kinds }) {
  return <span data-slot="code-token" data-kind={kind} className={cn(kinds[kind], className)} {...props} />
}

export {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  CodeToken,
}
