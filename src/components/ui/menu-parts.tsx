import * as React from "react"
import { Alert02Icon, Search01Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Dot } from "@/components/ui/dot"
import { Icon } from "@/components/ui/icon"
import { Skeleton } from "@/components/ui/skeleton"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

/**
 * Text blocks shared by dropdown menus, context menus, selects, comboboxes and the command menu,
 * so a two-line row or an empty state looks the same wherever it opens.
 */

/** Title over description. Add it as the item's content and the icon aligns to the first line. */
function MenuItemText({
  title,
  description,
  className,
}: {
  title: React.ReactNode
  description?: React.ReactNode
  className?: string
}) {
  return (
    <span data-slot="menu-item-text" className={cn("vstack take-rest text-start", className)}>
      <span data-slot="menu-item-title" className="truncate">
        {title}
      </span>
      {description && (
        <span data-slot="menu-item-description" className="small-print font-normal wrap-break-word">
          {description}
        </span>
      )}
    </span>
  )
}

/**
 * The mark of a choice in front of its name: a dot, or an icon in the same colour. It is as wide as an icon, so the
 * names line up with rows that have one. Screen readers skip it.
 */
function MenuItemMark({
  className,
  color,
  children,
  ...props
}: Omit<React.ComponentProps<"span">, "color"> & {
  color?: Hue
  /** An icon. Without one it is a dot. */
  children?: React.ReactNode
}) {
  return (
    <span
      aria-hidden
      data-slot="menu-item-mark"
      className={cn(
        "centered min-w-4 shrink-0 *:pointer-events-none *:shrink-0",
        children && (color ? `hue-${color} text-hue-icon` : "text-muted-foreground"),
        !children && "justify-end",
        className
      )}
      {...props}
    >
      {children ?? <Dot color={color} />}
    </span>
  )
}

/** The quiet value at the end of a row: a count, a date, the current setting. */
function MenuItemValue({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="menu-item-value"
      className={cn("ms-auto min-w-0 truncate small-print tracking-normal", className)}
      {...props}
    />
  )
}

/** "Nothing found", centred, with an optional second line and action. */
function MenuEmpty({
  className,
  title,
  description,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & { title: React.ReactNode; description?: React.ReactNode }) {
  return (
    <div
      data-slot="menu-empty"
      className={cn("vstack items-center gap-1 px-2 py-4 text-center text-sm text-muted-foreground", className)}
      {...props}
    >
      <span data-slot="menu-empty-title">{title}</span>
      {description && (
        <span data-slot="menu-empty-description" className="small-print">
          {description}
        </span>
      )}
      {children && (
        <div data-slot="menu-empty-actions" className="mt-2 hstack gap-2">
          {children}
        </div>
      )}
    </div>
  )
}

const menuStatusLabels = {
  empty: "Nothing here yet",
  noResults: (query: string) => `No results for “${query}”`,
  loading: "Loading",
  error: "Could not load",
  retry: "Try again",
}
export type MenuStatusLabels = typeof menuStatusLabels

/**
 * What a list shows instead of its rows: loading, failed, nothing found, or nothing there yet.
 * Pass `query` and it says what was searched for. `children` is the way out, such as "Create order".
 */
function MenuStatus({
  className,
  state = "empty",
  query = "",
  labels,
  onRetry,
  rows = 3,
  children,
}: {
  className?: string
  state?: "empty" | "loading" | "error"
  query?: string
  labels?: Partial<MenuStatusLabels>
  /** Adds the button next to an error. */
  onRetry?: () => void
  /** Placeholder rows while loading. */
  rows?: number
  children?: React.ReactNode
}) {
  const text = { ...menuStatusLabels, ...labels }
  if (state === "loading") {
    return (
      <div data-slot="menu-status" data-state="loading" role="status" className={className}>
        <span className="sr-only">{text.loading}</span>
        {Array.from({ length: rows }, (_, index) => (
          <div key={index} aria-hidden data-slot="menu-item-skeleton" className="hstack min-h-8 ps-2 pe-3">
            <Skeleton className="h-4" style={{ width: [96, 136, 112][index % 3] }} />
          </div>
        ))}
      </div>
    )
  }
  if (state === "error") {
    return (
      <div
        data-slot="menu-status"
        data-state="error"
        role="alert"
        className={cn("hstack gap-2 px-2 py-1.5 text-sm text-foreground", className)}
      >
        <Icon icon={Alert02Icon} className="size-4 text-destructive" />
        <span className="take-rest truncate">{text.error}</span>
        {onRetry && (
          <Button variant="outline" size="xs" onClick={onRetry}>
            {text.retry}
          </Button>
        )}
      </div>
    )
  }
  return (
    <MenuEmpty
      data-slot="menu-status"
      data-state={query ? "no-results" : "empty"}
      role="status"
      title={query ? text.noResults(query) : text.empty}
      className={className}
    >
      {children}
    </MenuEmpty>
  )
}

/** A search field pinned to the top of a popup. Put an input with `menuSearchInput` inside. */
function MenuSearchRow({
  className,
  children,
  suffix,
  ...props
}: React.ComponentProps<"div"> & { suffix?: React.ReactNode }) {
  return (
    <div
      data-slot="menu-search-row"
      className={cn("hstack min-w-0 shrink-0 gap-2 border-b border-popover-border py-0.5 ps-3 pe-1", className)}
      {...props}
    >
      <Icon icon={Search01Icon} className="size-4 text-muted-foreground" />
      {children}
      {suffix && (
        <span data-slot="menu-search-suffix" className="hstack shrink-0 gap-1 pe-1 small-print">
          {suffix}
        </span>
      )}
    </div>
  )
}

const menuSearchInput =
  "h-7 w-full take-rest border-0 bare-field p-0 text-sm font-normal text-foreground pointer-coarse:text-base"

export { MenuEmpty, MenuItemMark, MenuItemText, MenuItemValue, MenuSearchRow, MenuStatus, menuSearchInput }
