"use client"

import * as React from "react"
import { Collapsible as Base } from "@base-ui/react/collapsible"
import { ArrowDown01Icon, ArrowLeft01Icon, ArrowRight01Icon, SquareLock02Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { CollapsibleContent } from "@/components/ui/collapsible"
import { Icon } from "@/components/ui/icon"
import { inputVariants } from "@/components/ui/input"
import { Tooltip, TooltipContent, TooltipTrigger, TruncatedText } from "@/components/ui/tooltip"
import type { Hue } from "@/lib/tokens"
import { shorten } from "@/lib/shorten"
import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

/** The same margin for everything in the panel. */
const inset = "px-(--inspector-inset,--spacing(3))"
const header = `${inset} relative hstack h-header-row shrink-0 gap-1.5 inset-shadow-[0_-1px_0_var(--border)]`
const line = `${inset} grid min-h-(--inspector-row,--spacing(8)) min-w-0 grid-cols-[var(--inspector-label,5.25rem)_minmax(0,1fr)] items-center gap-2`
const name =
  "hstack icons-14 min-h-(--inspector-row,--spacing(8)) min-w-0 gap-1 self-start overflow-hidden small-print leading-4 group-data-[density=record]/inspector:text-sm"
/** Fields in a panel are 32px high with small text, and the text starts 8px in. A pill stays as wide as its value. */
const field = [
  "text-xs [&_[data-slot=chip]]:text-xs [&_[data-slot=input-group]]:rounded-lg [&_[data-slot=slider-label]]:text-xs",
  "[&_[data-slot=input]]:rounded-lg [&_[data-slot=input]]:ps-2 [&_[data-slot=input]]:text-xs [&_[data-slot=number-field-input]]:ps-2 [&_[data-slot=number-field-input]]:text-xs",
  "[&_[data-slot=select-trigger]:not([data-variant=pill])]:w-full [&_[data-slot=select-trigger]:not([data-variant=pill])]:rounded-lg [&_[data-slot=select-trigger]:not([data-variant=pill])]:ps-2 [&_[data-slot=select-trigger]:not([data-variant=pill])]:text-xs",
  "[&_[data-slot=combobox-trigger]:not([data-variant=pill])]:w-full [&_[data-slot=combobox-trigger]:not([data-variant=pill])]:rounded-lg [&_[data-slot=combobox-trigger]:not([data-variant=pill])]:ps-2 [&_[data-slot=combobox-trigger]:not([data-variant=pill])]:text-xs [&_[data-slot=combobox-trigger]:not([data-variant=pill]):has([data-slot=chip])]:ps-1.25",
  "[&_[data-slot=textarea]]:resize-none [&_[data-slot=textarea]]:rounded-lg [&_[data-slot=textarea]]:px-2 [&_[data-slot=textarea]]:py-1.75 [&_[data-slot=textarea]]:text-xs",
].join(" ")

/**
 * The panel next to a canvas or a record: sections with a label on the left and its value or control on the right. Rows
 * keep 12px to the sides, and the labels stand in a column of 5.25rem. Set `--inspector-inset` or `--inspector-label`
 * on the panel around it to change that.
 */
function Inspector({
  className,
  density = "settings",
  ...props
}: Div & {
  /** `settings` is small text with room for fields. `record` is a close list of facts, whose values are pills or words. */
  density?: "settings" | "record"
}) {
  return (
    <div
      data-slot="inspector"
      data-density={density}
      className={cn(
        "group/inspector vstack min-w-0",
        density === "record"
          ? "text-sm [--inspector-end:--spacing(4.5)] [--inspector-gap:--spacing(0.5)] [--inspector-row:--spacing(7.5)]"
          : "text-xs",
        // While a drill panel is open it is the only thing in the inspector.
        "[&>:not([data-slot=inspector-drill-panel]):has(~[data-slot=inspector-drill-panel])]:hidden",
        className
      )}
      {...props}
    />
  )
}

/**
 * Names what is selected. 44px, so it lines up with the page header next to it. With an `eyebrow` it says what kind of
 * thing it is, too, and the icon grows.
 */
function InspectorIdentityHeader({
  className,
  icon,
  color,
  parent,
  eyebrow,
  title,
  readOnly,
  actions,
  children,
  ...props
}: Omit<Div, "title" | "color"> & {
  icon?: React.ReactNode
  /** Tints the field behind the icon. */
  color?: Hue
  /** What it belongs to, usually a button that selects it. An arrow follows. */
  parent?: React.ReactNode
  /** A small line above the title. */
  eyebrow?: React.ReactNode
  title?: React.ReactNode
  /** Why nothing here can be changed. Shows a lock that tells. */
  readOnly?: string
  actions?: React.ReactNode
}) {
  return (
    <div
      data-slot="inspector-identity-header"
      className={cn(header, "last:after:hidden [&+[data-slot=inspector-section]]:border-t-0", className)}
      {...props}
    >
      {parent && (
        <>
          {parent}
          <Icon flip icon={ArrowRight01Icon} className="size-3.5 text-muted-foreground" />
        </>
      )}
      {icon && (
        <span
          data-slot="inspector-icon"
          className={cn(
            "centered shrink-0",
            eyebrow ? "icons-16 size-8 rounded-lg" : "icons-12 size-5 rounded-sm",
            color ? `hue-${color} bg-hue-soft text-hue-solid` : "bg-muted text-muted-foreground"
          )}
        >
          {icon}
        </span>
      )}
      {(title || eyebrow) && (
        <div className={cn("vstack take-rest", eyebrow && "ms-1")}>
          {eyebrow && (
            <span data-slot="inspector-eyebrow" className="truncate small-print">
              {eyebrow}
            </span>
          )}
          {title && (
            <h2 data-slot="inspector-title" className="min-w-0 text-sm font-medium">
              <TruncatedText>{title}</TruncatedText>
            </h2>
          )}
        </div>
      )}
      {children}
      {(readOnly || actions) && (
        <span className="ms-auto hstack shrink-0 gap-0.5">
          {readOnly && (
            <Tooltip>
              <TooltipTrigger
                render={<Button data-slot="inspector-lock" variant="muted" size="icon-sm" aria-label={readOnly} />}
              >
                <Icon icon={SquareLock02Icon} />
              </TooltipTrigger>
              <TooltipContent>{readOnly}</TooltipContent>
            </Tooltip>
          )}
          {actions}
        </span>
      )}
    </div>
  )
}

/** A titled group. `collapsible` turns the title into a toggle. */
function InspectorSection({
  className,
  title,
  actions,
  collapsible = false,
  defaultOpen = true,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title?: React.ReactNode
  actions?: React.ReactNode
  collapsible?: boolean
  defaultOpen?: boolean
}) {
  const content = (
    <div data-slot="inspector-section-content" className="vstack min-w-0 gap-(--inspector-gap,--spacing(3))">
      {children}
    </div>
  )
  const shell = cn("vstack gap-2 pt-3 pb-(--inspector-end,--spacing(3)) not-first:border-t", className)
  if (!collapsible) {
    return (
      <section data-slot="inspector-section" className={shell} {...props}>
        {title && (
          <div data-slot="inspector-section-header" className={cn("ends h-6 min-w-0 gap-2", inset)}>
            <h3 data-slot="inspector-section-title" className="min-w-0 truncate text-sm font-semibold">
              {title}
            </h3>
            {actions}
          </div>
        )}
        {content}
      </section>
    )
  }
  return (
    <Base.Root
      data-slot="inspector-section"
      defaultOpen={defaultOpen}
      render={<section {...props} />}
      className={cn(shell, "gap-0")}
    >
      <div data-slot="inspector-section-header" className={cn("ends h-6 min-w-0 gap-2", inset)}>
        <Base.Trigger
          data-slot="inspector-section-title"
          className="group/inspector-title hit-area-1 hstack icons-12 min-w-0 cursor-pointer gap-1 rounded-xs text-sm font-semibold focus-glow"
        >
          <span className="truncate">{title}</span>
          <Icon
            icon={ArrowDown01Icon}
            className="text-muted-foreground transition-transform duration-fast ease-smooth-out group-not-data-panel-open/inspector-title:-rotate-90"
          />
        </Base.Trigger>
        {actions}
      </div>
      <CollapsibleContent className="pt-2">{content}</CollapsibleContent>
    </Base.Root>
  )
}

/** Label on the left, control on the right. `label` gets the `htmlFor` you pass. */
function InspectorRow({
  className,
  label,
  htmlFor,
  children,
  ...props
}: Div & { label: React.ReactNode; htmlFor?: string }) {
  return (
    <div data-slot="inspector-row" className={cn(line, className)} {...props}>
      <label data-slot="inspector-label" htmlFor={htmlFor} className={name}>
        {shorten(label, TruncatedText)}
      </label>
      <div data-slot="inspector-control" className={cn("w-full min-w-0 justify-self-end", field)}>
        {children}
      </div>
    </div>
  )
}

/** A row that runs something. */
function InspectorActionRow({
  className,
  icon,
  variant = "default",
  children,
  ...props
}: React.ComponentProps<"button"> & {
  icon?: React.ReactNode
  /** `destructive` for what deletes something. Put it last. */
  variant?: "default" | "destructive"
}) {
  return (
    <div className="px-1">
      <button
        type="button"
        data-slot="inspector-action-row-button"
        data-variant={variant}
        className={cn(
          "hstack icons-16 h-8 w-full cursor-pointer gap-2 rounded-md px-2 text-start text-xs font-medium focus-glow transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-50",
          variant === "destructive" ? "text-destructive" : "[&>svg]:text-muted-foreground",
          className
        )}
        {...props}
      >
        {icon}
        <span className="min-w-0 truncate">{children}</span>
      </button>
    </div>
  )
}

/** Label above the control, for anything that needs the full width. */
function InspectorStackedRow({
  className,
  label,
  htmlFor,
  aside,
  children,
  ...props
}: Div & {
  label: React.ReactNode
  /** The `id` of the control the label belongs to. */
  htmlFor?: string
  /** Opposite the label: a few words or a small button. */
  aside?: React.ReactNode
}) {
  return (
    <div data-slot="inspector-stacked-row" className={cn("vstack min-w-0 gap-1", inset, field, className)} {...props}>
      <div className="hstack min-h-6 min-w-0 gap-1">
        <label data-slot="inspector-label" htmlFor={htmlFor} className={cn(name, "min-h-5 flex-1 self-auto")}>
          {shorten(label, TruncatedText)}
        </label>
        {aside && <span className="hstack shrink-0 small-print">{aside}</span>}
      </div>
      {children}
    </div>
  )
}

/** A value that cannot be changed here. It lines up with the text inside the fields around it. */
function InspectorReadOnly({ className, children, ...props }: Div) {
  return (
    <div
      data-slot="inspector-read-only"
      className={cn(
        "hstack icons-14 min-h-(--inspector-row,--spacing(8)) min-w-0 gap-1.5 truncate px-2 text-xs text-foreground group-data-[density=record]/inspector:px-2.25 group-data-[density=record]/inspector:text-sm",
        className
      )}
      {...props}
    >
      {shorten(children)}
    </div>
  )
}

/** Opens a panel with more settings. It looks like the fields around it and shows what is set in there. */
function InspectorDrillRow({
  className,
  label,
  value,
  ...props
}: Omit<React.ComponentProps<"button">, "value" | "children"> & {
  label: React.ReactNode
  value: React.ReactNode
}) {
  const id = React.useId()
  return (
    <div data-slot="inspector-row" className={line}>
      <span data-slot="inspector-label" id={`${id}-label`} className={name}>
        {shorten(label, TruncatedText)}
      </span>
      <div data-slot="inspector-control" className="w-full min-w-0 justify-self-end">
        <button
          type="button"
          data-slot="inspector-drill-row"
          aria-labelledby={`${id}-label ${id}-value`}
          className={cn(
            inputVariants({ variant: "subtle" }),
            "hstack cursor-pointer gap-1.5 ps-2 text-start text-xs hover:bg-field-hover data-popup-open:bg-field-hover",
            className
          )}
          {...props}
        >
          <span id={`${id}-value`} className="take-rest truncate">
            {value}
          </span>
          <Icon flip icon={ArrowRight01Icon} className="size-4 shrink-0 text-muted-foreground" />
        </button>
      </div>
    </div>
  )
}

/**
 * Takes over the inspector while it is open. Put it after the sections: they only hide, so nothing typed there is lost
 * and the focus finds its row again.
 */
function InspectorDrillPanel({
  ref: given,
  className,
  title,
  onBack,
  backLabel = "Back",
  actions,
  onKeyDown,
  children,
  ...props
}: Omit<Div, "title"> & {
  title: React.ReactNode
  /** The arrow, or Escape. */
  onBack: () => void
  /** The name of the arrow that leads back. */
  backLabel?: string
  actions?: React.ReactNode
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(given, () => ref.current!, [])
  const id = React.useId()
  const opener = React.useRef<HTMLElement>(null)
  // Before the browser paints: after that the hidden row has lost the focus and nobody knows who had it.
  React.useLayoutEffect(() => {
    const panel = ref.current!
    const from = document.activeElement
    if (from instanceof HTMLElement && from !== document.body && !panel.contains(from)) opener.current = from
    panel.querySelector<HTMLElement>("button")?.focus({ preventScroll: true })
    return () =>
      queueMicrotask(() => {
        if (!panel.isConnected && opener.current?.isConnected) opener.current.focus({ preventScroll: true })
      })
  }, [])
  return (
    <div
      ref={ref}
      role="group"
      aria-labelledby={id}
      data-slot="inspector-drill-panel"
      className={cn("vstack min-h-0 take-rest", className)}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        const open = event.target instanceof Element && event.target.closest("[aria-haspopup][aria-expanded=true]")
        if (event.key !== "Escape" || event.defaultPrevented || open) return
        event.preventDefault()
        onBack()
      }}
      {...props}
    >
      <div className={header}>
        <Tooltip>
          <TooltipTrigger render={<Button variant="muted" size="icon-sm" aria-label={backLabel} onClick={onBack} />}>
            <Icon flip icon={ArrowLeft01Icon} />
          </TooltipTrigger>
          <TooltipContent>{backLabel}</TooltipContent>
        </Tooltip>
        <span id={id} data-slot="inspector-drill-title" className="take-rest truncate text-sm font-medium">
          {title}
        </span>
        {actions}
      </div>
      <div
        data-slot="inspector-drill-body"
        className="min-h-0 take-rest overflow-y-auto [&>[data-slot=inspector-section]:first-child]:border-t-0"
      >
        {children}
      </div>
    </div>
  )
}

export {
  Inspector,
  InspectorActionRow,
  InspectorDrillPanel,
  InspectorDrillRow,
  InspectorIdentityHeader,
  InspectorReadOnly,
  InspectorRow,
  InspectorSection,
  InspectorStackedRow,
}
