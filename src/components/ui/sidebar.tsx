"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ArrowRight01Icon, SidebarLeftIcon } from "@hugeicons/core-free-icons"
import { cva, type VariantProps } from "class-variance-authority"

import { Button, type ButtonProps } from "@/components/ui/button"
import { CollapsibleContent } from "@/components/ui/collapsible"
import { Icon } from "@/components/ui/icon"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { Tooltip, TooltipContent, TooltipTrigger, TruncatedText, TruncationTooltip } from "@/components/ui/tooltip"
import { FrameContext, useFrame } from "@/hooks/use-frame"
import { useIsMobile } from "@/hooks/use-mobile"
import { usePart, type PartProps } from "@/hooks/use-part"
import { shorten } from "@/lib/shorten"
import { focusRing } from "@/lib/styles"
import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

interface SidebarState {
  /** Whether it has its full width next to the page. */
  open: boolean
  setOpen: (open: boolean) => void
  /** What the button and the shortcut do: the sheet on a phone, the width everywhere else. */
  toggle: () => void
  /** On a phone the sidebar is a sheet over the page. Everywhere else this is `null`. */
  sheet: { open: boolean; setOpen: (open: boolean) => void } | null
  /** Folds an open sidebar away for as long as something else needs the space. It does not change `open`. */
  setFolded: (folded: boolean) => void
}

const SidebarContext = React.createContext<SidebarState | null>(null)

function useSidebar() {
  const sidebar = React.use(SidebarContext)
  if (sidebar) return sidebar
  throw new Error("useSidebar needs a SidebarProvider around it.")
}

/** Calls `run` when somebody presses the letter together with ⌘ or Ctrl, and nothing else. */
function useShortcut(letter: string | null, run: () => void) {
  const onPress = React.useEffectEvent((event: KeyboardEvent) => {
    const alone = (event.metaKey || event.ctrlKey) && !event.shiftKey && !event.altKey
    if (!alone || event.key.toLowerCase() !== letter) return
    event.preventDefault()
    run()
  })
  const on = letter !== null
  React.useEffect(() => {
    if (!on) return
    const stop = new AbortController()
    window.addEventListener("keydown", onPress, { signal: stop.signal })
    return () => stop.abort()
  }, [on])
}

/** Holds the open state and the ⌘B shortcut. Store `open` yourself if it should survive a reload. */
function SidebarProvider({
  open: given,
  defaultOpen = true,
  onOpenChange,
  framed = false,
  shortcut = "b",
  width = "13.5rem",
  iconWidth = "3.375rem",
  className,
  style,
  children,
  ...props
}: Div & {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** For an app in a frame on a page. The sidebar, menus and dialogs stay in the frame, and the page can still scroll. */
  framed?: boolean
  /** The letter that opens and closes it together with ⌘ or Ctrl. `null` turns it off. */
  shortcut?: string | null
  /** Any CSS length. */
  width?: string
  /** The width when only the icons are left. With 54px they stay exactly where they are. */
  iconWidth?: string
}) {
  const phone = useIsMobile()
  const [own, setOwn] = React.useState(defaultOpen)
  const [sheetOpen, setSheetOpen] = React.useState(false)
  const [folded, setFolded] = React.useState(false)
  const [layer, setLayer] = React.useState<HTMLElement | null>(null)
  const around = useFrame()
  const wanted = given ?? own

  const state = React.useMemo<SidebarState>(() => {
    const setOpen = (next: boolean) => {
      setOwn(next)
      onOpenChange?.(next)
    }
    return {
      open: wanted && !folded,
      setOpen,
      setFolded,
      sheet: phone ? { open: sheetOpen, setOpen: setSheetOpen } : null,
      toggle: () => {
        if (phone) return setSheetOpen(!sheetOpen)
        // Whoever asks for a folded sidebar gets it back, even if space is short.
        setFolded(false)
        if (!(wanted && folded)) setOpen(!wanted)
      },
    }
  }, [wanted, folded, phone, sheetOpen, onOpenChange])
  useShortcut(shortcut, state.toggle)

  return (
    <SidebarContext value={state}>
      <FrameContext value={framed ? layer : around}>
        <div
          data-slot="sidebar-wrapper"
          className={cn(
            "flex w-full [--shell-top:0px] has-[>[data-slot=sidebar][data-variant=inset]]:bg-sidebar",
            // What is fixed inside of something with a transform is fixed to that, and no longer to the window.
            framed ? "h-full transform-gpu overflow-clip" : "min-h-svh",
            className
          )}
          style={{ "--sidebar-width": width, "--sidebar-width-icon": iconWidth, ...style } as React.CSSProperties}
          {...props}
        >
          {children}
          {framed && <div ref={setLayer} data-slot="sidebar-layer" />}
        </div>
      </FrameContext>
    </SidebarContext>
  )
}

/** The edge it stands at and the way out. The default follows the reading direction. */
const sides = {
  "inline-start": { edge: "start-0", out: "-translate-x-full rtl:translate-x-full" },
  "inline-end": { edge: "end-0", out: "translate-x-full rtl:-translate-x-full" },
  left: { edge: "left-0", out: "-translate-x-full" },
  right: { edge: "right-0", out: "translate-x-full" },
} as const

const paint = "ground-sidebar text-sidebar-foreground [--ring:var(--sidebar-ring)]"
const slide = "duration-200 ease-linear motion-reduce:transition-none"

/**
 * `collapsible="icon"` leaves a 54px rail, `offcanvas` slides away, `none` is a fixed column you can nest anywhere.
 * `variant="floating"` lifts it off the page as a card, `inset` sets the page into it as a panel. Its ground tells it
 * from the page, so there is no line between them.
 */
function Sidebar({
  side = "inline-start",
  variant = "sidebar",
  collapsible = "offcanvas",
  label = "Main navigation",
  className,
  children,
  ...props
}: Div & {
  /** `inline-start` is left in English and right in Arabic. `left` and `right` never change. */
  side?: keyof typeof sides
  variant?: "sidebar" | "floating" | "inset"
  collapsible?: "offcanvas" | "icon" | "none"
  /** What screen readers call it: the landmark on a wide screen, and the sheet on a phone. */
  label?: string
}) {
  const sidebar = React.use(SidebarContext)
  const framed = useFrame() !== undefined
  const { edge, out } = sides[side]

  if (!sidebar || collapsible === "none")
    return (
      <div
        role="navigation"
        aria-label={label}
        data-slot="sidebar"
        data-side={side}
        className={cn("vstack w-(--sidebar-width,13.5rem) shrink-0", paint, className)}
        {...props}
      >
        {children}
      </div>
    )

  if (sidebar.sheet)
    return (
      <Sheet open={sidebar.sheet.open} onOpenChange={sidebar.sheet.setOpen}>
        <SheetContent side={side} showCloseButton={false} className={cn("w-72 max-w-[85vw] gap-0 p-0", paint)}>
          <SheetTitle className="sr-only">{label}</SheetTitle>
          <div data-slot="sidebar" data-side={side} className={cn("vstack size-full", className)}>
            {children}
          </div>
        </SheetContent>
      </Sheet>
    )

  const rail = !sidebar.open && collapsible === "icon"
  const gone = !sidebar.open && collapsible === "offcanvas"
  // A card has 8px around it.
  const card = variant !== "sidebar"
  return (
    <div
      data-slot="sidebar"
      data-side={side}
      data-variant={variant}
      data-state={sidebar.open ? "expanded" : "collapsed"}
      data-collapsible={sidebar.open ? "" : collapsible}
      data-collapses={collapsible}
      className="peer hidden shrink-0 text-sidebar-foreground md:block"
      {...props}
    >
      {/* Keeps the space in the layout while the panel itself is fixed. */}
      <div
        data-slot="sidebar-gap"
        className={cn(
          "transition-[width]",
          slide,
          gone
            ? "w-0"
            : !rail
              ? "w-(--sidebar-width)"
              : card
                ? "w-[calc(var(--sidebar-width-icon)+--spacing(4))]"
                : "w-(--sidebar-width-icon)"
        )}
      />
      <div
        role="navigation"
        aria-label={label}
        data-slot="sidebar-container"
        inert={gone}
        className={cn(
          "fixed inset-y-0 z-10 flex overflow-hidden transition-[translate,width]",
          framed ? "h-full" : "h-svh",
          slide,
          edge,
          gone && out,
          card && "p-2",
          !rail
            ? "w-(--sidebar-width)"
            : card
              ? "w-[calc(var(--sidebar-width-icon)+--spacing(4))]"
              : "w-(--sidebar-width-icon)",
          className
        )}
      >
        <div
          data-slot="sidebar-inner"
          className={cn(
            "relative vstack size-full",
            paint,
            variant === "floating" &&
              "overflow-hidden rounded-xl shadow-floating outline -outline-offset-1 outline-sidebar-border",
            // As much as the border of the panel, so that both headers are on one line.
            variant === "inset" && "[--shell-top:1px]"
          )}
        >
          {children}
        </div>
      </div>
    </div>
  )
}

/** Opens and closes it. Put it into the header of the page, where it stays when the sidebar is gone. */
function SidebarTrigger({ onClick, ...props }: ButtonProps) {
  const { toggle } = useSidebar()
  return (
    <Button
      data-slot="sidebar-trigger"
      variant="muted"
      size="icon-sm"
      aria-label="Toggle sidebar"
      onClick={(event) => {
        onClick?.(event)
        toggle()
      }}
      {...props}
    >
      <Icon flip icon={SidebarLeftIcon} />
    </Button>
  )
}

/** The page next to the sidebar. Beside an `inset` sidebar it is a panel with 8px around it. */
function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      data-slot="sidebar-inset"
      className={cn(
        "relative vstack take-rest bg-background",
        "md:peer-data-[variant=inset]:my-2 md:peer-data-[variant=inset]:me-2 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:border",
        "md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ms-2",
        className
      )}
      {...props}
    />
  )
}

/** A 46px row that lines up with the page header, also when that one lies on a panel. */
function SidebarHeader({ className, ...props }: Div) {
  return (
    <div
      data-slot="sidebar-header"
      className={cn("mt-(--shell-top,0px) hstack min-h-header-row shrink-0 gap-1 px-3 py-2", className)}
      {...props}
    />
  )
}

/**
 * The middle. When there are more rows than fit, it scrolls without a bar and fades out where it goes on. A row that gets
 * the focus stays out of the fade.
 */
function SidebarContent({ className, ...props }: Div) {
  return (
    <div
      data-slot="sidebar-content"
      className={cn(
        "no-scrollbar min-h-0 flex-1 edge-fade-y scroll-py-[min(12%,2.5rem)] overflow-x-hidden overflow-y-auto pt-1 pb-4",
        // A browser that cannot tell where the list stands would always fade the first row.
        "not-supports-[animation-timeline:scroll()]:mask-none",
        className
      )}
      {...props}
    />
  )
}

/** What stays at the bottom: the account, the help. */
function SidebarFooter({ className, ...props }: Div) {
  return (
    <div
      data-slot="sidebar-footer"
      className={cn("grid shrink-0 content-start gap-0.5 px-3 pb-2", className)}
      {...props}
    />
  )
}

const group = "relative vstack w-full min-w-0 gap-0.5 px-3 not-first:pt-2.5"

/**
 * Rows that belong together, 10px below the ones before. `divided` closes them with a thin line. Use it once, under the
 * fixed entries at the top.
 */
function SidebarGroup({ divided, className, ...props }: Div & { divided?: boolean }) {
  return (
    <div
      data-slot="sidebar-group"
      className={cn(group, divided && "border-b border-sidebar-border pb-3", className)}
      {...props}
    />
  )
}

/**
 * As high as a row and on the same line, only paler. In the rail it slides up and fades, and the icons move together.
 * Then it takes no focus, because nobody would see where that is.
 */
const groupLabel = [
  "hstack h-7 min-w-0 shrink-0 gap-1 rounded-md px-2 text-xs font-medium text-subtle-foreground focus-glow",
  "transition-[margin,opacity,visibility] duration-quick rail:invisible rail:-mt-7 rail:opacity-0 [&>span]:truncate",
]

/** The name of a group that is always open. */
function SidebarGroupLabel({ className, children, ...props }: Div) {
  return (
    <div data-slot="sidebar-group-label" className={cn(groupLabel, className)} {...props}>
      {shorten(children, TruncatedText)}
    </div>
  )
}

/** A titled group that folds. The chevron and the actions appear on hover. While it is folded, the chevron stays. */
function SidebarSection({
  className,
  label,
  actions,
  children,
  defaultOpen = true,
  ...props
}: Omit<Collapsible.Root.Props, "className"> & {
  className?: string
  label: React.ReactNode
  actions?: React.ReactNode
}) {
  const text = React.useRef<HTMLSpanElement>(null)
  return (
    <Collapsible.Root defaultOpen={defaultOpen} data-slot="sidebar-group" className={cn(group, className)} {...props}>
      <div
        data-slot="sidebar-group-header"
        className="group/section hstack gap-1 rounded-md transition-colors hover:bg-sidebar-accent/60 has-[>[data-slot=sidebar-group-actions]]:pe-1"
      >
        <TruncationTooltip targetRef={text}>
          <TooltipTrigger
            render={
              <Collapsible.Trigger
                data-slot="sidebar-group-label"
                className={cn(
                  groupLabel,
                  "group/section-trigger icons-14 flex-1 cursor-pointer group-hover/section:text-muted-foreground focus-visible:text-muted-foreground"
                )}
              />
            }
          >
            <span ref={text}>{label}</span>
            <Icon
              data-slot="sidebar-group-chevron"
              icon={ArrowRight01Icon}
              className="size-3.5 transition-[opacity,rotate] [--icon-stroke:2px] group-data-panel-open/section-trigger:rotate-90 rtl:rotate-180 md:[:not(:hover)>[data-panel-open]:not(:focus-visible)>&]:opacity-0"
            />
          </TooltipTrigger>
          <TooltipContent>{label}</TooltipContent>
        </TruncationTooltip>
        {actions && (
          <span
            data-slot="sidebar-group-actions"
            className="hstack opacity-0 transition-opacity group-hover/section:opacity-100 focus-within:opacity-100 has-aria-expanded:opacity-100 pointer-coarse:opacity-100 rail:hidden"
          >
            {actions}
          </span>
        )}
      </div>
      <CollapsibleContent>{children}</CollapsibleContent>
    </Collapsible.Root>
  )
}

/** The rows of a group, as a list. */
function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul data-slot="sidebar-menu" className={cn("grid w-full min-w-0 content-start gap-0.5", className)} {...props} />
  )
}

/** One row: the button, and behind it what else belongs to the row. */
function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="sidebar-menu-item" className={cn("relative min-w-0", className)} {...props} />
}

const row = cva(
  [
    "group/menu-button peer/menu-button hstack icons-14 w-full cursor-pointer gap-shell-glyph-gap overflow-hidden rounded-md border border-transparent px-sidebar-row-inset text-start text-xs font-medium",
    // The name is the only part without a slot of its own. It is cut, so that the count behind it stays.
    "[&>span:not([data-slot])]:truncate",
    focusRing,
    "transition-[width,height,margin,padding,background-color,color] not-rail:has-[~[data-slot=sidebar-menu-action]]:pe-8",
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
  ],
  {
    variants: {
      /** `panel` is for a list of pages inside a page, on the normal background. Its rows are 32px high. */
      surface: {
        sidebar:
          "text-sidebar-foreground/90 hover:bg-sidebar-accent/60 on:bg-sidebar-accent on:text-sidebar-accent-foreground",
        panel: "text-foreground/90 hover:bg-accent/60 on:bg-accent on:text-accent-foreground",
      },
      /** `lg` is 48px high and holds a picture with two lines. */
      size: { default: "h-7", lg: "h-12 rail:-mx-px rail:h-8 rail:w-8 rail:border-0 rail:p-0" },
      variant: {
        default: "",
        /** The name of the app or the workspace at the top, behind a mark of 20px. */
        title: "text-sm font-semibold text-sidebar-foreground rail:ps-1",
        /** A raised row, 32px high. For the search, or for the one thing everybody starts with. */
        outline:
          "bg-background shadow-[0_0_0_1px_var(--sidebar-border)] hover:bg-background hover:shadow-[0_0_0_1px_var(--strong-border)]",
      },
    },
    compoundVariants: [
      { surface: "panel", size: "default", class: "h-8" },
      { variant: "outline", size: "default", class: "h-8" },
    ],
    defaultVariants: { variant: "default", size: "default", surface: "sidebar" },
  }
)

/** How far a row of this level is set in. The first level has its own margin. */
const indent = (depth: number) =>
  `calc(var(--spacing-sidebar-sub-indent) + ${depth - 1} * var(--spacing-sidebar-sub-step))`

/**
 * A 28px row: 14px icon, 8px gap, 13px text. The current one has a grey ground and its words in full black. They keep
 * their weight, so nothing moves when somebody opens a page.
 */
function SidebarMenuButton({
  active = false,
  depth = 0,
  tooltip,
  variant,
  size,
  surface,
  render,
  style,
  ...props
}: PartProps<"button"> &
  VariantProps<typeof row> & {
    active?: boolean
    /** Each level moves the row 22px to the right. */
    depth?: number
    /** Shown when the sidebar is collapsed to icons. */
    tooltip?: string
  }) {
  const sidebar = React.use(SidebarContext)
  const own = render ?? <button type="button" />
  const button = usePart(
    "button",
    {
      slot: "sidebar-menu-button",
      "data-active": active || undefined,
      "aria-current": active ? "page" : undefined,
      className: cn(row({ variant, size, surface })),
      style: depth > 0 ? { paddingInlineStart: indent(depth), ...style } : style,
    },
    { render: tooltip ? <TooltipTrigger render={own} /> : own, ...props }
  )
  if (!tooltip) return button
  return (
    <Tooltip disabled={sidebar !== null && (sidebar.open || sidebar.sheet !== null)}>
      {button}
      <TooltipContent side="inline-end">{tooltip}</TooltipContent>
    </Tooltip>
  )
}

/** The 14px slot at the start of a row, for icons, avatars and fold arrows. It makes room for a `SidebarMenuToggle`. */
function SidebarMenuIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="sidebar-menu-icon"
      className={cn("relative centered size-shell-glyph shrink-0 sidebar-glyph", className)}
      {...props}
    />
  )
}

/**
 * Shows and hides the pages below a row that is a page itself. It takes the place of the icon while the pointer or the
 * focus is on the row; on touch screens it is always there. Put it after the button, and give it an `aria-label`.
 */
function SidebarMenuToggle({
  className,
  open,
  depth = 0,
  style,
  ...props
}: Omit<ButtonProps, "children"> & {
  open: boolean
  /** The level of the row, the same as in its button. */
  depth?: number
}) {
  return (
    <Button
      data-slot="sidebar-menu-toggle"
      variant="muted"
      size="icon-2xs"
      aria-expanded={open}
      style={{
        // Its 20px lie centred over the 14px of the icon, which stands behind a border of 1px.
        insetInlineStart: `calc(${depth > 0 ? indent(depth) : "var(--spacing-sidebar-row-inset)"} - 2px)`,
        ...style,
      }}
      className={cn(
        "absolute top-1 icons-14 opacity-0 peer-hover/menu-button:opacity-100 peer-focus-visible/menu-button:opacity-100 hover:opacity-100 focus-visible:opacity-100 aria-expanded:not-hover:bg-transparent aria-expanded:not-hover:text-muted-foreground pointer-coarse:opacity-100 rail:hidden",
        className
      )}
      {...props}
    >
      <Icon
        icon={ArrowRight01Icon}
        className={cn("transition-[rotate] duration-fast", open ? "rotate-90" : "rtl:rotate-180")}
      />
    </Button>
  )
}

/** A small button at the end of a row. Put it after the button of the row. */
function SidebarMenuAction({
  className,
  showOnHover = true,
  ...props
}: ButtonProps & {
  /** Waits for the pointer or the keyboard. Always visible on touch screens. */
  showOnHover?: boolean
}) {
  return (
    <Button
      data-slot="sidebar-menu-action"
      variant="muted"
      size="icon-2xs"
      className={cn(
        "absolute end-1 top-1 icons-14 rail:hidden",
        showOnHover &&
          "peer-hover/menu-button:opacity-100 peer-focus-visible/menu-button:opacity-100 hover:opacity-100 focus-visible:opacity-100 aria-expanded:opacity-100 md:opacity-0 pointer-coarse:opacity-100",
        className
      )}
      {...props}
    />
  )
}

/** A number at the end of a row: how many are new. It is plain text, so that the current row stays the loudest. */
function SidebarMenuBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="sidebar-menu-badge"
      className={cn("pointer-events-none ms-auto shrink-0 small-print font-normal tabular-nums rail:hidden", className)}
      {...props}
    />
  )
}

/** Nested rows with a guide line down the left. The first one stands as far below its parent as rows do elsewhere. */
function SidebarMenuSub({
  className,
  depth = 1,
  ...props
}: React.ComponentProps<"ul"> & {
  /** The level of the rows inside, from 1. */
  depth?: number
}) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      style={
        {
          "--guide": `calc(var(--spacing-sidebar-guide) + ${depth - 1} * var(--spacing-sidebar-sub-step))`,
        } as React.CSSProperties
      }
      className={cn(
        "relative grid min-w-0 content-start gap-0.5 pt-0.5 before:absolute before:inset-y-0 before:start-(--guide) before:w-px before:bg-sidebar-border rail:hidden",
        className
      )}
      {...props}
    />
  )
}

/** A thin line between two groups. */
function SidebarSeparator({ className, ...props }: Div) {
  return (
    <div
      role="separator"
      data-slot="sidebar-separator"
      className={cn("mx-3 my-1 h-px bg-sidebar-border", className)}
      {...props}
    />
  )
}

export {
  Sidebar,
  SidebarContent,
  SidebarContext,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuIcon,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuToggle,
  SidebarProvider,
  SidebarSection,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
}
