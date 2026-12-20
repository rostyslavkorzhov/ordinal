"use client"

import * as React from "react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"
import { cva } from "class-variance-authority"

import { Button, type ButtonProps } from "@/components/ui/button"
import { Dot } from "@/components/ui/dot"
import { Icon } from "@/components/ui/icon"
import { PopoverContent } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TooltipContent, TooltipTrigger, TruncationTooltip } from "@/components/ui/tooltip"
import { usePart, type PartProps } from "@/hooks/use-part"
import { shorten } from "@/lib/shorten"
import { cn } from "@/lib/utils"

type FilterSize = "xs" | "sm" | "default"

/** The condition. --end is the round end of the pill, half its height, so that the other corners stay as they are. */
const condition = cva(
  [
    "relative inline-flex min-w-0 gap-px rounded-(--end) [corner-shape:round]",
    "[--surface-active:var(--pill-hover)] [--surface-hover-foreground:var(--foreground)] [--surface-hover:var(--pill-hover)]",
    "[&>:first-child]:rounded-s-(--end) [&>[data-slot^=filter-]:not(:has(~[data-slot^=filter-]))]:rounded-e-(--end)",
    "data-inactive:text-muted-foreground data-inactive:outline data-inactive:-outline-offset-1 data-inactive:outline-strong-border data-inactive:outline-dashed data-inactive:[--pill:transparent]",
    "data-locked:[--surface-hover:var(--pill)] data-locked:**:cursor-not-allowed data-locked:**:text-disabled-foreground",
  ],
  { variants: { size: { xs: "[--end:--spacing(3)]", sm: "[--end:--spacing(3.5)]", default: "[--end:--spacing(4)]" } } }
)

/** One part of it. Each has the ground of a pill, and the page shows through the 1px between them, as in a table. */
const part = cva(
  "relative hstack h-(--height) min-w-0 shrink-0 rounded-[3px] border border-transparent bg-(--pill) font-book whitespace-nowrap [--height:calc(var(--end)*2)] [corner-shape:round] focus-visible:z-10",
  {
    variants: {
      size: {
        xs: "icons-14 gap-1 px-1.5 text-xs",
        sm: "icons-14 gap-1.5 px-2 text-xs",
        default: "icons-16 gap-1.5 px-2.5 text-sm",
      },
    },
  }
)

const FilterSizeContext = React.createContext<FilterSize>("sm")
/** The id of the field's name. It names the whole condition for screen readers. */
const FilterNameContext = React.createContext<string | undefined>(undefined)

/** The row of active filters. It wraps onto as many lines as it needs, 6px apart. */
function Filter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="filter" className={cn("hstack flex-row flex-wrap gap-1.5", className)} {...props} />
}

/**
 * One condition: field, operator, value and a remove button. It is a pill like every value that can be changed, cut into
 * its parts. `modified` marks a change nobody has saved yet, `inactive` a filter that is off, `locked` one that can't be changed.
 */
function FilterItem({
  className,
  children,
  size = "sm",
  modified = false,
  modifiedLabel = "Unsaved",
  inactive = false,
  locked = false,
  ...props
}: React.ComponentProps<"div"> & {
  /** 24, 28 and 32px high. */
  size?: FilterSize
  modified?: boolean
  /** What the yellow dot means. */
  modifiedLabel?: string
  inactive?: boolean
  locked?: boolean
}) {
  const name = React.useId()
  return (
    <FilterSizeContext value={size}>
      <FilterNameContext value={name}>
        <div
          role="group"
          data-slot="filter-item"
          data-inactive={inactive || undefined}
          data-locked={locked || undefined}
          aria-labelledby={name}
          className={cn(condition({ size }), className)}
          {...props}
        >
          {children}
          {modified && (
            <Dot
              role="img"
              aria-label={modifiedLabel}
              color="amber"
              size="lg"
              className="absolute end-0 top-0 z-10 bg-background ring-2 ring-ground"
            />
          )}
        </div>
      </FilterNameContext>
    </FilterSizeContext>
  )
}

/** What the condition is about, with the field's icon in front. */
function FilterField(props: PartProps<"div">) {
  return usePart(
    "div",
    {
      slot: "filter-field",
      id: React.use(FilterNameContext),
      className: cn(
        part({ size: React.use(FilterSizeContext) }),
        "[&_svg]:pointer-events-none [&>[data-glyph]]:text-muted-foreground"
      ),
    },
    props
  )
}

/** "is", "is not", "before"… One operator is shown as plain text, several as a list to pick from. */
function FilterOperator({
  className,
  options,
  value,
  onValueChange,
  "aria-label": label = "Condition",
}: {
  className?: string
  /** The words people can choose from: "is", "is not". */
  options: string[]
  value: string
  onValueChange?: (value: string) => void
  "aria-label"?: string
}) {
  const looks = cn(part({ size: React.use(FilterSizeContext) }), "text-muted-foreground", className)
  if (options.length < 2 || !onValueChange)
    return (
      <span data-slot="filter-operator" className={looks}>
        {value}
      </span>
    )
  return (
    <Select value={value} onValueChange={(next) => next && onValueChange(next)}>
      <SelectTrigger
        data-slot="filter-operator"
        variant="ghost"
        showIcon={false}
        aria-label={label}
        className={cn("w-auto", looks)}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent width="content">
        {options.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/** The value. Use it as the trigger of the menu or popover that changes it. */
function FilterValue({ className, children, placeholder = false, ...props }: ButtonProps & { placeholder?: boolean }) {
  const size = React.use(FilterSizeContext)
  const text = React.useRef<HTMLSpanElement>(null)
  return (
    <TruncationTooltip targetRef={text}>
      <TooltipTrigger
        render={
          <Button
            data-slot="filter-value"
            variant="ghost"
            className={cn(
              part({ size }),
              "shrink has-[>[data-slot=avatar-group]]:gap-1 has-[>[data-slot=avatar]]:ps-1",
              className
            )}
            {...props}
          />
        }
      >
        {placeholder || typeof children === "string" ? (
          <span
            ref={text}
            dir="auto"
            data-slot={placeholder ? "filter-placeholder" : undefined}
            className={cn("min-w-0 truncate text-match-parent", placeholder && "text-subtle-foreground")}
          >
            {children}
          </span>
        ) : (
          shorten(children)
        )}
      </TooltipTrigger>
      <TooltipContent>{children}</TooltipContent>
    </TruncationTooltip>
  )
}

function FilterRemove({ "aria-label": label = "Remove filter", className, ...props }: ButtonProps) {
  return (
    <Button
      data-slot="filter-remove"
      variant="muted"
      aria-label={label}
      // 1px towards the middle, because the round end makes the part look narrower there.
      className={cn(part({ size: React.use(FilterSizeContext) }), "w-(--height) px-0 pe-px", className)}
      {...props}
    >
      <Icon icon={Cancel01Icon} />
    </Button>
  )
}

/** Ends the row and removes every filter at once. */
function FilterClear({ children = "Clear", size = "sm", ...props }: ButtonProps) {
  return (
    <Button data-slot="filter-clear" variant="muted" size={size} {...props}>
      <Icon icon={Cancel01Icon} data-icon="inline-start" />
      <span>{children}</span>
    </Button>
  )
}

/** The popover behind a value or an "Add filter" button. At least 256px wide, with no padding of its own. */
function FilterContent({ className, ...props }: React.ComponentProps<typeof PopoverContent>) {
  return <PopoverContent align="start" className={cn("w-auto min-w-64 gap-0 p-0", className)} {...props} />
}

export { Filter, FilterClear, FilterContent, FilterField, FilterItem, FilterOperator, FilterRemove, FilterValue }
