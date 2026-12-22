"use client"

import * as React from "react"

import { Card, type CardProps } from "@/components/ui/card"
import { useKeyboardScroll } from "@/hooks/use-keyboard-scroll"
import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

/** Where a card lands: in which column, and in front of which card. `null` is the end of the column. */
export interface CardTarget {
  column: string
  before: string | null
}

interface Moving extends CardTarget {
  id: string
  keys: boolean
}

interface BoardContextValue {
  moving: Moving | null
  hint: string
  /** What screen readers say a card is. */
  role: string
  onPointerDown: (id: string, event: React.PointerEvent<HTMLElement>) => void
  onKeyDown: (id: string, event: React.KeyboardEvent<HTMLElement>) => void
  onBlur: () => void
}
const BoardContext = React.createContext<BoardContextValue | null>(null)
const ColumnContext = React.createContext<string | null>(null)

const boardLabels = {
  instructions: "Press space to lift the card, the arrow keys to move it, space to drop it, escape to cancel.",
  lifted: (card: string, column: string, position: number, total: number) =>
    `Lifted ${card}. ${column}, position ${position} of ${total}.`,
  moved: (column: string, position: number, total: number) => `${column}, position ${position} of ${total}.`,
  dropped: (card: string, column: string, position: number) => `Dropped ${card} in ${column} at position ${position}.`,
  cancelled: "Move cancelled.",
  card: "movable card",
}

const controls = "a, button, input, textarea, select, [role=button], [contenteditable=true]"

/** Scrolls whatever is under the pointer while it stays close to an edge. */
function scrollNear(element: Element | null, x: number, y: number) {
  if (!element) return
  const box = element.getBoundingClientRect()
  const speed = (distance: number) => (distance < 48 ? Math.ceil((48 - Math.max(0, distance)) / 4) : 0)
  element.scrollBy(speed(box.right - x) - speed(x - box.left), speed(box.bottom - y) - speed(y - box.top))
}

/**
 * A row of 320px columns that scrolls sideways. With `onMove`, cards that have a `value` can be moved between
 * columns that have one: with the mouse, after a short hold on a touch screen, or with the keyboard.
 */
function Board({
  className,
  onMove,
  labels,
  children,
  ref,
  ...props
}: Div & {
  onMove?: (id: string, target: CardTarget) => void
  labels?: Partial<typeof boardLabels>
}) {
  const text = { ...boardLabels, ...labels }
  const { ref: board, tabIndex } = useKeyboardScroll(ref)
  const [moving, setMoving] = React.useState<Moving | null>(null)
  const [message, setMessage] = React.useState("")
  const hint = React.useId()

  const find = (kind: "column" | "card", value: string) =>
    board.current?.querySelector<HTMLElement>(`[data-${kind}="${CSS.escape(value)}"]`) ?? null
  const columns = () => [...(board.current?.querySelectorAll<HTMLElement>("[data-column]") ?? [])]
  const cards = (column: string, without: string) =>
    [...(find("column", column)?.querySelectorAll<HTMLElement>("[data-card]") ?? [])].filter(
      (card) => card.dataset.card !== without
    )
  const ids = (column: string, without: string) => cards(column, without).map((card) => card.dataset.card!)
  const homeOf = (id: string): CardTarget => {
    const column = find("card", id)?.closest<HTMLElement>("[data-column]")?.dataset.column ?? ""
    const all = [...(find("column", column)?.querySelectorAll<HTMLElement>("[data-card]") ?? [])]
    const next = all[all.findIndex((card) => card.dataset.card === id) + 1]
    return { column, before: next?.dataset.card ?? null }
  }
  const nameOf = (kind: "column" | "card", value: string) => find(kind, value)?.getAttribute("aria-label") ?? value
  const placeOf = ({ column, before }: CardTarget, id: string) => {
    const others = ids(column, id)
    return { position: (before ? others.indexOf(before) : others.length) + 1, total: others.length + 1 }
  }
  const finish = (id: string, target: CardTarget) => {
    const home = homeOf(id)
    if (target.column !== home.column || target.before !== home.before) onMove?.(id, target)
  }

  const onPointerDown = (id: string, event: React.PointerEvent<HTMLElement>) => {
    const card = event.currentTarget
    if (event.button !== 0 || (event.target as Element).closest(controls)) return
    const touch = event.pointerType !== "mouse"
    const { clientX: startX, clientY: startY } = event
    let point = { x: startX, y: startY }
    let copy: HTMLElement | null = null
    let target = homeOf(id)
    let frame = 0

    const start = () => {
      const box = card.getBoundingClientRect()
      copy = card.cloneNode(true) as HTMLElement
      copy.inert = true
      copy.removeAttribute("data-card")
      copy.dataset.dragging = "true"
      copy.dir = getComputedStyle(card).direction
      Object.assign(copy.style, {
        position: "fixed",
        left: `${box.left}px`,
        top: `${box.top}px`,
        width: `${box.width}px`,
        zIndex: "60",
        pointerEvents: "none",
      })
      document.body.append(copy)
      document.documentElement.style.cursor = "grabbing"
      setMoving({ id, keys: false, ...target })
      const tick = () => {
        const under = document.elementFromPoint(point.x, point.y)
        scrollNear(board.current, point.x, startY)
        scrollNear(under?.closest("[data-slot=kanban-column-content]") ?? null, startX, point.y)
        frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }
    const aim = () => {
      const column = columns().find((element) => {
        const box = element.getBoundingClientRect()
        return point.x >= box.left - 8 && point.x <= box.right + 8
      })
      if (!column) return
      const next = cards(column.dataset.column!, id).find((element) => {
        const box = element.getBoundingClientRect()
        return point.y < box.top + box.height / 2
      })
      target = { column: column.dataset.column!, before: next?.dataset.card ?? null }
      setMoving((now) =>
        now?.column === target.column && now.before === target.before ? now : { id, keys: false, ...target }
      )
    }
    const hold = touch ? setTimeout(start, 250) : undefined
    const move = (next: PointerEvent) => {
      point = { x: next.clientX, y: next.clientY }
      if (!copy) {
        const far = Math.hypot(point.x - startX, point.y - startY) > 5
        if (far && touch) return stop()
        if (far) start()
      }
      if (!copy) return
      copy.style.translate = `${point.x - startX}px ${point.y - startY}px`
      aim()
    }
    const stop = () => {
      clearTimeout(hold)
      cancelAnimationFrame(frame)
      copy?.remove()
      document.documentElement.style.cursor = ""
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", drop)
      window.removeEventListener("pointercancel", stop)
      window.removeEventListener("touchmove", still)
      window.removeEventListener("keydown", escape)
      setMoving(null)
    }
    const drop = () => {
      const moved = copy !== null
      stop()
      if (!moved) return
      // The click that ends a move is not a click on the card.
      const swallow = (click: MouseEvent) => click.stopPropagation()
      window.addEventListener("click", swallow, { capture: true, once: true })
      setTimeout(() => window.removeEventListener("click", swallow, { capture: true }))
      finish(id, target)
    }
    const still = (next: TouchEvent) => copy && next.preventDefault()
    const escape = (next: KeyboardEvent) => next.key === "Escape" && stop()
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", drop)
    window.addEventListener("pointercancel", stop)
    window.addEventListener("touchmove", still, { passive: false })
    window.addEventListener("keydown", escape)
  }

  const onKeyDown = (id: string, event: React.KeyboardEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) return
    const lifted = moving?.keys && moving.id === id
    if (!lifted) {
      if (event.key !== " ") return
      event.preventDefault()
      const home = homeOf(id)
      const { position, total } = placeOf(home, id)
      setMoving({ id, keys: true, ...home })
      setMessage(text.lifted(nameOf("card", id), nameOf("column", home.column), position, total))
      return
    }
    if (event.key === "Tab") return
    event.preventDefault()
    if (event.key === "Escape") {
      event.stopPropagation()
      setMoving(null)
      setMessage(text.cancelled)
    }
    if (event.key === " " || event.key === "Enter") {
      setMoving(null)
      setMessage(text.dropped(nameOf("card", id), nameOf("column", moving.column), placeOf(moving, id).position))
      finish(id, moving)
      // In another column the card is a new element, so the focus has to follow it.
      requestAnimationFrame(() => find("card", id)?.focus())
    }
    const down = { ArrowDown: 1, ArrowUp: -1 }[event.key] ?? 0
    const forward = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1
    const side = { ArrowRight: forward, ArrowLeft: -forward }[event.key] ?? 0
    if (!down && !side) return
    const order = columns().map((column) => column.dataset.column!)
    const column = order[Math.min(order.length - 1, Math.max(0, order.indexOf(moving.column) + side))]
    const others = ids(column, id)
    const at = placeOf(moving, id).position - 1 + down
    const before = others[Math.min(others.length, Math.max(0, at))] ?? null
    const { position, total } = placeOf({ column, before }, id)
    setMoving({ id, keys: true, column, before })
    setMessage(text.moved(nameOf("column", column), position, total))
    const near = before ? find("card", before) : (cards(column, id).at(-1) ?? find("column", column))
    near?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }

  const onBlur = () => moving?.keys && setMoving(null)
  return (
    // The same tree without `onMove`: when it is added later, the board stays the element that a `ref` holds.
    <BoardContext value={onMove ? { moving, hint, role: text.card, onPointerDown, onKeyDown, onBlur } : null}>
      <div
        ref={board}
        tabIndex={tabIndex}
        data-slot="board"
        className={cn("size-full [scrollbar-width:none] overflow-x-auto overflow-y-hidden px-6 py-1", className)}
        {...props}
      >
        <div data-slot="board-lanes" className="flex h-full w-max shrink-0 gap-3">
          {children}
        </div>
      </div>
      {onMove && (
        <>
          <span id={hint} hidden>
            {text.instructions}
          </span>
          <span role="status" aria-live="assertive" className="sr-only">
            {message}
          </span>
        </>
      )}
    </BoardContext>
  )
}

/** The place a card will land in. */
function DropLine({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      data-slot="kanban-drop-line"
      className={cn("pointer-events-none absolute inset-x-0 h-0.5 rounded-full bg-interactive", className)}
    />
  )
}

/**
 * `value` makes it a place cards can be moved to, named by its `aria-label`. If you move cards yourself,
 * set `data-drop` while one is over the column.
 */
function KanbanColumn({ className, value, ...props }: React.ComponentProps<"section"> & { value?: string }) {
  const board = React.use(BoardContext)
  return (
    <ColumnContext value={value ?? null}>
      <section
        data-slot="kanban-column"
        data-column={value}
        data-drop={(value !== undefined && board?.moving?.column === value) || undefined}
        className={cn(
          "group/kanban-column vstack max-h-full min-h-40 w-72 shrink-0 self-start overflow-hidden rounded-3xl bg-subtle text-xs ring-2 ring-transparent transition-shadow ring-inset data-drop:ring-interactive/40",
          className
        )}
        {...props}
      />
    </ColumnContext>
  )
}

function KanbanColumnHeader({
  className,
  icon,
  name,
  count,
  actions,
  ...props
}: Omit<React.ComponentProps<"header">, "children"> & {
  icon?: React.ReactNode
  name: string
  count?: number
  actions?: React.ReactNode
}) {
  return (
    <header
      data-slot="kanban-column-header"
      className={cn("ends h-10 shrink-0 gap-2 ps-5.25 pe-2", className)}
      {...props}
    >
      <div className="hstack icons-16 min-w-0 gap-1.5">
        {icon}
        <h3 data-slot="kanban-column-name" className="truncate text-sm leading-4 font-medium text-strong-foreground">
          {name}
        </h3>
        {count !== undefined && (
          <span data-slot="kanban-column-count" className="shrink-0 small-print tabular-nums">
            {count}
          </span>
        )}
      </div>
      {actions && (
        <div data-slot="kanban-column-actions" className="hstack shrink-0 text-muted-foreground">
          {actions}
        </div>
      )}
    </header>
  )
}

function KanbanColumnContent({ className, children, ...props }: Div) {
  const scroll = useKeyboardScroll<HTMLDivElement>()
  const moving = React.use(BoardContext)?.moving
  const column = React.use(ColumnContext)
  return (
    <div
      {...scroll}
      data-slot="kanban-column-content"
      className={cn("min-h-0 flex-1 [scrollbar-width:none] overflow-y-auto", className)}
    >
      <div className="relative mx-2 mb-2 vstack min-w-0 gap-2" {...props}>
        {children}
        {moving && moving.column === column && moving.before === null && <DropLine className="-bottom-1.25" />}
      </div>
    </div>
  )
}

/**
 * With a `value` the card can be moved; its `aria-label` is how screen readers call it. `onOpen` runs on a click
 * and on Enter, but not for the buttons inside. `size="md"` gives a card for a pipeline more air.
 */
function KanbanCard({
  className,
  variant = "default",
  size = "sm",
  value,
  onOpen,
  "aria-label": label,
  ...props
}: CardProps & { value?: string; onOpen?: () => void }) {
  const board = React.use(BoardContext)
  const column = React.use(ColumnContext)
  const { moving } = board ?? {}
  const movable = board !== null && value !== undefined
  const card = (
    <Card
      data-slot="kanban-card"
      variant={variant}
      size={size}
      interactive={movable || onOpen !== undefined}
      className={cn(
        "gap-2 px-(--card-inset) group-data-dragging/kanban-card:border-popover-border group-data-dragging/kanban-card:shadow-raised has-[>[data-slot=kanban-card-media]:first-child]:pt-0",
        movable && "cursor-grab",
        onOpen && "cursor-pointer",
        className
      )}
      {...props}
    />
  )
  if (!movable && !onOpen) return card
  return (
    <div
      role="group"
      tabIndex={0}
      data-slot="kanban-card-frame"
      data-card={value}
      data-lifted={(movable && moving?.id === value) || undefined}
      aria-label={label}
      aria-roledescription={movable ? board.role : undefined}
      aria-describedby={movable ? board.hint : undefined}
      onPointerDown={movable ? (event) => board.onPointerDown(value, event) : undefined}
      onClick={(event) => !(event.target as Element).closest(controls) && onOpen?.()}
      onBlur={movable ? board.onBlur : undefined}
      onKeyDown={(event) => {
        const lifted = movable && moving?.id === value
        if (event.key === "Enter" && !lifted && event.target === event.currentTarget) onOpen?.()
        if (movable) board.onKeyDown(value, event)
      }}
      className="group/kanban-card relative w-full min-w-0 touch-manipulation rounded-xl focus-glow -outline-offset-1 select-none has-[>[data-size=md]]:rounded-2xl data-lifted:*:data-[slot=kanban-card]:opacity-30"
    >
      {movable && moving?.before === value && moving.column === column && <DropLine className="-top-1.25" />}
      {card}
    </div>
  )
}

/** The reference on the left, the owner on the right. */
function KanbanCardHeader({ className, reference, children, ...props }: Div & { reference: React.ReactNode }) {
  return (
    <div data-slot="kanban-card-header" className={cn("ends h-5 min-w-0 gap-2", className)} {...props}>
      <span data-slot="kanban-card-ref" className="min-w-0 truncate small-print tabular-nums">
        {reference}
      </span>
      {children && (
        <div data-slot="kanban-card-header-aside" className="hstack shrink-0">
          {children}
        </div>
      )}
    </div>
  )
}

/** Up to two lines, or one with `lines={1}`. `actions` sit at the end, such as a menu. */
function KanbanCardTitle({
  className,
  leading,
  actions,
  lines = 2,
  children,
  ...props
}: Div & {
  /** An icon in front of the title, such as the stage. */
  leading?: React.ReactNode
  actions?: React.ReactNode
  lines?: 1 | 2
}) {
  return (
    <div
      data-slot="kanban-card-title"
      className={cn("flex icons-16 min-w-0 items-start gap-1.5", className)}
      {...props}
    >
      {leading && (
        <span data-slot="kanban-card-title-leading" className="mt-0.5 flex shrink-0">
          {leading}
        </span>
      )}
      <h4
        className={cn(
          "take-rest text-sm leading-snug font-medium break-words",
          lines === 1 ? "line-clamp-1" : "line-clamp-2"
        )}
      >
        {children}
      </h4>
      {actions && (
        <div data-slot="kanban-card-title-actions" className="-me-1 -mt-0.5 -mb-1.5 shrink-0">
          {actions}
        </div>
      )}
    </div>
  )
}

/** Values without labels. `stack` gives each its own 32px row, `row` wraps them as pills, 4px apart. */
function KanbanCardFields({
  className,
  layout = "row",
  ...props
}: Div & {
  /** `stack` gives every field a line. */
  layout?: "row" | "stack"
}) {
  return (
    <div
      data-slot="kanban-card-fields"
      className={cn(
        "icons-16 min-w-0 text-sm empty:hidden",
        layout === "row"
          ? "hstack flex-wrap gap-1 pt-0.5"
          : "-mb-1.75 vstack *:flex *:h-8 *:items-center *:gap-1.5 [&_svg]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

/** One small line at the end, for what is read last. */
function KanbanCardFooter({ className, ...props }: Div) {
  return (
    <div
      data-slot="kanban-card-footer"
      className={cn("ends min-h-5 gap-2 small-print [&>[data-slot=button]:last-child]:-me-1.5", className)}
      {...props}
    />
  )
}

/** A picture or a map across the top of a card. Make it the first child. */
function KanbanCardMedia({ className, ...props }: Div) {
  return (
    <div
      data-slot="kanban-card-media"
      className={cn(
        "relative -mx-(--card-inset) mb-1 centered aspect-[3/1] icons-16 w-[calc(100%+2*var(--card-inset))] shrink-0 overflow-hidden border-b bg-muted text-muted-foreground [&>img]:size-full [&>img]:object-cover",
        className
      )}
      {...props}
    />
  )
}

/** The landing place in an empty column. It opens up while a card is over the column. */
function KanbanColumnEmpty({ className, ...props }: Div) {
  return (
    <div
      data-slot="kanban-column-empty"
      className={cn(
        "hstack rounded-xl border border-dashed border-transparent px-3 py-1 small-print transition-colors group-data-drop/kanban-column:min-h-20 group-data-drop/kanban-column:justify-center group-data-drop/kanban-column:border-strong-border",
        className
      )}
      {...props}
    />
  )
}

/** Placeholder cards for a board without any records. They settle into place while the pointer is over the board. */
function KanbanColumnGhosts({
  className,
  cards = [2, 3, 2],
  column = 0,
  ...props
}: Omit<Div, "children"> & {
  /** How many lines each card has. */
  cards?: number[]
  /** The position of the column, so the columns follow one another. */
  column?: number
}) {
  const widths = ["72%", "48%", "86%", "58%", "40%", "66%", "78%"]
  return (
    <div
      aria-hidden
      data-slot="kanban-column-ghosts"
      className={cn(
        "pointer-events-none mx-2 mb-2 vstack min-w-0 gap-2 fade-bottom [--fade-bottom-stop:20%]",
        className
      )}
      {...props}
    >
      {cards.map((lines, row) => (
        <Card
          key={row}
          data-slot="kanban-ghost-card"
          size="sm"
          className="gap-2 px-3 select-none motion-safe:group-hover/ghost:animate-ghost-settle motion-safe:group-hover/ghost:[animation-delay:var(--ghost-delay)]"
          style={{ "--ghost-delay": `${90 * row + 70 * column}ms` } as React.CSSProperties}
        >
          {Array.from({ length: lines }, (_, line) => (
            <span
              key={line}
              className={cn("rounded-full bg-muted", line === 0 ? "h-2" : "h-1.5")}
              style={{ width: widths[(row * 3 + line * 2 + column) % widths.length] }}
            />
          ))}
        </Card>
      ))}
    </div>
  )
}

export {
  Board,
  KanbanCard,
  KanbanCardFields,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardMedia,
  KanbanCardTitle,
  KanbanColumn,
  KanbanColumnContent,
  KanbanColumnEmpty,
  KanbanColumnGhosts,
  KanbanColumnHeader,
}
