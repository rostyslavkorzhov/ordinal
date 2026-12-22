"use client"

import * as React from "react"
import { Tabs as Base } from "@base-ui/react/tabs"
import { ArrowDown01Icon } from "@hugeicons/core-free-icons"
import { cva, type VariantProps } from "class-variance-authority"

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Icon } from "@/components/ui/icon"
import { useFold } from "@/hooks/use-fold"
import { usePageDirection } from "@/hooks/use-page-direction"
import { segmentThumb, segmentTrack } from "@/lib/styles"
import { cn } from "@/lib/utils"

const tabsListVariants = cva(
  "group/tabs-list relative z-0 hstack w-fit max-w-full min-w-0 justify-start gap-x-0.5 text-muted-foreground data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch [&>[data-slot=separator]]:h-4 [&>[data-slot=separator]]:self-center",
  {
    variants: {
      variant: {
        /** Soft buttons, with a grey ground behind the active one. For the views of a page or a table. */
        default: "",
        /** A raised segment in a track. For one thing that can be shown in two to four ways. */
        segmented: segmentTrack,
      },
      /** 28 or 32px high. */
      size: { sm: "", default: "" },
      /** Fills the row and shares it evenly. */
      fullWidth: { true: "w-full *:data-[slot=tabs-trigger]:flex-1", false: "" },
      /** The 4px of padding keeps focus rings from being cut off. */
      scrollable: {
        true: "data-[orientation=horizontal]:[scrollbar-width:none] data-[orientation=horizontal]:overflow-x-auto data-[orientation=horizontal]:overflow-y-hidden",
        false: "",
      },
    },
    compoundVariants: [
      {
        variant: "default",
        scrollable: true,
        class:
          "data-[orientation=horizontal]:-m-1 data-[orientation=horizontal]:max-w-[calc(100%+0.5rem)] data-[orientation=horizontal]:p-1",
      },
      { variant: "segmented", size: "sm", class: "rounded-md" },
      { variant: "segmented", size: "default", class: "rounded-lg" },
    ],
    defaultVariants: { variant: "default", size: "sm", fullWidth: false, scrollable: false },
  }
)

const tabsTriggerVariants = cva(
  "group/tabs-trigger centered shrink-0 cursor-pointer gap-1.5 font-medium whitespace-nowrap text-muted-foreground focus-glow transition-[color] duration-fast ease-smooth-out hover:text-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[orientation=vertical]:w-full data-[orientation=vertical]:justify-start data-active:text-foreground",
  {
    variants: {
      variant: { default: "", segmented: "" },
      size: {
        /** 28px high with 13px labels. */
        sm: "icons-14 h-7 rounded-md px-2 text-xs",
        /** 32px high with 14px labels. */
        default: "icons-16 h-8 rounded-lg px-3 text-sm",
      },
    },
    compoundVariants: [
      { variant: "segmented", size: "sm", class: "h-6 rounded-sm" },
      { variant: "segmented", size: "default", class: "h-7 rounded-md" },
    ],
    defaultVariants: { variant: "default", size: "sm" },
  }
)

/** The ground behind the active tab has the corners of the tab. */
const indicatorVariants = cva(
  "absolute top-0 left-0 -z-1 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) translate-y-(--active-tab-top) transition-[translate,width] duration-fast ease-smooth-out motion-reduce:transition-none",
  {
    variants: {
      variant: { default: "bg-(--surface-hover)", segmented: segmentThumb },
      size: { sm: "rounded-md", default: "rounded-lg" },
    },
    compoundVariants: [
      { variant: "segmented", size: "sm", class: "rounded-sm" },
      { variant: "segmented", size: "default", class: "rounded-md" },
    ],
  }
)

/**
 * Where the ground is in a row that runs from right to left. Base UI measures from the left edge, and that one moves with
 * every tab that comes or goes, so the ground would slide away and back. Here it hangs on the edge where the row starts.
 */
function fromTheRight(list: HTMLElement | null, { activeTabPosition, activeTabSize }: Base.Indicator.State) {
  if (!list || !activeTabPosition || !activeTabSize?.width) return
  const inside = parseFloat(getComputedStyle(list).width) - (list.offsetWidth - list.clientWidth)
  const x = activeTabPosition.left + activeTabSize.width - inside
  return { left: "auto", right: 0, translate: `${x.toFixed(2)}px var(--active-tab-top)` }
}

type Look = Pick<VariantProps<typeof tabsListVariants>, "variant" | "size">

const TabsValueContext = React.createContext<Base.Root.Props["value"]>(undefined)
const TabsLookContext = React.createContext<Look>({})

function Tabs({
  className,
  orientation = "horizontal",
  value: valueProp,
  defaultValue = 0,
  onValueChange,
  ...props
}: Base.Root.Props) {
  const [inner, setInner] = React.useState(defaultValue)
  const value = valueProp === undefined ? inner : valueProp
  return (
    <TabsValueContext value={value}>
      <Base.Root
        data-slot="tabs"
        orientation={orientation}
        value={value}
        onValueChange={(next, details) => {
          onValueChange?.(next, details)
          if (!details.isCanceled) setInner(next)
        }}
        className={cn(
          "group/tabs flex min-w-0 gap-2 data-[orientation=horizontal]:flex-col data-[orientation=vertical]:flex-row",
          className
        )}
        {...props}
      />
    </TabsValueContext>
  )
}

type TriggerElement = React.ReactElement<Base.Tab.Props>
// By the prop, because a tab that comes from a server component has another type.
const isTrigger = (child: React.ReactNode): child is TriggerElement =>
  React.isValidElement<object>(child) && "value" in child.props

/**
 * A row of tabs keeps to one line: what does not fit, and everything after the fifth, moves into a "More" menu.
 * The active tab always stays in the row. `fold={false}` leaves them all there, `scrollable` lets the row scroll.
 */
function TabsList({
  fold = true,
  foldAfter = 5,
  moreLabel = "More",
  ...props
}: TabsListProps & {
  fold?: boolean
  /** How many tabs stay before the menu starts, when there is room for all. */
  foldAfter?: number
  /** The word on the menu with the rest. */
  moreLabel?: string
}) {
  const tabs = React.Children.toArray(props.children).filter(isTrigger)
  return fold && !props.scrollable && !props.fullWidth && tabs.length > 2 ? (
    <FoldingTabsList tabs={tabs} foldAfter={foldAfter} moreLabel={moreLabel} {...props} />
  ) : (
    <PlainTabsList {...props} />
  )
}

type TabsListProps = Base.List.Props &
  Omit<VariantProps<typeof tabsListVariants>, "scrollable"> & { scrollable?: boolean }

function PlainTabsList({
  ref,
  className,
  variant = "default",
  size = "sm",
  fullWidth,
  scrollable = false,
  children,
  ...props
}: TabsListProps) {
  const look = variant ?? "default"
  const list = React.useRef<HTMLDivElement>(null)
  React.useImperativeHandle(ref, () => list.current!, [])
  // Most rows run like the page, but a part of it can run the other way.
  const page = usePageDirection()
  const [direction, setDirection] = React.useState<string>(page)
  React.useLayoutEffect(() => setDirection(getComputedStyle(list.current!).direction), [page])
  return (
    <TabsLookContext value={{ variant: look, size }}>
      <Base.List
        ref={list}
        data-slot="tabs-list"
        data-variant={look}
        data-size={size}
        className={cn(tabsListVariants({ variant: look, size, fullWidth, scrollable }), className)}
        {...props}
      >
        {children}
        <Base.Indicator
          // It hangs on the edge where the row starts, so it starts again when the row turns around.
          key={direction}
          data-slot="tabs-indicator"
          renderBeforeHydration
          style={(state) => (direction === "rtl" ? fromTheRight(list.current, state) : undefined)}
          className={indicatorVariants({ variant: look, size })}
        />
      </Base.List>
    </TabsLookContext>
  )
}

function FoldingTabsList({
  tabs,
  foldAfter,
  moreLabel,
  children,
  ...props
}: TabsListProps & { tabs: TriggerElement[]; foldAfter: number; moreLabel: string }) {
  const active = React.use(TabsValueContext)
  const at = tabs.findIndex((tab) => tab.props.value === active)
  const { measure, shown } = useFold(tabs.length, at, { limit: foldAfter, hug: true })
  // Around the list and not on it, because there a project may want a ref of its own.
  const row = React.useRef<HTMLDivElement>(null)
  const look = { variant: props.variant, size: props.size }
  const more = (
    <>
      {moreLabel}
      <Icon icon={ArrowDown01Icon} className="size-3.5" />
    </>
  )
  const moreStyle = cn(
    tabsTriggerVariants({ variant: "default", size: props.size }),
    "gap-1 data-popup-open:bg-(--surface-hover) data-popup-open:text-foreground"
  )
  return (
    <div ref={row} data-slot="tabs-list-row" className="relative hstack max-w-full min-w-0 gap-0.5">
      <div
        ref={measure}
        aria-hidden
        inert
        className="pointer-events-none invisible absolute flex h-0 w-max gap-0.5 overflow-hidden"
      >
        {tabs.map((tab) => (
          <span key={String(tab.props.value)} className={tabsTriggerVariants(look)}>
            {tab.props.children as React.ReactNode}
          </span>
        ))}
        <span className={moreStyle}>{more}</span>
      </div>
      <PlainTabsList {...props}>
        {React.Children.map(children, (child) =>
          isTrigger(child)
            ? React.cloneElement(child, {
                hidden: !shown.includes(tabs.findIndex((tab) => tab.props.value === child.props.value)),
              })
            : child
        )}
      </PlainTabsList>
      {shown.length < tabs.length && (
        <DropdownMenu>
          <DropdownMenuTrigger className={moreStyle}>{more}</DropdownMenuTrigger>
          <DropdownMenuContent>
            {tabs.map((tab, index) =>
              shown.includes(index) ? null : (
                <DropdownMenuItem
                  key={String(tab.props.value)}
                  disabled={tab.props.disabled}
                  onClick={() => row.current?.querySelectorAll<HTMLElement>("[data-slot=tabs-trigger]")[index]?.click()}
                >
                  {tab.props.children as React.ReactNode}
                </DropdownMenuItem>
              )
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  )
}

/** Put a TabsCount after the label to show how many there are. */
function TabsTrigger({ className, ...props }: Base.Tab.Props) {
  const look = React.use(TabsLookContext)
  return (
    <Base.Tab
      data-slot="tabs-trigger"
      className={cn(tabsTriggerVariants(look), "[&[hidden]]:hidden", className)}
      {...props}
    />
  )
}

/** The number after a tab's label. */
function TabsCount({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="tabs-count"
      className={cn("small-print font-normal tabular-nums [[role=menuitem]>&]:ms-auto", className)}
      {...props}
    />
  )
}

/** A list of tabs with buttons after it, such as one that adds a tab. They stay put while the tabs scroll. */
function TabsBar({
  className,
  actions,
  children,
  ...props
}: React.ComponentProps<"div"> & { actions: React.ReactNode }) {
  return (
    <div data-slot="tabs-bar" className={cn("relative hstack max-w-full min-w-0 gap-0.5", className)} {...props}>
      {children}
      <div data-slot="tabs-bar-actions" className="hstack shrink-0 gap-0.5">
        {actions}
      </div>
    </div>
  )
}

function TabsContent({ className, ...props }: Base.Panel.Props) {
  return (
    <Base.Panel
      data-slot="tabs-content"
      className={cn("focus-over relative vstack min-h-0 flex-1 text-sm focus-visible:rounded-lg", className)}
      {...props}
    />
  )
}

export { Tabs, TabsBar, TabsContent, TabsCount, TabsList, TabsTrigger, tabsListVariants, tabsTriggerVariants }
