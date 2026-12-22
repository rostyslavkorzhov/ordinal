"use client"

import * as React from "react"

import { Grip } from "@/components/ui/grip"
import { menuItem } from "@/lib/styles"
import { cn } from "@/lib/utils"

interface Drag {
  id: string
  from: number
  to: number
  /** How far it is from where it was lifted, along the list. */
  offset: number
  keys: boolean
  /** Where every item was at that moment. A row that reads from right to left counts from the right. */
  boxes: { start: number; size: number }[]
  sign: 1 | -1
  slot: React.CSSProperties
}

interface SortableContextValue {
  drag: Drag | null
  items: string[]
  disabled: boolean
  moved: (by: number) => string | undefined
  lift: (id: string, event: React.PointerEvent<HTMLElement>) => void
  onKeyDown: (id: string, event: React.KeyboardEvent<HTMLElement>) => void
}
const SortableContext = React.createContext<SortableContextValue | null>(null)
const SortableItemContext = React.createContext<{ id: string; label?: string; disabled: boolean } | null>(null)

const sortableLabels = {
  instructions: "Press space to lift, the arrow keys to move, space to drop, escape to cancel.",
  lifted: (position: number, total: number) => `Lifted. Position ${position} of ${total}.`,
  moved: (position: number, total: number) => `Position ${position} of ${total}.`,
  dropped: (position: number, total: number) => `Dropped at position ${position} of ${total}.`,
  cancelled: "Move cancelled.",
}

const reorder = <T,>(list: T[], from: number, to: number) => {
  const next = [...list]
  next.splice(to, 0, ...next.splice(from, 1))
  return next
}

/** How far the lifted item has to go to stand at `to`. */
const way = ({ boxes, from }: Drag, to: number) => {
  const [start, end] = [boxes[from], boxes[to]]
  return to > from ? end.start + end.size - start.start - start.size : end.start - start.start
}

/** The place whose middle the lifted item has passed. */
const placeOf = ({ boxes, from }: Drag, offset: number) => {
  const middle = boxes[from].start + boxes[from].size / 2 + offset
  let to = from
  boxes.forEach((box, index) => {
    const center = box.start + box.size / 2
    if (index < from && middle < center) to = Math.min(to, index)
    if (index > from && middle > center) to = Math.max(to, index)
  })
  return to
}

/** How far an item makes room while another one is on its way. */
const roomFor = ({ boxes, from, to }: Drag, at: number) => {
  const gap = boxes.length > 1 ? Math.max(0, boxes[1].start - boxes[0].start - boxes[0].size) : 0
  if (at > from && at <= to) return -boxes[from].size - gap
  if (at < from && at >= to) return boxes[from].size + gap
  return 0
}

/**
 * A list people put in order, by dragging the handle or with the keyboard. `items` are the ids in their current order;
 * `onReorder` gets the new order once the item is dropped. A grey field shows where it will land.
 */
function Sortable({
  className,
  items,
  onReorder,
  layout = "vertical",
  disabled = false,
  labels,
  children,
  ref,
  ...props
}: Omit<React.ComponentProps<"ul">, "onChange"> & {
  items: string[]
  onReorder: (items: string[]) => void
  /** `horizontal` is a single row, such as the columns of a board. */
  layout?: "vertical" | "horizontal"
  disabled?: boolean
  labels?: Partial<typeof sortableLabels>
}) {
  const text = { ...sortableLabels, ...labels }
  const list = React.useRef<HTMLUListElement>(null)
  React.useImperativeHandle(ref, () => list.current!, [])
  const [drag, setDrag] = React.useState<Drag | null>(null)
  const [message, setMessage] = React.useState("")
  const hint = React.useId()
  const row = layout === "horizontal"

  const start = (id: string, keys: boolean): Drag => {
    const rows = [...list.current!.querySelectorAll<HTMLElement>(":scope > [data-slot=sortable-item]")]
    const from = items.indexOf(id)
    const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = rows[from]
    const { borderRadius } = getComputedStyle(rows[from])
    const sign = row && getComputedStyle(list.current!).direction === "rtl" ? -1 : 1
    return {
      id,
      from,
      to: from,
      offset: 0,
      keys,
      sign,
      slot: { left: offsetLeft, top: offsetTop, width: offsetWidth, height: offsetHeight, borderRadius },
      boxes: rows.map((item) => {
        const box = item.getBoundingClientRect()
        if (!row) return { start: box.top, size: box.height }
        return { start: sign === 1 ? box.left : -box.right, size: box.width }
      }),
    }
  }

  const lift = (id: string, event: React.PointerEvent<HTMLElement>) => {
    if (disabled || event.button !== 0) return
    event.preventDefault()
    event.currentTarget.focus()
    const at = (point: { clientX: number; clientY: number }) => (row ? point.clientX : point.clientY)
    const origin = at(event)
    let latest = start(id, false)
    setDrag(latest)
    const move = (next: PointerEvent) => {
      const offset = (at(next) - origin) * latest.sign
      latest = { ...latest, offset, to: placeOf(latest, offset) }
      setDrag(latest)
    }
    const stop = (cancel: boolean) => {
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", drop)
      window.removeEventListener("pointercancel", abort)
      window.removeEventListener("keydown", escape)
      setDrag(null)
      if (!cancel && latest.to !== latest.from) onReorder(reorder(items, latest.from, latest.to))
    }
    const drop = () => stop(false)
    const abort = () => stop(true)
    const escape = (next: KeyboardEvent) => next.key === "Escape" && stop(true)
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", drop)
    window.addEventListener("pointercancel", abort)
    window.addEventListener("keydown", escape)
  }

  const onKeyDown = (id: string, event: React.KeyboardEvent<HTMLElement>) => {
    const lifted = drag?.keys && drag.id === id
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault()
      if (!lifted) {
        const next = start(id, true)
        setDrag(next)
        setMessage(text.lifted(next.from + 1, items.length))
      } else {
        setDrag(null)
        setMessage(text.dropped(drag.to + 1, items.length))
        if (drag.to !== drag.from) onReorder(reorder(items, drag.from, drag.to))
      }
    }
    if (!lifted) return
    if (event.key === "Escape") {
      event.preventDefault()
      event.stopPropagation()
      setDrag(null)
      setMessage(text.cancelled)
    }
    const [back, on] = row ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"]
    const step = event.key === on ? drag.sign : event.key === back ? -drag.sign : 0
    if (step) {
      event.preventDefault()
      const to = Math.min(items.length - 1, Math.max(0, drag.to + step))
      setDrag({ ...drag, to, offset: way(drag, to) })
      setMessage(text.moved(to + 1, items.length))
    }
  }

  const moved = (by: number) => {
    if (!by) return undefined
    return row ? `${by * (drag?.sign ?? 1)}px 0` : `0 ${by}px`
  }

  return (
    <SortableContext.Provider value={{ drag, items, disabled, moved, lift, onKeyDown }}>
      <ul
        ref={list}
        data-slot="sortable"
        data-layout={layout}
        data-dragging={drag ? true : undefined}
        aria-describedby={hint}
        className={cn("relative vstack min-w-0 data-[layout=horizontal]:flex-row", row && "gap-1", className)}
        {...props}
      >
        {drag && (
          <li
            aria-hidden
            data-slot="sortable-slot"
            className="pointer-events-none absolute list-none bg-muted"
            style={{ ...drag.slot, translate: moved(way(drag, drag.to)) }}
          />
        )}
        {children}
      </ul>
      <span id={hint} hidden>
        {text.instructions}
      </span>
      <span role="status" aria-live="assertive" className="sr-only">
        {message}
      </span>
    </SortableContext.Provider>
  )
}

/** One item, with the looks of a menu row. `label` is what the handle is called for screen readers. */
function SortableItem({
  className,
  value,
  label,
  disabled = false,
  style,
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "value"> & {
  value: string
  label?: string
  /** It cannot be picked up. The others still move around it. */
  disabled?: boolean
}) {
  const sortable = React.useContext(SortableContext)
  if (!sortable) throw new Error("SortableItem has to be inside Sortable.")
  const { drag, items, moved } = sortable
  const dragging = drag?.id === value
  return (
    <SortableItemContext.Provider value={{ id: value, label, disabled }}>
      <li
        data-slot="sortable-item"
        data-dragging={dragging || undefined}
        data-disabled={disabled || undefined}
        className={cn(
          menuItem,
          "group/sortable-item min-w-0 cursor-default list-none pe-2 has-[[data-slot=sortable-item-handle]:focus-visible]:bg-accent data-disabled:opacity-60",
          drag && !dragging && "transition-[translate] duration-fast ease-smooth-out motion-reduce:transition-none",
          dragging && "z-10 cursor-grabbing bg-popover shadow-raised ring-1 ring-popover-border",
          className
        )}
        style={{
          ...style,
          translate: drag ? moved(dragging ? drag.offset : roomFor(drag, items.indexOf(value))) : undefined,
        }}
        {...props}
      >
        {children}
      </li>
    </SortableItemContext.Provider>
  )
}

/** The grip: a short bar. It shows while the pointer is over the item; with `always` it stays visible. */
function SortableHandle({
  className,
  always = false,
  children = <Grip size="2xs" intent="move" />,
  ...props
}: React.ComponentProps<"button"> & { always?: boolean }) {
  const sortable = React.useContext(SortableContext)
  const item = React.useContext(SortableItemContext)
  if (!sortable || !item) throw new Error("SortableHandle has to be inside SortableItem.")
  return (
    <button
      type="button"
      data-slot="sortable-item-handle"
      aria-label={item.label ? `Reorder ${item.label}` : "Reorder"}
      aria-pressed={sortable.drag?.id === item.id}
      disabled={sortable.disabled || item.disabled}
      onPointerDown={(event) => sortable.lift(item.id, event)}
      onKeyDown={(event) => sortable.onKeyDown(item.id, event)}
      className={cn(
        // Four pixels are enough to see, not to hit.
        "relative -me-1 centered h-4 shrink-0 cursor-grab touch-none text-muted-foreground transition-opacity duration-150 outline-none after:absolute after:-inset-x-1.5 after:-inset-y-1 disabled:invisible *:data-[slot=grip]:in-focus-visible:bg-ring *:data-[slot=grip]:in-focus-visible:ring-3 *:data-[slot=grip]:in-focus-visible:ring-ring/30 pointer-coarse:after:-inset-x-2",
        !always &&
          "opacity-0 group-hover/sortable-item:opacity-100 group-has-focus-visible/sortable-item:opacity-100 group-data-dragging/sortable-item:opacity-100 pointer-coarse:opacity-100",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export { Sortable, SortableHandle, SortableItem }
