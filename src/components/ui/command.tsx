"use client"

import * as React from "react"
import { ArrowLeft01Icon, Tick02Icon } from "@hugeicons/core-free-icons"
import { Command as Base, useCommandState } from "cmdk"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Icon } from "@/components/ui/icon"
import { MenuEmpty, MenuSearchRow, MenuStatus, menuSearchInput } from "@/components/ui/menu-parts"
import { useRowActions, RowActions } from "@/hooks/use-row-actions"
import { menuItem, menuItemAction, menuItemLayout, menuShortcut, popupScope } from "@/lib/styles"
import { cn } from "@/lib/utils"

/** 8px of padding, as in the palette. `size="sm"` halves it for a list inside a popover. */
function Command({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof Base> & { size?: "default" | "sm" }) {
  return (
    <RowActions>
      <Base
        data-slot="command"
        data-size={size}
        className={cn(
          "vstack size-full overflow-hidden rounded-lg ground-popover text-popover-foreground outline-none",
          popupScope,
          size === "sm" ? "[--command-padding:--spacing(1)]" : "[--command-padding:--spacing(2)]",
          className
        )}
        {...props}
      />
    </RowActions>
  )
}

/** The palette: anchored to the upper third, so results grow downwards only. */
function CommandDialog({
  title = "Command menu",
  description = "Search for a page, a record or an action",
  className,
  children,
  size = "default",
  shouldFilter,
  filter,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  title?: string
  description?: string
  className?: string
  size?: React.ComponentProps<typeof DialogContent>["size"]
  /** Turn it off when the server does the searching. */
  shouldFilter?: boolean
  /** Your own ranking: 0 hides an item, 1 puts it first. */
  filter?: React.ComponentProps<typeof Command>["filter"]
  children: React.ReactNode
}) {
  return (
    <Dialog {...props}>
      <DialogContent
        size={size}
        showCloseButton={false}
        className={cn("top-1/3 block translate-y-0 overflow-hidden rounded-2xl p-0", className)}
      >
        {/* There is nothing to see of them, but a window needs a name. */}
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">{description}</DialogDescription>
        <Command shouldFilter={shouldFilter} filter={filter} className="max-h-[min(26rem,60dvh)] rounded-inherit">
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  )
}

/**
 * A row with a thin line under it. `boxed` puts the field in a frame instead; `onBack` adds the
 * button for a nested view, `suffix` a filter or scope at the end.
 */
function CommandInput({
  className,
  suffix,
  onBack,
  backLabel = "Back",
  boxed = onBack !== undefined,
  ...props
}: React.ComponentProps<typeof Base.Input> & {
  suffix?: React.ReactNode
  onBack?: () => void
  /** The name of the back button. */
  backLabel?: string
  boxed?: boolean
}) {
  const grid = useRowActions()
  const input = (
    <Base.Input
      data-slot="command-input"
      aria-haspopup={grid ? "grid" : undefined}
      className={cn(menuSearchInput, boxed && "px-2.5", className)}
      onKeyDown={(event) => {
        if (onBack && event.key === "Backspace" && event.currentTarget.value === "") {
          event.preventDefault()
          onBack()
        }
      }}
      {...props}
    />
  )
  if (!boxed)
    return (
      <MenuSearchRow
        data-slot="command-input-wrapper"
        className="ps-[calc(var(--command-padding)+--spacing(2))]"
        suffix={suffix}
      >
        {input}
      </MenuSearchRow>
    )
  return (
    <div
      data-slot="command-input-wrapper"
      data-boxed
      className={cn("hstack shrink-0 gap-1 p-(--command-padding)", onBack ? "border-b border-popover-border" : "pb-0")}
    >
      {onBack && (
        <Button data-slot="command-input-back" variant="ghost" size="icon-sm" aria-label={backLabel} onClick={onBack}>
          <Icon flip icon={ArrowLeft01Icon} />
        </Button>
      )}
      <div className="hstack h-8 take-rest rounded-lg border border-border bg-field transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30">
        {input}
        {suffix && (
          <div data-slot="command-input-suffix" className="hstack shrink-0 gap-1 pe-2 small-print">
            {suffix}
          </div>
        )}
      </div>
    </div>
  )
}

/** The library gives the list and its groups their roles and takes no others. They have to become a grid, though. */
function useRole(ref: React.Ref<HTMLDivElement> | undefined, inner: string | undefined, role: string) {
  const element = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => element.current!, [])
  React.useEffect(() => {
    const target = inner ? element.current?.querySelector(inner) : element.current
    target?.setAttribute("role", role)
  }, [inner, role])
  return element
}

/** The rows, up to 288px of them. In the palette it takes the height there is. */
function CommandList({ className, ref, ...props }: React.ComponentProps<typeof Base.List>) {
  return (
    <Base.List
      ref={useRole(ref, undefined, useRowActions() ? "grid" : "listbox")}
      data-slot="command-list"
      className={cn(
        "max-h-72 min-h-0 flex-1 scroll-py-9 [scrollbar-width:thin] [scrollbar-color:var(--popover-border)_transparent] overflow-x-hidden overflow-y-auto p-(--command-padding) outline-none in-data-[slot=dialog-content]:max-h-none",
        className
      )}
      {...props}
    />
  )
}

/** Shown while nothing in the list fits the search. */
function CommandEmpty({
  title = "No results",
  description,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Base.Empty>, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <Base.Empty data-slot="command-empty" {...props}>
      <MenuEmpty title={title} description={description} className="py-8">
        {children}
      </MenuEmpty>
    </Base.Empty>
  )
}

/** In place of the list while results are on their way, or when the search failed. */
function CommandStatus(props: React.ComponentProps<typeof MenuStatus>) {
  return (
    <>
      {/* The field says which list it belongs to, so there has to be one, if only an empty one. */}
      <Base.List className="hidden" />
      <MenuStatus data-slot="command-status" {...props} />
    </>
  )
}

/** Rows under a `heading`. In a search it goes away with its last row. */
function CommandGroup({ className, ref, heading, ...props }: React.ComponentProps<typeof Base.Group>) {
  return (
    <Base.Group
      ref={useRole(ref, "[cmdk-group-items]", useRowActions() ? "rowgroup" : "group")}
      data-slot="command-group"
      className={cn("overflow-hidden", className)}
      heading={
        heading && <span className="block px-2 pt-(--command-padding) pb-1.5 small-print font-medium">{heading}</span>
      }
      {...props}
    />
  )
}

/** Only a line, with no meaning for a screen reader: a list may hold nothing but options. It goes away in a search. */
function CommandSeparator({
  className,
  alwaysRender = false,
  ...props
}: React.ComponentProps<"div"> & {
  /** Stay while somebody is searching. Separators hide then. */
  alwaysRender?: boolean
}) {
  const searching = useCommandState((state) => state.search !== "")
  if (searching && !alwaysRender) return null
  return (
    <div
      aria-hidden
      data-slot="command-separator"
      className={cn("-mx-(--command-padding) my-1 h-px bg-popover-border", className)}
      {...props}
    />
  )
}

/** `checked` shows the tick, `current` marks the page you are on. */
function CommandItem({
  className,
  children,
  checked,
  current,
  action,
  ...props
}: React.ComponentProps<typeof Base.Item> & {
  checked?: boolean
  current?: boolean
  /** A small button for the item itself, such as "Remove". With the keyboard it is one Tab away from the search. */
  action?: React.ReactNode
}) {
  const grid = useRowActions(Boolean(action))
  const content = (
    <>
      {children}
      {checked && <Icon icon={Tick02Icon} className="ms-auto" />}
    </>
  )
  return (
    <Base.Item
      asChild
      data-slot="command-item"
      data-checked={checked || undefined}
      aria-current={current ? "page" : undefined}
      className={cn(
        menuItem,
        "group/command-item scroll-my-8 aria-[current=page]:bg-accent aria-[current=page]:text-accent-foreground data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground",
        action && "pe-9",
        className
      )}
      {...props}
    >
      {grid ? (
        <div role="row">
          <div role="gridcell" className={cn(menuItemLayout, "take-rest")}>
            {content}
          </div>
          {action && (
            <div
              role="gridcell"
              data-slot="command-item-action"
              className={cn(
                menuItemAction,
                "group-hover/command-item:flex group-data-[selected=true]/command-item:flex"
              )}
              // The button does its own work. Neither a click nor a key on it may choose the row.
              onClick={(event) => event.stopPropagation()}
              onKeyDown={(event) => event.key !== "Escape" && event.stopPropagation()}
            >
              {action}
            </div>
          )}
        </div>
      ) : (
        <div role="option">{content}</div>
      )}
    </Base.Item>
  )
}

/** The value at the end of a row: how many, until when. */
function CommandItemValue({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-item-value"
      className={cn("ms-auto min-w-0 truncate small-print tracking-normal", className)}
      {...props}
    />
  )
}

/** The keys that do the same. */
function CommandShortcut({ className, children, ...props }: React.ComponentProps<"span">) {
  return (
    <span data-slot="command-shortcut" className={cn(menuShortcut, className)} {...props}>
      <bdo dir="ltr">{children}</bdo>
    </span>
  )
}

/** A strip under the list: a legend of keys, or `CommandFooterItem`s stacked as rows. */
function CommandFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="command-footer"
      className={cn(
        "flex flex-none flex-wrap gap-3 border-t border-popover-border p-(--command-padding) small-print has-[>[data-slot=command-footer-item]]:flex-col has-[>[data-slot=command-footer-item]]:gap-0",
        className
      )}
      {...props}
    />
  )
}

/** A row that stays put while the list scrolls, such as "Create order". */
function CommandFooterItem({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-slot="command-footer-item"
      className={cn(
        menuItem,
        "w-full text-start text-foreground hover:bg-accent hover:text-accent-foreground",
        className
      )}
      {...props}
    />
  )
}

/** List on the left, details of the highlighted item on the right. */
function CommandPreview({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="command-preview"
      className={cn(
        "hidden w-64 shrink-0 overflow-y-auto border-s border-popover-border p-3 text-sm md:block",
        className
      )}
      {...props}
    />
  )
}

export {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandFooter,
  CommandFooterItem,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandItemValue,
  CommandList,
  CommandPreview,
  CommandSeparator,
  CommandShortcut,
  CommandStatus,
}
