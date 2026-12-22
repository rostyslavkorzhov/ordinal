"use client"

import * as React from "react"
import { Combobox as Base } from "@base-ui/react/combobox"
import { Cancel01Icon, Tick02Icon, UnfoldMoreIcon } from "@hugeicons/core-free-icons"
import { type VariantProps } from "class-variance-authority"

import { chipVariants } from "@/components/ui/chip"
import { Icon } from "@/components/ui/icon"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { MenuEmpty, MenuSearchRow, MenuStatus, menuSearchInput } from "@/components/ui/menu-parts"
import { selectTriggerVariants } from "@/components/ui/select"
import { TruncatedText } from "@/components/ui/tooltip"
import { useFrame } from "@/hooks/use-frame"
import { RowActions, useRowActions } from "@/hooks/use-row-actions"
import { useScrollEdges } from "@/hooks/use-scroll-edges"
import { popupMotion } from "@/lib/motion"
import { focusInside, menuCheck, menuItem, menuItemAction, menuLabel, menuSeparator, popupSurface } from "@/lib/styles"
import { shorten } from "@/lib/shorten"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

const OpenerContext = React.createContext<string | undefined>(undefined)

const ChipsSizeContext = React.createContext<"sm" | "default" | "lg">("default")

/** A list with a search. Type into the field itself, or open the list from a button and search inside it. */
function Combobox<Value, Multiple extends boolean | undefined = false, Item = Value>({
  onOpenChange,
  ...props
}: Base.Root.Props<Value, Multiple, Item>) {
  const [opener, setOpener] = React.useState<string>()
  return (
    <OpenerContext value={opener}>
      <RowActions>
        <Base.Root<Value, Multiple, Item>
          onOpenChange={(open, details) => {
            const from = details.event.target
            if (open && from instanceof Element) setOpener(from.closest("[data-slot=combobox-trigger]")?.id)
            onOpenChange?.(open, details)
          }}
          {...props}
        />
      </RowActions>
    </OpenerContext>
  )
}

/** The name of what is chosen, or what the function between the tags makes of it. */
function ComboboxValue({ children, ...props }: Base.Value.Props) {
  if (children === undefined)
    return (
      <TruncatedText>
        <Base.Value {...props} />
      </TruncatedText>
    )
  return (
    <Base.Value {...props}>
      {typeof children === "function"
        ? (value) => shorten(children(value), TruncatedText)
        : shorten(children, TruncatedText)}
    </Base.Value>
  )
}

/** A button that opens a searchable list. Same looks and sizes as the select trigger. */
function ComboboxTrigger({
  className,
  variant = "outline",
  size = variant === "pill" ? "xs" : "default",
  color,
  compact = false,
  children,
  ...props
}: Omit<Base.Trigger.Props, "color"> &
  Omit<VariantProps<typeof selectTriggerVariants>, "colored" | "compact"> & {
    /** The colour of the value, for a pill. */
    color?: Hue
    /** A pill that shows only the ring or the face. The words stay for screen readers. */
    compact?: boolean
  }) {
  const id = React.useId()
  return (
    <Base.Trigger
      id={id}
      data-slot="combobox-trigger"
      data-variant={variant}
      data-size={size}
      className={cn(
        selectTriggerVariants({ variant, size, compact, colored: color !== undefined && color !== "gray" }),
        color && `hue-${color}`,
        className
      )}
      {...props}
    >
      <span
        data-slot="select-value"
        className={cn("hstack take-rest truncate text-start", variant === "pill" ? "gap-1.25" : "gap-1.5")}
      >
        {shorten(children, TruncatedText)}
      </span>
      {variant !== "pill" && (
        <Icon
          data-slot="combobox-chevron"
          icon={UnfoldMoreIcon}
          className="pointer-events-none size-4 text-muted-foreground"
        />
      )}
    </Base.Trigger>
  )
}

/** The cross that empties it. */
function ComboboxClear(props: Base.Clear.Props) {
  return (
    <Base.Clear
      data-slot="combobox-clear"
      aria-label="Clear"
      render={<InputGroupButton variant="ghost" size="icon-xs" />}
      {...props}
    >
      <Icon icon={Cancel01Icon} className="size-3 in-data-[size=icon-3xs]:size-2.5" />
    </Base.Clear>
  )
}

/** The arrow and the cross stay 4px inside the field, also where it is low. */
const inputButtonSize = { xs: "icon-3xs", sm: "icon-2xs", default: "icon-xs", lg: "icon-xs" } as const

/** The field people type into, with the list under it. */
function ComboboxInput({
  size = "default",
  showTrigger = true,
  showClear = false,
  openLabel = "Open list",
  clearLabel = "Clear",
  disabled,
  className,
  children,
  ...props
}: Omit<Base.Input.Props, "size"> &
  Pick<React.ComponentProps<typeof InputGroup>, "size"> & {
    /** The arrow that opens the list. */
    showTrigger?: boolean
    /** The cross that empties the field. It takes the place of the arrow. */
    showClear?: boolean
    /** The name of the arrow. */
    openLabel?: string
    /** The name of the cross. */
    clearLabel?: string
  }) {
  const buttonSize = inputButtonSize[size ?? "default"]
  const arrow = (
    <InputGroupButton size={buttonSize} className="group-has-data-[slot=combobox-clear]/input-group:hidden">
      <Icon icon={UnfoldMoreIcon} />
    </InputGroupButton>
  )
  return (
    <InputGroup size={size} className={cn("w-auto", className)}>
      <Base.Input disabled={disabled} render={<InputGroupInput />} {...props} />
      <InputGroupAddon align="inline-end">
        {showClear && (
          <ComboboxClear
            disabled={disabled}
            aria-label={clearLabel}
            render={<InputGroupButton variant="ghost" size={buttonSize} />}
          />
        )}
        {showTrigger && <Base.Trigger disabled={disabled} aria-label={openLabel} render={arrow} />}
      </InputGroupAddon>
      {children}
    </InputGroup>
  )
}

/** 28px wider than the field it belongs to, so that the tick does not take room from the words. */
function ComboboxContent({
  width = "anchor",
  side,
  sideOffset = 6,
  align = "start",
  alignOffset,
  anchor,
  className,
  ...props
}: Base.Popup.Props &
  Pick<Base.Positioner.Props, "align" | "alignOffset" | "anchor" | "side" | "sideOffset"> & {
    /** `content` is as wide as the longest row, for a list that opens from a small button. */
    width?: "anchor" | "content"
  }) {
  const opener = React.use(OpenerContext)
  return (
    <Base.Portal container={useFrame()}>
      <Base.Positioner {...{ side, sideOffset, align, alignOffset, anchor }} collisionPadding={8} className="z-50">
        <Base.Popup
          // With the search inside, the popup is a dialog, and a dialog needs a name.
          render={(popup) => (
            <div
              {...popup}
              aria-labelledby={
                popup["aria-labelledby"] ?? (popup.role === "dialog" && !popup["aria-label"] ? opener : undefined)
              }
            />
          )}
          data-slot="combobox-content"
          className={cn(
            popupSurface,
            popupMotion,
            "relative vstack max-h-[min(--spacing(72),var(--available-height))] max-w-(--available-width) overflow-hidden",
            width === "content" && "w-max min-w-64",
            width === "anchor" && "w-(--anchor-width)",
            width === "anchor" &&
              (anchor
                ? "min-w-[min(var(--anchor-width),var(--available-width))]"
                : "min-w-[min(max(--spacing(36),calc(var(--anchor-width)+--spacing(7))),var(--available-width))] has-[>:is([data-slot=combobox-footer],[data-slot=combobox-actions])]:min-w-[min(max(--spacing(48),calc(var(--anchor-width)+--spacing(7))),var(--available-width))]"),
            className
          )}
          {...props}
        />
      </Base.Positioner>
    </Base.Portal>
  )
}

/** The search row for lists opened from a button. */
function ComboboxSearch({ className, placeholder = "Search…", ...props }: Base.Input.Props) {
  return (
    <MenuSearchRow>
      <Base.Input
        data-slot="combobox-input"
        placeholder={placeholder}
        className={cn(menuSearchInput, className)}
        {...props}
      />
    </MenuSearchRow>
  )
}

/** A strip above the list, for what concerns all of it: how many are picked, "All" and "None". */
function ComboboxActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="combobox-actions"
      className={cn("ends min-w-0 shrink-0 gap-2 border-b border-popover-border p-1", className)}
      {...props}
    />
  )
}

/** The rows. An edge fades while there is more behind it. */
function ComboboxList({ className, ref, ...props }: Base.List.Props) {
  const grid = useRowActions()
  return (
    <Base.List
      ref={useScrollEdges(ref)}
      {...(grid && { role: "grid" })}
      data-slot="combobox-list"
      className={cn(
        "min-h-0 flex-1 edge-fade-y scroll-py-1 overflow-y-auto overscroll-contain p-1 outline-none not-data-overflow-y-end:[--fade-end:0px]! not-data-overflow-y-start:[--fade-start:0px]! data-empty:p-0",
        className
      )}
      {...props}
    />
  )
}

/**
 * `indicator="checkbox"` puts a box in front, for lists with several answers. `action` is a small button at the
 * end of the row, such as "Edit". It shows while the pointer is on the row.
 */
function ComboboxItem({
  className,
  indicator = "check",
  action,
  children,
  ...props
}: Base.Item.Props & {
  indicator?: "check" | "checkbox" | "none"
  /** A small button for the item itself, such as "Rename". With the keyboard it is one Tab away from the search. */
  action?: React.ReactNode
}) {
  const grid = useRowActions(Boolean(action))
  const item = (
    <Base.Item
      data-slot="combobox-item"
      className={cn(
        "peer/combobox-item group/combobox-item",
        menuItem,
        "w-full has-data-[slot=avatar]:py-1 has-data-[slot=chip]:py-1 has-data-[slot=chip]:data-highlighted:highlight-over",
        (indicator === "check" || action) && "pe-9",
        indicator === "check" && action && "data-selected:pe-15",
        className
      )}
      {...props}
    >
      {indicator === "checkbox" && (
        <span
          aria-hidden
          data-slot="combobox-item-checkbox"
          className="centered size-4 shrink-0 rounded-xs border border-small-border bg-control transition-[background-color,border-color] duration-quick ease-out [corner-shape:squircle] in-data-selected:border-interactive-solid in-data-selected:bg-interactive-solid"
        >
          <Icon
            icon={Tick02Icon}
            className="hidden size-2.5 text-interactive-solid-foreground [--icon-stroke:3px] group-data-selected/combobox-item:block"
          />
        </span>
      )}
      {typeof children === "string" ? <TruncatedText delay={50}>{children}</TruncatedText> : children}
      {indicator === "check" && (
        <Base.ItemIndicator data-slot="combobox-item-indicator" className={menuCheck} render={<span />}>
          <Icon icon={Tick02Icon} />
        </Base.ItemIndicator>
      )}
    </Base.Item>
  )
  if (!grid) return item
  return (
    <Base.Row data-slot="combobox-item-row" className="group/combobox-item-row relative flex w-full min-w-0">
      {item}
      {action && (
        <div
          role="gridcell"
          data-slot="combobox-item-action"
          className={cn(
            menuItemAction,
            "group-hover/combobox-item-row:flex peer-data-highlighted/combobox-item:flex",
            indicator === "check" && "peer-data-selected/combobox-item:end-8"
          )}
          // The list would give the focus back to the search, and take Enter for a choice.
          onFocus={(event) => event.target.matches(":focus-visible") && event.stopPropagation()}
          onKeyDown={(event) => event.key !== "Escape" && event.stopPropagation()}
        >
          {action}
        </div>
      )}
    </Base.Row>
  )
}

/** The value at the end of a row: how many, how much, until when. */
function ComboboxItemValue({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="combobox-item-value"
      className={cn("ms-auto shrink-0 ps-2 text-muted-foreground tabular-nums", className)}
      {...props}
    />
  )
}

/** A second, quieter line. Put both lines in a `ComboboxItemText`. */
function ComboboxItemText({
  className,
  description,
  children,
  ...props
}: React.ComponentProps<"span"> & { description?: React.ReactNode }) {
  return (
    <span className={cn("vstack take-rest", className)} {...props}>
      <TruncatedText delay={50}>{children}</TruncatedText>
      {description && (
        <span data-slot="menu-item-description" className="small-print font-normal wrap-break-word">
          {description}
        </span>
      )}
    </span>
  )
}

/** Rows that stand in while results are on their way, or the reason why there are none. */
function ComboboxStatus(props: React.ComponentProps<typeof MenuStatus>) {
  return (
    <Base.Status data-slot="combobox-status">
      <MenuStatus {...props} />
    </Base.Status>
  )
}

/** Rows under a heading. Give it the `items` of the group. */
function ComboboxGroup(props: Base.Group.Props) {
  const grid = useRowActions()
  return <Base.Group data-slot="combobox-group" {...(grid && { role: "rowgroup" })} {...props} />
}

function ComboboxLabel({ className, ...props }: Base.GroupLabel.Props) {
  return <Base.GroupLabel data-slot="combobox-label" className={cn(menuLabel, className)} {...props} />
}

/** The rows of a group, made by the function between the tags. */
function ComboboxCollection(props: Base.Collection.Props) {
  return <Base.Collection {...props} />
}

/** Shown while nothing in the list fits the search. */
function ComboboxEmpty({
  title = "No results",
  description,
  children,
  ...props
}: Omit<Base.Empty.Props, "title"> & { title?: React.ReactNode; description?: React.ReactNode }) {
  return (
    <Base.Empty data-slot="combobox-empty" {...props}>
      <MenuEmpty title={title} description={description}>
        {children}
      </MenuEmpty>
    </Base.Empty>
  )
}

/** A strip pinned under the list: a button, a hint, or `ComboboxFooterItem`s that look like the rows above. */
function ComboboxFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="combobox-footer"
      className={cn(
        "hstack flex-none flex-wrap gap-1 border-t border-popover-border p-1.5 has-[>[data-slot=combobox-footer-item]]:flex-col has-[>[data-slot=combobox-footer-item]]:items-stretch has-[>[data-slot=combobox-footer-item]]:gap-0 has-[>[data-slot=combobox-footer-item]]:p-1",
        className
      )}
      {...props}
    />
  )
}

/** An action that stays in sight while the list scrolls, such as "Create order". */
function ComboboxFooterItem({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-slot="combobox-footer-item"
      className={cn(
        menuItem,
        "w-full text-start hover:bg-accent hover:text-accent-foreground disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

function ComboboxSeparator({ className, ...props }: Base.Separator.Props) {
  return <Base.Separator data-slot="combobox-separator" className={cn(menuSeparator, className)} {...props} />
}

const chipsSizes = {
  sm: "min-h-7 px-2 text-xs",
  default: "min-h-8 px-2.5 text-sm",
  lg: "min-h-10 rounded-xl px-2.5 text-sm",
} as const

/** The field that holds several picked values as chips. 28, 32 or 40px high; the chips follow. */
function ComboboxChips({
  className,
  size = "default",
  ...props
}: React.ComponentPropsWithRef<typeof Base.Chips> & { size?: keyof typeof chipsSizes }) {
  return (
    <ChipsSizeContext value={size}>
      <Base.Chips
        data-slot="combobox-chips"
        data-size={size}
        className={cn(
          "hstack w-full flex-wrap gap-1 rounded-lg border border-input bg-control bg-clip-padding py-0.75 transition-colors",
          focusInside,
          "has-aria-invalid:border-destructive has-aria-invalid:ring-(--wrong-glow)",
          "has-[input:disabled]:bg-field-off has-[input:disabled]:opacity-50",
          chipsSizes[size],
          "has-data-[slot=combobox-chip]:px-0.75",
          className
        )}
        {...props}
      />
    </ChipsSizeContext>
  )
}

/** One of the picked values. The arrow keys reach it from the search, Backspace takes it away. */
function ComboboxChip({
  className,
  children,
  color,
  showRemove = true,
  removeLabel = "Remove",
  ...props
}: Omit<Base.Chip.Props, "color"> & {
  color?: Hue
  /** The cross that takes the choice back. */
  showRemove?: boolean
  /** The name of the cross. */
  removeLabel?: string
}) {
  const size = React.use(ChipsSizeContext)
  return (
    <Base.Chip
      data-slot="combobox-chip"
      data-size={size}
      data-variant="default"
      className={cn(
        chipVariants({ variant: "default", size, colored: color !== undefined }),
        color && `hue-${color}`,
        "has-data-[slot=combobox-chip-remove]:pe-px data-highlighted:ring-3 data-highlighted:ring-ring/30",
        className
      )}
      {...props}
    >
      {children}
      {showRemove && (
        <Base.ChipRemove
          data-slot="combobox-chip-remove"
          aria-label={removeLabel}
          className="-ms-0.5 inline-centered icons-12 size-5 shrink-0 cursor-pointer rounded-full opacity-50 transition-opacity outline-none group-data-[size=lg]/chip:icons-14 group-data-[size=lg]/chip:size-6 group-data-[size=sm]/chip:icons-10 group-data-[size=sm]/chip:size-4 hover:bg-current/10 hover:opacity-100"
        >
          <Icon icon={Cancel01Icon} />
        </Base.ChipRemove>
      )}
    </Base.Chip>
  )
}

/** The search between the chips. It takes what is left of the last line. */
function ComboboxChipsInput({ className, ...props }: Base.Input.Props) {
  const size = React.use(ChipsSizeContext)
  return (
    <Base.Input
      data-slot="combobox-chip-input"
      className={cn("min-w-16 flex-1 bare-field", { sm: "h-5", default: "h-6", lg: "h-8" }[size], className)}
      {...props}
    />
  )
}

/** Put it on ComboboxChips and on ComboboxContent: the list then opens under the whole field, not under the search. */
const useComboboxAnchor = () => React.useRef<HTMLDivElement>(null)

export {
  Combobox,
  ComboboxActions,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxClear,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxFooter,
  ComboboxFooterItem,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemText,
  ComboboxItemValue,
  ComboboxLabel,
  ComboboxList,
  ComboboxSearch,
  ComboboxSeparator,
  ComboboxStatus,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
}
