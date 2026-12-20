"use client"

import * as React from "react"
import { Cancel01Icon, MoreHorizontalIcon } from "@hugeicons/core-free-icons"

import { Button, type ButtonProps } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Icon } from "@/components/ui/icon"
import { Kbd } from "@/components/ui/kbd"
import { Separator } from "@/components/ui/separator"
import { Tooltip, TooltipContent, TooltipTrigger, TruncationTooltip } from "@/components/ui/tooltip"
import { useFit } from "@/hooks/use-fit"
import { moveWithArrows } from "@/lib/keyboard"
import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

/** Centres the bar at the bottom of the nearest positioned parent. */
function ActionBarLayer({ className, ...props }: Div) {
  return (
    <div
      data-slot="action-bar-layer"
      className={cn(
        "@container pointer-events-none absolute inset-4 top-auto z-30 grid justify-items-center print:hidden",
        className
      )}
      {...props}
    />
  )
}

/**
 * A floating toolbar for a selection or a canvas. With `open={false}` it slides out and leaves the tab order. On a narrow
 * page the keys next to the words disappear, and on a very narrow one the word after the number, too.
 * `onEscape` runs when somebody presses Escape inside, usually to clear the selection.
 */
function ActionBar({
  className,
  open = true,
  label = "Actions",
  raised = true,
  onEscape,
  onKeyDown,
  ...props
}: Div & {
  open?: boolean
  /** The name of the bar for screen readers. */
  label?: string
  /** Turn it off when the bar lies on something that already has a shadow. */
  raised?: boolean
  onEscape?: () => void
}) {
  return (
    <div
      role="toolbar"
      aria-label={label}
      data-slot="action-bar"
      inert={!open}
      className={cn(
        "no-scrollbar hstack w-fit max-w-full gap-0.5 overflow-x-auto rounded-2xl ground-popover p-1 text-foreground ring-1 ring-popover-border transition-[opacity,translate] duration-fast ease-smooth-out [--surface-active:var(--accent)] [--surface-hover:var(--accent)] motion-reduce:transition-none pointer-coarse:gap-2 pointer-coarse:[&_button]:h-9 pointer-coarse:[&_button[data-size^=icon]]:w-9",
        "@max-md:**:data-[slot=kbd]:hidden",
        raised && "shadow-raised",
        open ? "pointer-events-auto translate-y-0 opacity-100" : "translate-y-2 opacity-0",
        className
      )}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        moveWithArrows(event)
        // Not for a key from a menu of the bar: React passes it on although the menu lies elsewhere in the page.
        if (onEscape && event.key === "Escape" && event.currentTarget.contains(event.target as Node)) {
          event.preventDefault()
          onEscape()
        }
      }}
      {...props}
    />
  )
}

function ActionBarGroup({ className, ...props }: Div) {
  return (
    <div data-slot="action-bar-group" className={cn("hstack gap-0.5 pointer-coarse:gap-2", className)} {...props} />
  )
}

/** Hides its label when the bar runs out of room. The icon stays, and the label moves into a tooltip. */
function ActionBarButton({
  className,
  icon,
  children,
  ...props
}: ButtonProps & { icon: React.ReactNode; children: string }) {
  const label = React.useRef<HTMLSpanElement>(null)
  return (
    <TruncationTooltip targetRef={label}>
      <TooltipTrigger
        render={
          <Button
            data-slot="action-bar-button"
            variant="ghost"
            aria-label={children}
            className={cn("@max-lg:w-8 @max-lg:px-0", className)}
            {...props}
          />
        }
      >
        {icon}
        <span ref={label} data-slot="action-bar-action-label" className="truncate @max-lg:hidden">
          {children}
        </span>
      </TooltipTrigger>
      <TooltipContent>{children}</TooltipContent>
    </TruncationTooltip>
  )
}

export interface ActionBarAction {
  label: string
  icon?: React.ReactNode
  /** The key that does the same. It is only shown, the page listens for it. */
  shortcut?: string
  onSelect?: () => void
  disabled?: boolean
  destructive?: boolean
}

/** Shows as many actions as fit and folds the rest into a menu. List the most used first. */
function ActionBarFold({
  className,
  actions,
  moreLabel = "More actions",
  ...props
}: Omit<Div, "children"> & {
  actions: ActionBarAction[]
  /** The name of the button that holds the actions without room. */
  moreLabel?: string
}) {
  const { fit, measure } = useFit(actions.length)
  const look = (action: ActionBarAction) => (
    <>
      {action.icon}
      <span data-slot="action-bar-action-label">{action.label}</span>
      {action.shortcut && <Kbd>{action.shortcut}</Kbd>}
    </>
  )
  return (
    <div
      data-slot="action-bar-fold"
      className={cn("grid take-rest items-center *:[grid-area:1/1]", className)}
      {...props}
    >
      {/* All of them, invisible. They give the bar the width it would like to have and are what gets measured. */}
      <div ref={measure} aria-hidden inert className="invisible flex h-0 min-w-0 gap-0.5 overflow-hidden">
        {actions.map((action) => (
          <Button key={action.label} tabIndex={-1} variant="ghost" className="shrink-0">
            {look(action)}
          </Button>
        ))}
      </div>
      <div className="hstack min-w-0 gap-0.5">
        {actions.slice(0, fit).map((action) => (
          <Button
            key={action.label}
            data-slot="action-bar-button"
            variant="ghost"
            disabled={action.disabled}
            className={cn(action.destructive && "text-destructive hover:text-destructive")}
            onClick={action.onSelect}
          >
            {look(action)}
          </Button>
        ))}
        {fit < actions.length && (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="ghost" size="icon" aria-label={moreLabel} className="ms-auto" />}
            >
              <Icon icon={MoreHorizontalIcon} />
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="end" className="w-52">
              {actions.slice(fit).map((action) => (
                <DropdownMenuItem
                  key={action.label}
                  disabled={action.disabled}
                  variant={action.destructive ? "destructive" : "default"}
                  onClick={action.onSelect}
                >
                  {action.icon}
                  {action.label}
                  {action.shortcut && <DropdownMenuShortcut>{action.shortcut}</DropdownMenuShortcut>}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </div>
  )
}

/** How many are selected, and the way out. The children say what is counted. */
function ActionBarSelection({
  className,
  count,
  icon,
  children = "selected",
  onClear,
  clearLabel = "Clear selection",
  ...props
}: Div & {
  count: number
  icon?: React.ReactNode
  /** Adds the cross that clears the selection. */
  onClear?: () => void
  /** The name of the cross. */
  clearLabel?: string
}) {
  return (
    <ActionBarGroup className={className} {...props}>
      <div
        data-slot="action-bar-selection"
        aria-live="polite"
        className="hstack gap-1.5 px-2 text-sm font-medium whitespace-nowrap"
      >
        {icon && <span className="icons-16 text-muted-foreground">{icon}</span>}
        <span className="tabular-nums">{count}</span>
        <span data-slot="action-bar-selection-label" className="text-muted-foreground @max-2xs:sr-only">
          {children}
        </span>
      </div>
      {onClear && (
        <Tooltip>
          <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label={clearLabel} onClick={onClear} />}>
            <Icon icon={Cancel01Icon} />
          </TooltipTrigger>
          <TooltipContent>{clearLabel}</TooltipContent>
        </Tooltip>
      )}
    </ActionBarGroup>
  )
}

function ActionBarSeparator({ className }: { className?: string }) {
  return (
    <Separator
      orientation="vertical"
      className={cn(
        "mx-1 bg-popover-border data-[orientation=vertical]:h-4 data-[orientation=vertical]:self-center pointer-coarse:mx-0",
        className
      )}
    />
  )
}

export {
  ActionBar,
  ActionBarButton,
  ActionBarFold,
  ActionBarGroup,
  ActionBarLayer,
  ActionBarSelection,
  ActionBarSeparator,
}
