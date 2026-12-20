"use client"

import * as React from "react"
import { InformationCircleIcon, SquareLock02Icon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { Label } from "@/components/ui/label"
import { Tooltip, TooltipContent, TooltipTrigger, TruncationTooltip } from "@/components/ui/tooltip"
import { useClipped } from "@/hooks/use-clipped"
import { useDescribes } from "@/hooks/use-describes"
import { linksBelow } from "@/lib/styles"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

/** Questions that belong together, under one heading. Screen readers say the heading with each of them. */
function FieldSet({ className, ...props }: React.ComponentProps<"fieldset">) {
  return (
    <fieldset
      data-slot="field-set"
      className={cn("vstack gap-4 has-[>:is([data-slot=checkbox-group],[data-slot=radio-group])]:gap-3", className)}
      {...props}
    />
  )
}

/** The heading of a FieldSet. Put it first. */
function FieldLegend({
  variant = "legend",
  className,
  ...props
}: React.ComponentProps<"legend"> & {
  /** `label` is as small as the label of a field. */
  variant?: "legend" | "label"
}) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn("mb-1.5 font-medium", variant === "label" ? "text-sm" : "text-base", className)}
      {...props}
    />
  )
}

/** The space between the fields, and between the two rows of a group with columns. */
const densities = {
  form: { group: "gap-5 *:data-[slot=field-group]:gap-4", columns: "gap-y-5" },
  record: { group: "gap-1", columns: "gap-y-1" },
  flush: { group: "", columns: "" },
} as const

/**
 * Stacks fields. `density="form"` leaves 20px between them, `record` 4px for label-beside-value lists,
 * `flush` none. `labelWidth` sets the label column for inline fields. `columns={2}` sets them in pairs
 * as soon as the group is 576px wide.
 */
function FieldGroup({
  density = "form",
  labelWidth = "8rem",
  columns = 1,
  className,
  style,
  children,
  ...props
}: Div & { density?: keyof typeof densities; labelWidth?: string; columns?: 1 | 2 }) {
  const gaps = densities[density]
  return (
    <div
      data-slot="field-group"
      style={{ "--field-label-width": labelWidth, ...style } as React.CSSProperties}
      className={cn("@container/field-group vstack w-full min-w-0", gaps.group, className)}
      {...props}
    >
      {columns === 1 ? (
        children
      ) : (
        <div
          data-slot="field-columns"
          className={cn("grid grid-cols-1 gap-x-8 @xl/field-group:grid-cols-2", gaps.columns)}
        >
          {children}
        </div>
      )}
    </div>
  )
}

const orientations = {
  /** Label above the control. For forms. */
  vertical: "flex-col [&>:not(.sr-only)]:w-full",
  /** Control and label on one line. For checkboxes and switches. With a text under the label the control moves up. */
  horizontal:
    "items-center has-[>[data-slot=field-content]]:items-start has-[>[data-slot=field-content]]:[&>:is([role=checkbox],[role=radio],[role=switch])]:mt-px *:data-[slot=field-label]:flex-auto",
  /** Vertical when narrow, label beside the control from 448px. */
  responsive:
    "flex-col @max-md/field-group:[&>:not(.sr-only)]:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:*:data-[slot=field-label]:flex-auto",
  /** A 32px row with a muted 13px label in a fixed column. For records and panels. */
  inline:
    "min-h-8 items-start [&>:not([data-slot=field-label])]:min-h-8 [&>:not([data-slot=field-label])]:min-w-0 [&>:not([data-slot=field-label])]:flex-1 [&>:not([data-slot=field-label])]:content-center",
} as const

const InlineContext = React.createContext(false)

/** One question: label, control, and what there is to say about it. */
function Field({
  orientation = "vertical",
  invalid,
  disabled,
  highlight,
  className,
  ...props
}: Div & {
  orientation?: keyof typeof orientations
  /** For your own rules. What people see is the red edge of the control, with `aria-invalid`, and the FieldError under it. */
  invalid?: boolean
  disabled?: boolean
  /** Tints the control: somebody else changed this value. Say who or what nearby. */
  highlight?: Hue
}) {
  return (
    <InlineContext value={orientation === "inline"}>
      <div
        data-slot="field"
        data-orientation={orientation}
        data-invalid={invalid || undefined}
        data-disabled={disabled || undefined}
        data-highlight={highlight}
        role="group"
        className={cn(
          "group/field flex w-full gap-2",
          orientations[orientation],
          highlight && `hue-${highlight}`,
          className
        )}
        {...props}
      />
    </InlineContext>
  )
}

/** Label and help of a checkbox or a switch, one above the other, next to the control. */
function FieldContent({ className, ...props }: Div) {
  return (
    <div
      data-slot="field-content"
      className={cn("grid flex-1 content-start gap-0.5 leading-snug", className)}
      {...props}
    />
  )
}

/** Goes grey with its field, and through a task that is done. */
const named = "flex icons-16 w-fit gap-2 leading-snug group-data-disabled/field:opacity-50"
const struck =
  "group-has-[>[data-strike][data-checked]]/field:text-muted-foreground group-has-[>[data-strike][data-checked]]/field:line-through"

/**
 * `required` adds the red asterisk, `hint` an info mark with a tooltip, `locked` a small lock.
 * In an inline field a label that is too long is cut off, and the same mark then shows all of it.
 */
function FieldLabel({
  className,
  required,
  hint,
  hintLabel = "More information",
  locked,
  lockedLabel = "Locked",
  children,
  ...props
}: React.ComponentProps<typeof Label> & {
  required?: boolean
  hint?: React.ReactNode
  /** The name of the info mark. */
  hintLabel?: string
  locked?: boolean
  /** The name of the lock. */
  lockedLabel?: string
}) {
  const { ref, clipped } = useClipped<HTMLSpanElement>()
  const inline = React.use(InlineContext)
  return (
    <Label
      data-slot="field-label"
      className={cn(
        named,
        struck,
        inline && "min-h-8 w-(--field-label-width) min-w-0 shrink-0 gap-1 py-1 small-print leading-6 font-normal",
        className
      )}
      {...props}
    >
      <span
        ref={ref}
        data-slot="field-label-text"
        className={
          inline ? "block min-w-0 truncate [&>svg]:me-2 [&>svg]:inline-block [&>svg]:align-[-0.1875em]" : "contents"
        }
      >
        {children}
      </span>
      {(required || hint || locked || clipped) && (
        <span
          data-slot="field-label-suffix"
          className={cn("inline-hstack icons-14 shrink-0 gap-1", !inline && "-ms-1")}
        >
          {required && (
            <span aria-hidden className="text-destructive">
              *
            </span>
          )}
          {locked && <Icon icon={SquareLock02Icon} aria-label={lockedLabel} className="text-muted-foreground" />}
          {(hint || clipped) && (
            <Tooltip>
              <TooltipTrigger
                aria-label={hintLabel}
                className="rounded-full text-subtle-foreground focus-glow hover:text-foreground"
              >
                <Icon icon={InformationCircleIcon} />
              </TooltipTrigger>
              <TooltipContent className={cn(clipped && hint && "flex-col items-start gap-1")}>
                {clipped && <span className={cn(hint && "font-semibold")}>{children}</span>}
                {hint && <span className={cn(clipped && "text-muted-foreground")}>{hint}</span>}
              </TooltipContent>
            </Tooltip>
          )}
        </span>
      )}
    </Label>
  )
}

/** Looks like a label without pointing at a control. */
function FieldTitle({ className, ...props }: Div) {
  return <div data-slot="field-title" className={cn("items-center text-sm font-medium", named, className)} {...props} />
}

/** What it is for, or what is allowed. `tone` is for a check that just ran: the name is free, the limit is close. */
function FieldDescription({
  tone = "default",
  id,
  className,
  ...props
}: React.ComponentProps<"p"> & { tone?: "default" | "success" | "warning" }) {
  return (
    <p
      id={useDescribes(id, true)}
      data-slot="field-description"
      className={cn(
        "text-start text-sm leading-normal font-normal",
        { default: "text-muted-foreground", success: "text-success-foreground", warning: "text-warning-foreground" }[
          tone
        ],
        // Between the label and the control, or under a legend, it belongs to what is above it.
        "nth-last-2:-mt-1 [[data-variant=legend]+&]:-mt-1.5",
        linksBelow,
        className
      )}
      {...props}
    />
  )
}

/** A line between two fields, with a word in the middle if there is one: "or". */
function FieldSeparator({ className, children, ...props }: Div) {
  const line = "h-px flex-1 bg-border"
  return (
    <div
      data-slot="field-separator"
      role={children ? undefined : "separator"}
      className={cn("-my-2 hstack h-5 gap-2 small-print", className)}
      {...props}
    >
      <span aria-hidden className={line} />
      {children}
      {children && <span aria-hidden className={line} />}
    </div>
  )
}

/** What is wrong. Pass children, or the `errors` array of your form library. Duplicates are shown once. */
function FieldError({
  errors = [],
  id,
  className,
  children,
  ...props
}: Div & { errors?: Array<{ message?: string } | undefined> }) {
  const found = new Set<string>()
  for (const error of errors) if (error?.message) found.add(error.message)
  const list = [...found].map((message) => <li key={message}>{message}</li>)
  const said = children ?? (list.length > 1 ? <ul className="ms-4 list-disc space-y-1">{list}</ul> : [...found][0])
  const own = useDescribes(id, Boolean(said))
  if (!said) return null
  return (
    <div
      {...props}
      id={own}
      data-slot="field-error"
      role="alert"
      className={cn("text-sm font-normal text-destructive", className)}
    >
      {said}
    </div>
  )
}

/**
 * Gives a control room for small marks at its end: where the value comes from, that it is locked, that there is
 * a draft to bring back. `tone="warning"` outlines a value people should look at, without calling it wrong.
 */
function FieldControl({
  className,
  marks,
  tone = "default",
  children,
  ...props
}: Div & { marks?: React.ReactNode; tone?: "default" | "warning" }) {
  const count = React.Children.toArray(marks).length
  return (
    <div
      data-slot="field-control"
      data-tone={tone}
      className={cn(
        "relative min-w-0",
        count > 0 && "[&_:is(input,textarea,[data-slot$=-trigger])]:pe-(--field-marks)",
        "data-[tone=warning]:[&_:is(input,textarea,[data-slot$=-trigger])]:border-warning-icon",
        className
      )}
      style={{ "--field-marks": `${0.5 + count * 1.25}rem` } as React.CSSProperties}
      {...props}
    >
      {children}
      {count > 0 && (
        <span
          data-slot="field-control-marks"
          className="pointer-events-none absolute inset-y-0 end-1.5 hstack *:pointer-events-auto"
        >
          {marks}
        </span>
      )}
    </div>
  )
}

/** One 20px mark with its explanation. With `onClick` it is a button, such as "Bring back what I typed". */
function FieldMark({
  className,
  label,
  onClick,
  children,
  ...props
}: Omit<React.ComponentProps<"button">, "aria-label" | "type"> & {
  /** What the mark means. Shown in a tooltip and read out. */
  label: string
  children: React.ReactNode
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        data-slot="field-mark"
        aria-label={label}
        onClick={onClick}
        className={cn(
          "centered icons-14 size-5 rounded-sm text-muted-foreground focus-glow",
          onClick ? "cursor-pointer transition-colors hover:bg-muted hover:text-foreground" : "cursor-default",
          className
        )}
        {...props}
      >
        {children}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

/** The value of a read-only or click-to-edit field. It lines up with inputs of the same row. */
function FieldInlineText({
  className,
  placeholder,
  children,
  onClick,
  ...props
}: Omit<React.ComponentProps<"button">, "type"> & { placeholder?: string }) {
  const empty = children === undefined || children === null || children === ""
  const classes = cn(
    "relative isolate hstack icons-16 min-h-8 w-fit max-w-full gap-1 rounded-sm py-1 text-start text-sm leading-6",
    onClick &&
      "cursor-text focus-behind before:pointer-events-none before:absolute before:inset-x-[-6px] before:inset-y-1 before:-z-1 before:hidden before:rounded-sm before:bg-(--surface-hover) hover:before:block focus-visible:before:block",
    empty && "text-subtle-foreground",
    className
  )
  const text = React.useRef<HTMLSpanElement>(null)
  return (
    <TruncationTooltip targetRef={text}>
      <TooltipTrigger
        render={
          onClick ? (
            <button type="button" data-slot="field-inline-text" onClick={onClick} className={classes} {...props} />
          ) : (
            <div data-slot="field-inline-text" id={props.id} className={classes} />
          )
        }
      >
        <span ref={text} className="min-w-0 truncate">
          {empty ? placeholder : children}
        </span>
      </TooltipTrigger>
      <TooltipContent>{children}</TooltipContent>
    </TruncationTooltip>
  )
}

export {
  Field,
  FieldContent,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldInlineText,
  FieldLabel,
  FieldLegend,
  FieldMark,
  FieldSeparator,
  FieldSet,
  FieldTitle,
}
