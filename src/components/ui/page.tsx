"use client"

import * as React from "react"
import { CloudSavingDone01Icon, Share03Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Spinner } from "@/components/ui/spinner"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { useCopy } from "@/hooks/use-copy"
import { useKeyboardScroll } from "@/hooks/use-keyboard-scroll"
import { cn } from "@/lib/utils"

/** The area next to the sidebar. It owns the header, the scroll and the gutters. */
function Page({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page"
      className={cn(
        "group/page relative vstack min-h-0 take-rest overflow-hidden bg-background [timeline-scope:--page-scroll] print:overflow-visible",
        className
      )}
      {...props}
    />
  )
}

/**
 * A 46px row: where you are and the views of the page at the start, its actions at the end, and a line under it. In an
 * `AppShell` with `layout="page"` that line fades in as `PageBody` scrolls; `scrolled` forces it, for pages that scroll
 * something else. When room is short the tabs give way first, so that the name of the page stays whole.
 */
function PageHeader({
  className,
  actions,
  scrolled = false,
  children,
  ...props
}: React.ComponentProps<"header"> & { actions?: React.ReactNode; scrolled?: boolean }) {
  return (
    <header
      data-slot="page-header"
      className={cn(
        "@container/header relative hstack min-h-header-row min-w-0 shrink-0 gap-3 ps-(--page-inset,--spacing(4)) pe-2.5 inset-shadow-[0_-1px_0_var(--page-line,var(--border))] after:scroll-edge-line print:hidden",
        scrolled && "after:animate-none after:opacity-100",
        className
      )}
      {...props}
    >
      <div
        data-slot="page-path"
        className="hstack take-rest gap-3 *:min-w-0 *:data-[slot=tabs]:min-w-25 *:data-[slot=tabs]:shrink-9999 [&>[data-slot=button]:first-child]:-ms-2 [&>[data-slot=sidebar-trigger]]:-ms-2 [&>[data-slot=sidebar-trigger]]:-me-1.5"
      >
        {children}
      </div>
      {actions && (
        <div data-slot="page-actions" className="ms-auto hstack shrink-0 gap-1">
          {actions}
        </div>
      )}
    </header>
  )
}

/** The name of the page in its header, for a page without a larger title below. */
function PageHeaderTitle({ className, ...props }: React.ComponentProps<"h1">) {
  return (
    <h1 data-slot="page-header-title" className={cn("shrink truncate text-sm font-semibold", className)} {...props} />
  )
}

/** Puts a list and the record beside it under the same header. Children: a `PageBody` and an `AppShellAside`. */
function PageColumns({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="page-columns" className={cn("relative flex min-h-0 flex-1", className)} {...props} />
}

/** Rows bring 8px of their own. A title above them gets these 8px here, so that all words start on one line. */
const inLine =
  "*:data-[slot=page-title]:px-[max(0px,calc(--spacing(4)-var(--page-inset,--spacing(2))))] *:data-[slot=page-title]:pt-2"

/** An `AppShell` without a panel sets --page-inset, because there the words of a page start further in. */
const layouts = {
  /** The whole width, with 16px around it and between the blocks. */
  full: "gap-4 overflow-y-auto px-(--page-inset,--spacing(4)) py-4 [scroll-timeline:--page-scroll_block] *:shrink-0",
  /** For rows, which have a ground of their own. 8px around them, so that their words line up with the header. */
  // The 8px at the top scroll away. Then no row shows above a heading that stays in view.
  list: `gap-2 overflow-y-auto px-(--page-inset,--spacing(2)) pb-2 [scroll-timeline:--page-scroll_block] before:h-0 *:shrink-0 ${inLine}`,
  /** Text at a readable 42rem, in the middle. */
  centered:
    "gap-4 overflow-y-auto p-4 pt-10 pb-[30vh] [scroll-timeline:--page-scroll_block] *:mx-auto *:w-full *:max-w-2xl *:shrink-0 print:pt-0 print:pb-0",
  /** Does not scroll. Its last child fills the page and scrolls itself, such as a table or a board. */
  bounded: `gap-2 overflow-hidden px-(--page-inset,--spacing(2)) py-2 *:last:min-h-0 *:last:flex-1 ${inLine}`,
} as const

/** The part that scrolls. It adds the gutters of the page and the distance between its blocks. */
function PageBody({
  className,
  layout = "full",
  ref,
  ...props
}: React.ComponentProps<"div"> & {
  /**
   * `full` uses the whole width, `list` is for rows with a ground of their own, `centered` keeps text at a readable 42rem,
   * and `bounded` does not scroll: its last child fills the page and scrolls itself.
   */
  layout?: keyof typeof layouts
}) {
  const scroll = useKeyboardScroll(ref)
  return (
    <div
      {...scroll}
      data-slot="page-body"
      data-layout={layout}
      className={cn(
        "vstack min-h-0 take-rest",
        layouts[layout],
        // While a bar floats over the end of the page, the last rows can be scrolled out from under it, and so is the focus.
        layout === "bounded"
          ? "group-has-[[data-slot=action-bar]:not([inert])]/page:*:last:pb-18"
          : "group-has-[[data-slot=action-bar]:not([inert])]/page:scroll-pb-18 group-has-[[data-slot=action-bar]:not([inert])]/page:pb-18",
        className
      )}
      {...props}
    />
  )
}

const titles = {
  /** 18px, for a record beside a list or in a panel. */
  small: ["text-lg font-semibold text-balance", "mt-0.5 text-sm text-muted-foreground"],
  /** 26px. */
  default: ["text-2xl font-semibold text-balance", "mt-0.5 text-sm text-pretty text-muted-foreground"],
  /** 30px with a larger introduction, for the first page of a document or a report. */
  lead: [
    "text-2xl font-semibold text-balance sm:text-3xl",
    "mt-1 text-base text-pretty text-muted-foreground sm:text-lg/7",
  ],
} as const

/** The large title of a page, in three sizes, with an introduction under it and buttons beside it. */
function PageTitle({
  className,
  actions,
  description,
  size = "default",
  level = 1,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  actions?: React.ReactNode
  description?: React.ReactNode
  /** `small` is 18px, for a record beside a list. `lead` is 30px, for the first page of a document. */
  size?: keyof typeof titles
  /** The level of the heading, for the outline of the page. A record beside a list is the second one. */
  level?: 1 | 2 | 3
}) {
  const [title, text] = titles[size]
  const Heading = `h${level}` as const
  return (
    <div
      data-slot="page-title"
      data-size={size}
      className={cn("flex items-center justify-between gap-4", className)}
      {...props}
    >
      <div className="min-w-0">
        <Heading className={title}>{children}</Heading>
        {description && <p className={text}>{description}</p>}
      </div>
      {actions && <div className="hstack shrink-0 gap-2">{actions}</div>}
    </div>
  )
}

/** Copies the address of the page and says so. Pass children to open your own panel with people and rights instead. */
function PageShare({
  url,
  label = "Share",
  copiedLabel = "Link copied",
  onClick,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "children"> & {
  /** The address that is copied. The page itself unless it is set. */
  url?: string
  /** The name of the button. */
  label?: string
  /** What the tooltip says after a click. */
  copiedLabel?: string
}) {
  const [copied, copy] = useCopy()
  return (
    <Tooltip open={copied || undefined}>
      <TooltipTrigger
        render={
          <Button
            data-slot="page-share"
            variant="muted"
            size="icon-sm"
            aria-label={label}
            onClick={(event) => {
              onClick?.(event)
              void copy(url ?? window.location.href)
            }}
            {...props}
          />
        }
      >
        <Icon icon={Share03Icon} />
      </TooltipTrigger>
      <TooltipContent>{copied ? copiedLabel : label}</TooltipContent>
      <span role="status" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </Tooltip>
  )
}

/** Tells people their work is safe. Announced politely. In a narrow header only the sign is left, unless something is wrong. */
function PageSaveStatus({
  className,
  status,
  labels = { saving: "Saving…", saved: "Saved", error: "Not saved" },
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  status: "saving" | "saved" | "error"
  labels?: Record<"saving" | "saved" | "error", string>
}) {
  return (
    <span
      role="status"
      data-slot="page-save-status"
      data-status={status}
      className={cn(
        "inline-hstack icons-14 gap-1.5 px-1.5 small-print data-[status=error]:text-destructive",
        className
      )}
      {...props}
    >
      {status === "saving" && <Spinner size={null} />}
      {status === "saved" && <Icon icon={CloudSavingDone01Icon} />}
      <span className={cn(status !== "error" && "@max-sm/header:sr-only")}>{labels[status]}</span>
    </span>
  )
}

export { Page, PageBody, PageColumns, PageHeader, PageHeaderTitle, PageSaveStatus, PageShare, PageTitle }
