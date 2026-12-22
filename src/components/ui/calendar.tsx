"use client"

import * as React from "react"
import { useDirection } from "@base-ui/react/direction-provider"
import { ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon, ArrowUpIcon } from "@hugeicons/core-free-icons"
import {
  DayPicker,
  useDayPicker,
  type CustomComponents,
  type DayButton,
  type Modifiers,
  type Nav,
} from "react-day-picker"

import { Button, buttonVariants } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { useHydrated } from "@/hooks/use-hydrated"
import { cn } from "@/lib/utils"

const chevrons = { left: ArrowLeftIcon, right: ArrowRightIcon, up: ArrowUpIcon, down: ArrowDownIcon }

const parts: Partial<CustomComponents> = {
  Root: ({ rootRef, ...props }) => <div data-slot="calendar" ref={rootRef} {...props} />,
  Nav: CalendarNav,
  Chevron: ({ className, style, orientation = "down" }) => (
    <Icon icon={chevrons[orientation]} className={cn("size-4", className)} style={style} />
  ),
  DayButton: CalendarDayButton,
  WeekNumber: ({ children, ...props }) => (
    <td {...props}>
      <div className="grid size-(--cell) place-items-center">{children}</div>
    </td>
  ),
}

/** "Sunday, August 30, 2026". The number on the day is in its name as it is written, so people can say it to pick it. */
const nameOf =
  (code: string) =>
  (date: Date, { today, selected }: Modifiers) =>
    `${today ? "Today, " : ""}${date.toLocaleDateString(code, { dateStyle: "full" })}${selected ? ", selected" : ""}`

/** The classes of every part. `--cell` is the side of a day, also the height of the line with the month. */
function looksOf(arrows: React.ComponentProps<typeof Button>["variant"], menus: boolean, weeks: boolean) {
  const line = "centered h-(--cell) w-full"
  const arrow = cn(buttonVariants({ variant: arrows }), "size-(--cell) p-0 select-none aria-disabled:opacity-50")
  const quiet = "small-print font-normal select-none"
  // The band behind a range is drawn by the days, and by a strip that joins the first and the last one to it.
  const strip = "isolate bg-interactive-soft after:absolute after:inset-y-0 after:w-4 after:bg-interactive-soft"
  return {
    root: "w-fit",
    months: "relative vstack gap-4 md:flex-row",
    month: "vstack w-full gap-4",

    nav: "absolute inset-x-0 top-0 flex justify-between",
    button_previous: arrow,
    button_next: arrow,
    month_caption: cn(line, "px-(--cell)"),
    caption_label: cn(
      "text-sm font-medium select-none",
      menus && "hstack gap-1 rounded-(--corner) [&>svg]:size-3.5 [&>svg]:text-muted-foreground"
    ),
    // The menus of the browser lie unseen over the words.
    dropdowns: cn(line, "gap-1.5 text-sm font-medium"),
    dropdown_root: "relative rounded-(--corner)",
    dropdown: "absolute inset-0 bg-popover opacity-0",

    month_grid: "w-full border-collapse",
    weekdays: "flex",
    weekday: cn("flex-1", quiet),
    week: "mt-2 flex w-full",
    week_number_header: "w-(--cell) select-none",
    week_number: quiet,

    // At the edges of a week a range gets its round corners back.
    day: cn(
      "group/day relative aspect-square size-full rounded-(--corner) p-0 text-center select-none",
      "data-selected:last:*:rounded-e-(--corner)",
      weeks ? "data-selected:nth-2:*:rounded-s-(--corner)" : "data-selected:first:*:rounded-s-(--corner)"
    ),
    range_start: cn(strip, "after:end-0"),
    range_middle: "rounded-none",
    range_end: cn(strip, "after:start-0"),
    today: "data-selected:rounded-none",
    outside: "text-muted-foreground",
    disabled: "text-muted-foreground",
    hidden: "invisible",
  }
}

/** A month of days. While `loading`, the days are pale and cannot be picked, so the size never jumps. */
function Calendar({
  buttonVariant = "ghost",
  loading = false,
  captionLayout = "label",
  disabled,
  locale,
  weekStartsOn = locale ? undefined : 1,
  labels,
  formatters,
  components,
  classNames,
  className,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  /** The look of the two arrows. */
  buttonVariant?: React.ComponentProps<typeof Button>["variant"]
  loading?: boolean
  /** 0 is Sunday, 1 Monday. Monday unless the `locale` says otherwise, as in the other calendars. */
  weekStartsOn?: React.ComponentProps<typeof DayPicker>["weekStartsOn"]
}) {
  const language = locale?.code ?? "en-US"
  const rtl = useDirection() === "rtl"
  return (
    <DayPicker
      // The page may come from a server in another time zone, or from last week. Which day is today, the browser decides.
      key={useHydrated() ? "browser" : "server"}
      // With `dir` the arrow keys and the two chevrons turn around. Without a direction provider only the chevrons do.
      dir={rtl ? "rtl" : undefined}
      showOutsideDays
      captionLayout={captionLayout}
      locale={locale}
      weekStartsOn={weekStartsOn}
      disabled={loading || disabled}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      className={cn(
        "bg-background p-2 [--cell:--spacing(7)] [--corner:var(--radius-md)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent",
        "data-loading:[&_tbody]:animate-pulse data-loading:[&_tbody]:[--pale:1] data-loading:motion-reduce:[&_tbody]:animate-none data-loading:motion-reduce:[&_tbody]:opacity-50",
        !rtl && "rtl:[&_[data-arrow]_svg]:rotate-180",
        className
      )}
      classNames={{
        ...looksOf(buttonVariant, captionLayout !== "label", props.showWeekNumber ?? false),
        ...classNames,
      }}
      formatters={{
        formatMonthDropdown: (month) => month.toLocaleDateString(language, { month: "short" }),
        ...formatters,
      }}
      labels={{ ...(!locale?.labels && { labelDayButton: nameOf(language) }), ...labels }}
      components={{ ...parts, ...components }}
      {...props}
    />
  )
}

/** The two arrows. The library makes them a landmark; two buttons are not a place people jump to, so here they are a group. */
function CalendarNav({
  onPreviousClick,
  onNextClick,
  previousMonth,
  nextMonth,
  ...props
}: React.ComponentProps<typeof Nav>) {
  const { classNames, labels, components } = useDayPicker()
  const { PreviousMonthButton, NextMonthButton, Chevron } = components
  return (
    <div role="group" {...(props as React.ComponentProps<"div">)}>
      <PreviousMonthButton
        type="button"
        data-arrow
        className={classNames.button_previous}
        tabIndex={previousMonth ? undefined : -1}
        aria-disabled={!previousMonth || undefined}
        aria-label={labels.labelPrevious(previousMonth)}
        onClick={previousMonth && onPreviousClick}
      >
        <Chevron orientation="left" className={classNames.chevron} />
      </PreviousMonthButton>
      <NextMonthButton
        type="button"
        data-arrow
        className={classNames.button_next}
        tabIndex={nextMonth ? undefined : -1}
        aria-disabled={!nextMonth || undefined}
        aria-label={labels.labelNext(nextMonth)}
        onClick={nextMonth && onNextClick}
      >
        <Chevron orientation="right" className={classNames.chevron} />
      </NextMonthButton>
    </div>
  )
}

/** Where a day stands in what is picked. */
const places = {
  none: "",
  single: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
  start: "rounded-(--corner) bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
  middle:
    "rounded-none bg-interactive-soft text-foreground hover:bg-interactive-soft-hover hover:text-foreground aria-expanded:bg-interactive-soft",
  end: "rounded-(--corner) bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
}

function CalendarDayButton({
  ref: given,
  day,
  modifiers: { focused, selected, today, range_start, range_middle, range_end },
  className,
  ...props
}: Omit<React.ComponentProps<typeof DayButton>, "color"> & { ref?: React.Ref<HTMLButtonElement> }) {
  // The library only says which day the arrow keys have reached.
  const ref = React.useRef<HTMLButtonElement>(null)
  React.useImperativeHandle(given, () => ref.current!, [])
  React.useEffect(() => {
    if (focused) ref.current?.focus()
  }, [focused])

  const place = range_start ? "start" : range_end ? "end" : range_middle ? "middle" : selected ? "single" : "none"
  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.isoDate}
      data-place={place}
      className={cn(
        "relative z-10 aspect-square size-auto w-full min-w-(--cell) flex-col gap-1 border-0 leading-none font-normal [&>span]:text-xs [&>span]:opacity-70",
        places[place],
        // Today is red, as in every calendar of the system, until it is picked.
        today &&
          (place === "none" || place === "middle") &&
          "hue-red font-semibold text-hue-soft-foreground hover:text-hue-soft-foreground",
        focused && "ring-3 ring-ring/30",
        className
      )}
      {...props}
    />
  )
}

export { Calendar, CalendarDayButton }
