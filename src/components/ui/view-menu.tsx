"use client"

import * as React from "react"
import {
  ArrowDown01Icon,
  ArrowTurnBackwardIcon,
  MoreHorizontalIcon,
  PencilEdit02Icon,
  PlusSignIcon,
  SlidersHorizontalIcon,
  ViewIcon,
  ViewOffSlashIcon,
} from "@hugeicons/core-free-icons"

import { Button, type ButtonProps } from "@/components/ui/button"
import { Dot } from "@/components/ui/dot"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Icon } from "@/components/ui/icon"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import { MenuSearchRow, MenuStatus, menuSearchInput } from "@/components/ui/menu-parts"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Sortable, SortableHandle, SortableItem } from "@/components/ui/sortable"
import { Tabs, TabsList, TabsTrigger, tabsTriggerVariants } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { useClipped } from "@/hooks/use-clipped"
import { useFold } from "@/hooks/use-fold"
import { menuItem } from "@/lib/styles"
import { cn } from "@/lib/utils"

const row = cn(
  menuItem,
  "w-full flex-1 text-start hover:bg-accent hover:text-accent-foreground aria-[current=true]:bg-accent aria-[current=true]:text-accent-foreground"
)

const viewLabels = {
  all: "All views",
  more: (count: number) => `${count} more`,
  search: "Search for a view",
  create: "New view",
  options: (name: string) => `Options for ${name}`,
  rename: "Rename view",
  renameHint: "Press Enter to save",
}

export interface SavedView {
  value: string
  label: string
  icon?: React.ReactNode
  count?: React.ReactNode
  /** Who can see it, as a small mark before the name. The label is in its tooltip. */
  scope?: { icon: React.ReactNode; label: string }
  /** A second line in the tooltip of the tab, such as what the view leaves out. */
  description?: React.ReactNode
}

interface ViewOptionsProps {
  /**
   * The entries for the menu of one view: `DropdownMenuItem`s, submenus, separators. It opens from the open tab and from
   * the rows of the list. `show` puts a panel in its place, such as an `IconPicker`, and `show(null)` closes that.
   */
  menu?: (view: SavedView, show: (panel: React.ReactNode) => void) => React.ReactNode
  /** Adds "Rename view" as the first entry. */
  onRename?: (value: string, label: string) => void
}

/** Arrow keys in a popup belong to the popup. React would also hand them to the tabs it was opened from. */
function keepArrows(event: React.KeyboardEvent) {
  if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) event.stopPropagation()
}

function RenameView({
  view,
  labels,
  onRename,
  onDone,
}: {
  view: SavedView
  labels: typeof viewLabels
  onRename: (value: string, label: string) => void
  onDone: () => void
}) {
  const id = React.useId()
  const [name, setName] = React.useState(view.label)
  return (
    <form
      data-slot="view-rename"
      onSubmit={(event) => {
        event.preventDefault()
        const next = name.trim()
        if (next && next !== view.label) onRename(view.value, next)
        onDone()
      }}
    >
      {/* A form right inside a popover takes no part in the layout, so its width and distances are in here. */}
      <div className="vstack w-60 gap-2 p-1">
        <Label htmlFor={id} className="px-1 pt-0.5">
          {labels.rename}
        </Label>
        <InputGroup className="rounded-md">
          <InputGroupInput
            id={id}
            value={name}
            placeholder={view.label}
            aria-description={labels.renameHint}
            onChange={(event) => setName(event.target.value)}
            onFocus={(event) => event.target.select()}
          />
          <InputGroupAddon align="inline-end">
            <Tooltip>
              <TooltipTrigger render={<Kbd />}>
                <Icon icon={ArrowTurnBackwardIcon} />
              </TooltipTrigger>
              <TooltipContent>{labels.renameHint}</TooltipContent>
            </Tooltip>
          </InputGroupAddon>
        </InputGroup>
      </div>
    </form>
  )
}

/** Turns `children`, a tab or a small button, into the one that opens the menu of a view. */
function ViewOptions({
  view,
  menu,
  onRename,
  labels,
  disabled = false,
  children,
}: ViewOptionsProps & {
  view: SavedView
  labels: typeof viewLabels
  /** The tabs that are not open yet only open their view. */
  disabled?: boolean
  children: React.ReactElement
}) {
  const anchor = React.useRef<HTMLButtonElement>(null)
  const [open, setOpen] = React.useState(false)
  const [panel, setPanel] = React.useState<{ open: boolean; content: React.ReactNode }>({ open: false, content: null })
  // What was shown stays while it fades out.
  const show = (content: React.ReactNode) =>
    setPanel((now) => (content === null ? { ...now, open: false } : { open: true, content }))
  return (
    <>
      <DropdownMenu open={open && !disabled} onOpenChange={(next) => setOpen(next && !disabled)}>
        <DropdownMenuTrigger ref={anchor} render={children} aria-haspopup={disabled ? undefined : "menu"} />
        <DropdownMenuContent align="start" className="min-w-40" onKeyDown={keepArrows}>
          {onRename && (
            <DropdownMenuItem
              onClick={() =>
                show(<RenameView view={view} labels={labels} onRename={onRename} onDone={() => show(null)} />)
              }
            >
              <Icon icon={PencilEdit02Icon} />
              {labels.rename}
            </DropdownMenuItem>
          )}
          {menu?.(view, show)}
        </DropdownMenuContent>
      </DropdownMenu>
      <Popover open={panel.open} onOpenChange={(next) => !next && show(null)}>
        <PopoverContent
          anchor={anchor}
          align="start"
          variant="flush"
          aria-label={labels.options(view.label)}
          className="w-auto max-w-80"
          onKeyDown={keepArrows}
        >
          {panel.content}
        </PopoverContent>
      </Popover>
    </>
  )
}

function ViewScope({ icon, label }: NonNullable<SavedView["scope"]>) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={<span role="img" aria-label={label} className="flex icons-12 shrink-0 text-muted-foreground" />}
      >
        {icon}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

/** The inside of a tab: icon, scope, name and count. The name gives up at 160px. */
function ViewName({ view, name }: { view: SavedView; name?: React.Ref<HTMLSpanElement> }) {
  return (
    <>
      {view.icon}
      {view.scope && <ViewScope {...view.scope} />}
      <span ref={name} className="max-w-40 min-w-0 truncate">
        {view.label}
      </span>
      {view.count !== undefined && <span className="text-muted-foreground tabular-nums">{view.count}</span>}
    </>
  )
}

function ViewTab({
  view,
  active,
  ...options
}: ViewOptionsProps & { view: SavedView; active: boolean; labels: typeof viewLabels }) {
  const { ref, clipped } = useClipped<HTMLSpanElement>()
  const tab = (
    <TooltipTrigger
      render={
        // Only the last tab that is left gives way, the others have moved into the menu by then.
        <TabsTrigger value={view.value} className="min-w-0 shrink">
          <ViewName view={view} name={ref} />
        </TabsTrigger>
      }
    />
  )
  return (
    <Tooltip disabled={!clipped && !view.description}>
      {options.menu || options.onRename ? (
        <ViewOptions view={view} disabled={!active} {...options}>
          {tab}
        </ViewOptions>
      ) : (
        tab
      )}
      <TooltipContent className="flex-col items-start gap-0">
        {view.label}
        {view.description && <span className="text-muted-foreground tabular-nums">{view.description}</span>}
      </TooltipContent>
    </Tooltip>
  )
}

/** All views in a list: search, open, rename, move. */
function ViewList({
  views,
  value,
  onValueChange,
  onReorder,
  onCreate,
  onClose,
  labels,
  ...options
}: ViewOptionsProps &
  Pick<ViewTabsProps, "views" | "value" | "onValueChange" | "onReorder" | "onCreate"> & {
    onClose: () => void
    labels: typeof viewLabels
  }) {
  const [query, setQuery] = React.useState("")
  const words = query.trim().toLowerCase()
  const found = views.filter((view) => view.label.toLowerCase().includes(words))
  const movable = Boolean(onReorder) && !words
  return (
    <>
      <MenuSearchRow data-slot="view-menu-search">
        <input
          type="search"
          spellCheck={false}
          aria-label={labels.search}
          placeholder={labels.search}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className={cn(menuSearchInput, "[&::-webkit-search-cancel-button]:hidden")}
        />
      </MenuSearchRow>
      {found.length === 0 && <MenuStatus query={query} />}
      <Sortable
        items={found.map((view) => view.value)}
        onReorder={(next) => onReorder?.(next)}
        disabled={!movable}
        className="max-h-72 overflow-y-auto p-1 empty:hidden"
      >
        {found.map((view) => (
          <SortableItem key={view.value} value={view.value} label={view.label} className="group/view-row gap-0 p-0">
            <button
              type="button"
              data-slot="view-menu-row"
              aria-current={view.value === value || undefined}
              onClick={() => {
                onValueChange(view.value)
                onClose()
              }}
              className={cn(
                row,
                (options.menu || options.onRename) && "pe-8 group-has-aria-expanded/view-row:bg-accent"
              )}
            >
              {(view.icon || view.scope || onReorder) && (
                <span
                  data-slot="view-menu-glyph"
                  className={cn(
                    "centered min-w-4 shrink-0 gap-2 text-muted-foreground",
                    movable &&
                      "transition-opacity duration-150 pointer-fine:group-focus-within/view-row:opacity-0 pointer-fine:group-hover/view-row:opacity-0 pointer-fine:group-data-dragging/view-row:opacity-0"
                  )}
                >
                  {view.icon}
                  {view.scope && <ViewScope {...view.scope} />}
                </span>
              )}
              <span className="take-rest truncate">{view.label}</span>
            </button>
            {/* It takes the place of the icon. Without a pointer to hover with, both are there, side by side. */}
            {movable && (
              <SortableHandle className="absolute inset-y-0 start-2 my-auto me-0 w-4 pointer-coarse:relative pointer-coarse:start-0 pointer-coarse:-order-1 pointer-coarse:ms-1" />
            )}
            {(options.menu || options.onRename) && (
              <ViewOptions view={view} labels={labels} {...options}>
                <Button
                  variant="muted"
                  size="icon-xs"
                  aria-label={labels.options(view.label)}
                  className="absolute inset-y-0 end-1 my-auto opacity-0 transition-opacity duration-150 group-focus-within/view-row:opacity-100 group-hover/view-row:opacity-100 aria-expanded:opacity-100 pointer-coarse:opacity-100"
                >
                  <Icon icon={MoreHorizontalIcon} />
                </Button>
              </ViewOptions>
            )}
          </SortableItem>
        ))}
      </Sortable>
      {onCreate && (
        <div data-slot="view-menu-footer" className="vstack border-t border-popover-border p-1">
          <button
            type="button"
            className={cn(row, "text-muted-foreground")}
            onClick={() => {
              onClose()
              onCreate()
            }}
          >
            <Icon icon={PlusSignIcon} />
            {labels.create}
          </button>
        </div>
      )}
    </>
  )
}

export interface ViewTabsProps extends Omit<React.ComponentProps<"div">, "children">, ViewOptionsProps {
  views: SavedView[]
  value: string
  onValueChange: (value: string) => void
  /** How many tabs there are at most. The others are in the menu, and so are those without room. */
  max?: number
  /** Makes the views movable. */
  onReorder?: (values: string[]) => void
  /** Adds a plus after the tabs, or "New view" to the menu. */
  onCreate?: () => void
  /** The name of the row of views for screen readers. */
  label?: string
  actions?: React.ReactNode
  labels?: Partial<typeof viewLabels>
}

/**
 * The saved views of a table. Three stay as tabs, the rest moves into a menu with a search, where people can also
 * reorder them. The open view always stays in the row, and a click on it opens its own menu.
 */
function ViewTabs({
  className,
  views,
  value,
  onValueChange,
  max = 3,
  menu,
  onRename,
  onReorder,
  onCreate,
  label = "Views",
  actions,
  labels,
  ...props
}: ViewTabsProps) {
  const text = { ...viewLabels, ...labels }
  const [open, setOpen] = React.useState(false)
  const { measure, shown } = useFold(
    views.length,
    views.findIndex((view) => view.value === value),
    { limit: max, hug: true }
  )
  const hidden = views.length - shown.length
  // To put them in order, the list is there from the second view on, also when every view has room.
  const movable = Boolean(onReorder) && views.length > 1
  // Buttons that only matter to people who are there: they show up with the pointer or the focus.
  const quiet =
    "shrink-0 opacity-0 transition-opacity duration-150 group-focus-within/view-tabs:opacity-100 group-hover/view-tabs:opacity-100 aria-expanded:opacity-100 pointer-coarse:opacity-100"
  return (
    <div data-slot="view-tabs" className={cn("group/view-tabs hstack take-rest gap-2", className)} {...props}>
      <div className="hstack take-rest">
        <div data-slot="view-tabs-row" className="@container/views relative hstack min-w-0 gap-1.5">
          <div
            ref={measure}
            aria-hidden
            inert
            className="pointer-events-none invisible absolute flex h-0 gap-1.5 overflow-hidden"
          >
            {views.map((view) => (
              <span key={view.value} className={tabsTriggerVariants()}>
                <ViewName view={view} />
              </span>
            ))}
            <Button variant="ghost" size="sm" tabIndex={-1} className="shrink-0">
              {text.more(views.length)}
            </Button>
            {/* While every view has room, these two are there instead. */}
            {movable && <Button variant="ghost" size="icon-sm" tabIndex={-1} />}
            {onCreate && <Button variant="ghost" size="icon-sm" tabIndex={-1} />}
          </div>
          <Tabs value={value} onValueChange={onValueChange} className="min-w-0">
            <TabsList fold={false} aria-label={label} className="min-w-0">
              {shown.map((index) => (
                <ViewTab
                  key={views[index].value}
                  view={views[index]}
                  active={views[index].value === value}
                  menu={menu}
                  onRename={onRename}
                  labels={text}
                />
              ))}
            </TabsList>
          </Tabs>
          {(hidden > 0 || movable) && (
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger
                render={
                  hidden > 0 ? (
                    <Button variant="ghost" size="sm" className="shrink-0 text-muted-foreground" />
                  ) : (
                    <Button variant="ghost" size="icon-sm" aria-label={text.all} className={quiet} />
                  )
                }
              >
                {hidden > 0 ? text.more(hidden) : <Icon icon={ArrowDown01Icon} />}
              </PopoverTrigger>
              <PopoverContent variant="flush" align="start" aria-label={text.all} className="w-64">
                <ViewList
                  views={views}
                  value={value}
                  onValueChange={onValueChange}
                  onReorder={onReorder}
                  onCreate={onCreate}
                  onClose={() => setOpen(false)}
                  menu={menu}
                  onRename={onRename}
                  labels={text}
                />
              </PopoverContent>
            </Popover>
          )}
          {onCreate && hidden === 0 && (
            <Button variant="ghost" size="icon-sm" aria-label={text.create} className={quiet} onClick={onCreate}>
              <Icon icon={PlusSignIcon} />
            </Button>
          )}
        </div>
      </div>
      {actions && (
        <div data-slot="view-tabs-actions" className="hstack shrink-0 gap-0.5">
          {actions}
        </div>
      )}
    </div>
  )
}

export interface DisplayOption {
  id: string
  label: string
  icon?: React.ReactNode
  visible: boolean
  /** Always shown, such as the name column. It can still be moved. */
  locked?: boolean
}

const displayLabels = {
  search: "Find a field",
  shown: "Shown",
  hidden: "Hidden",
  showAll: "Show all",
  hideAll: "Hide all",
  show: (label: string) => `Show ${label}`,
  hide: (label: string) => `Hide ${label}`,
}

/** Which fields a table, board or card shows, and in what order. Put it in a flush popover. */
function DisplayOptions({
  className,
  options,
  onChange,
  labels,
  ...props
}: Omit<React.ComponentProps<"div">, "onChange" | "children"> & {
  options: DisplayOption[]
  onChange: (options: DisplayOption[]) => void
  labels?: Partial<typeof displayLabels>
}) {
  const text = { ...displayLabels, ...labels }
  const [query, setQuery] = React.useState("")
  const matches = (option: DisplayOption) => option.label.toLowerCase().includes(query.trim().toLowerCase())
  const shown = options.filter((option) => option.visible)
  const hidden = options.filter((option) => !option.visible)
  const set = (id: string, visible: boolean) => {
    const changed = options.map((option) => (option.id === id ? { ...option, visible } : option))
    onChange([...changed.filter((option) => option.visible), ...changed.filter((option) => !option.visible)])
  }
  const toggle = (option: DisplayOption) => (
    <Button
      data-slot="display-visibility-toggle"
      variant="muted"
      size="icon-xs"
      disabled={option.locked}
      aria-label={option.visible ? text.hide(option.label) : text.show(option.label)}
      className="shrink-0"
      onClick={() => set(option.id, !option.visible)}
    >
      <Icon icon={option.visible ? ViewIcon : ViewOffSlashIcon} className={cn(!option.visible && "opacity-50")} />
    </Button>
  )
  const content = (option: DisplayOption) => (
    <span data-slot="display-item" className="hstack take-rest gap-2">
      {option.icon}
      <span className="truncate">{option.label}</span>
    </span>
  )
  const head = (title: string, action: string, visible: boolean) => (
    <div className="ms-2 me-1 ends gap-1.5 pb-1">
      <span className="text-xs leading-5 font-medium text-muted-foreground">{title}</span>
      <Button
        variant="link"
        size="xs"
        className="h-5 px-1"
        onClick={() => onChange(options.map((option) => (option.locked ? option : { ...option, visible })))}
      >
        {action}
      </Button>
    </div>
  )
  return (
    <div data-slot="display-options" className={cn("vstack min-h-0", className)} {...props}>
      <MenuSearchRow data-slot="display-search">
        <input
          type="search"
          aria-label={text.search}
          placeholder={text.search}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className={cn(menuSearchInput, "[&::-webkit-search-cancel-button]:hidden")}
        />
      </MenuSearchRow>
      <div data-slot="display-content" className="max-h-[45vh] min-h-0 overflow-y-auto p-1">
        {!options.some(matches) && <MenuStatus query={query} />}
        {shown.some(matches) && (
          <div data-slot="display-group" role="group" aria-label={text.shown} className="pt-2 pb-1">
            {head(text.shown, text.hideAll, false)}
            <Sortable
              items={shown.map((option) => option.id)}
              disabled={query !== ""}
              className="gap-0.5"
              onReorder={(ids) =>
                onChange([...ids.map((id) => options.find((option) => option.id === id)!), ...hidden])
              }
            >
              {shown.filter(matches).map((option) => (
                <SortableItem key={option.id} value={option.id} label={option.label} className="p-1 ps-2">
                  {/* In the padding, so that the icons stand in line with the search. */}
                  <SortableHandle className="absolute inset-y-0 start-0.5 my-auto me-0" />
                  {content(option)}
                  {toggle(option)}
                </SortableItem>
              ))}
            </Sortable>
          </div>
        )}
        {hidden.some(matches) && (
          <div data-slot="display-group" role="group" aria-label={text.hidden} className="pt-2 pb-1">
            {head(text.hidden, text.showAll, true)}
            <ul className="vstack gap-0.5">
              {hidden.filter(matches).map((option) => (
                <li key={option.id} className={cn(menuItem, "cursor-default p-1 ps-2 text-muted-foreground")}>
                  {content(option)}
                  {toggle(option)}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

/** Opens the display options. A dot says that the view differs from how it was saved. Use it as `PopoverTrigger render`. */
function DisplayTrigger({
  className,
  changed = false,
  label = "Display",
  changedLabel = "changed",
  children,
  ...props
}: Omit<ButtonProps, "children"> & {
  changed?: boolean
  /** The name of the button. */
  label?: string
  /** What screen readers hear after the name while there is a dot. */
  changedLabel?: string
  /** Text next to the icon. Without it the button is square. */
  children?: React.ReactNode
}) {
  return (
    <Button
      data-slot="display-trigger"
      variant="outline"
      size={children ? "sm" : "icon-sm"}
      aria-label={changed ? `${label}, ${changedLabel}` : label}
      className={cn("relative overflow-visible", className)}
      {...props}
    >
      <Icon icon={SlidersHorizontalIcon} />
      {children}
      {changed && <Dot size="lg" color="amber" className="absolute -end-1 -top-1 bg-ground" />}
    </Button>
  )
}

export { DisplayOptions, DisplayTrigger, ViewTabs }
