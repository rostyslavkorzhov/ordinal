"use client"

import * as React from "react"
import {
  ArrowDown01Icon,
  ArrowDown02Icon,
  ArrowRight01Icon,
  ArrowUp02Icon,
  DragDropVerticalIcon,
  InformationCircleIcon,
  MoreHorizontalIcon,
} from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { ContextMenu, ContextMenuContent, ContextMenuTrigger } from "@/components/ui/context-menu"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Icon } from "@/components/ui/icon"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { TableNewEntryBadge } from "@/components/ui/table"
import { Tooltip, TooltipContent, TooltipTrigger, TruncatedText } from "@/components/ui/tooltip"
import { useCopy } from "@/hooks/use-copy"
import { shorten } from "@/lib/shorten"
import { cn } from "@/lib/utils"

/*
 * Rows have one fixed height and stand 1px apart. That is also what makes long lists cheap: only the rows in view are
 * mounted, and finding them is a division.
 */
const HEIGHTS = { compact: 32, default: 36 } as const
const GAP = 1
const HEAD = 32
const FOOT = 36
const OVERSCAN = 8
const WIDTH = 180
const NARROWEST = 64
const SELECT = "_select"
const MENU = "_menu"

export interface DataTableColumn<Row> {
  id: string
  header: string
  icon?: React.ReactNode
  /** Pixels. 180 when left out. The last column takes the space that is left. */
  width?: number
  align?: "start" | "end"
  /** Stays in view while the others scroll, as long as that leaves half of the table for them. Put pinned columns first. */
  pinned?: boolean
  /** Leaves the column out while the table is narrower than this many pixels. A line below says what is missing. */
  from?: number
  /** Gives two rows and gets their order, as in `Array.sort`. Leave it out and the column cannot be sorted. */
  compare?: (a: Row, b: Row) => number
  cell: (row: Row) => React.ReactNode
  /** Buttons at the end of the cell, shown on hover and while the cell has the focus. */
  actions?: (row: Row) => React.ReactNode
  /** Replaces the cell while it is edited. Call `done` to go back. */
  edit?: (row: Row, done: () => void) => React.ReactNode
  /**
   * The cell in words. ⌘C copies it, and screen readers say it. Needed for cells that hold a pill or another control.
   * Left out, it is the text in the cell. Selected rows copy the columns that have it.
   */
  text?: (row: Row) => string
  footer?: React.ReactNode
}

export interface DataTableGroup<Row> {
  id: string
  label: React.ReactNode
  /** Sits at the end of the group's row, for one short figure. */
  aside?: React.ReactNode
  /** A line under the group's rows with one sum per column, by column id. */
  totals?: Record<string, React.ReactNode>
  rows: Row[]
}

export type DataTableSort = { column: string; direction: "asc" | "desc" } | null

/** Rows inside rows, such as the steps of an order. */
export interface DataTableTree<Row> {
  childrenOf: (row: Row) => Row[] | undefined
  expanded: ReadonlySet<string>
  onExpandedChange: (expanded: Set<string>) => void
}

/** A small mark after the first cell that explains something about the row. `busy` is a spinner, while it is saved. */
export interface DataTableRowState {
  label: string
  tone?: "interactive" | "warning" | "busy"
}

/** The text of a cell without what is only decoration, such as the initials of a person. */
function textIn(cell: HTMLElement) {
  const decoration = [...cell.querySelectorAll<HTMLElement>("[aria-hidden=true]")].filter((one) => !one.hidden)
  for (const one of decoration) one.hidden = true
  const text = cell.innerText.trim()
  for (const one of decoration) one.hidden = false
  return text
}

type Line<Row> =
  | { kind: "group"; id: string; group: DataTableGroup<Row> }
  | { kind: "total"; id: string; group: DataTableGroup<Row> }
  | { kind: "row"; id: string; row: Row; number: number; depth: number; parent: boolean }
  | { kind: "loading"; id: string }
  | { kind: "create"; id: string }

const english = {
  selectAll: "Select all",
  number: "Number",
  selectRow: (number: number) => `Select row ${number}`,
  expand: "Show what is inside",
  collapse: "Hide what is inside",
  options: "Options",
  move: "Move",
  create: "New entry",
  nothing: "Nothing here yet",
  loading: "Loading",
  copied: "Copied",
  omitted: (columns: string[]) => `Not shown at this width: ${columns.join(", ")}`,
}
export type DataTableLabels = typeof english

export interface DataTableProps<Row> {
  className?: string
  /** Says what the table lists. Read out when it gets the focus. */
  label: string
  columns: DataTableColumn<Row>[]
  /** Rows, or groups of rows. */
  rows?: Row[]
  groups?: DataTableGroup<Row>[]
  /** What tells the rows apart. Keep it stable, or rows lose their state. */
  rowId: (row: Row) => string
  /** `outline` puts a frame around it, 4px from the rows. For a table that stands alone and scrolls. */
  variant?: "default" | "outline"
  /** Rows of 36px, or of 32px to get more of them on the page. */
  density?: keyof typeof HEIGHTS
  /** The row whose record is open beside the table, by `id`. It is a little darker. */
  current?: string | null
  /** Leave out to hide the checkboxes. */
  selected?: ReadonlySet<string>
  onSelectedChange?: (selected: Set<string>) => void
  /** The column and the direction. Columns with `compare` sort themselves; otherwise sort the rows yourself. */
  sort?: DataTableSort
  onSortChange?: (sort: DataTableSort) => void
  /** The groups that are folded, by `id`. */
  collapsed?: ReadonlySet<string>
  onCollapsedChange?: (collapsed: Set<string>) => void
  /** Enter or a double click on a cell that has no editor. */
  onOpen?: (row: Row) => void
  /** Rows with rows under them. */
  tree?: DataTableTree<Row>
  /** Such as "will leave this view once you save it". */
  rowState?: (row: Row) => DataTableRowState | undefined
  /** Dropdown menu items for a row. They open from the button at its end and with a right click. */
  menu?: (row: Row, column?: string) => React.ReactNode
  /** Makes the columns resizable: drag the line between two headings, or press Alt with an arrow key. */
  onColumnResize?: (column: string, width: number) => void
  /** Makes the rows movable while nothing is sorted: drag the handle, or press Alt with an arrow key. */
  onMove?: (id: string, to: { before: string | null; group?: string }) => void
  /** Adds a line at the end for a new record. */
  onCreate?: () => void
  /** Pale rows at the end: eight while there is nothing yet, three while more are on their way. */
  loading?: boolean
  /** Asks for more rows when the end of the list comes near. Set `loading` until they are there. */
  onMore?: () => void
  /** Shown instead of rows when there are none. */
  empty?: React.ReactNode
  labels?: Partial<DataTableLabels>
}

/**
 * Records in rows, each on a soft ground with round corners. The arrow keys move between cells, Space selects the row,
 * Shift extends the selection, Enter edits or opens, Escape backs out.
 */
function DataTable<Row>({
  className,
  label,
  columns: allColumns,
  rows,
  groups,
  rowId,
  variant = "default",
  density = "default",
  current,
  selected,
  onSelectedChange,
  sort = null,
  onSortChange,
  collapsed,
  onCollapsedChange,
  onOpen,
  tree,
  rowState,
  menu,
  onColumnResize,
  onMove,
  onCreate,
  loading = false,
  onMore,
  empty,
  labels,
}: DataTableProps<Row>) {
  const text = { ...english, ...labels }
  const height = HEIGHTS[density]
  const pitch = height + GAP
  const root = React.useRef<HTMLDivElement>(null)
  const anchor = React.useRef<string | null>(null)
  const refocus = React.useRef(false)
  const [view, setView] = React.useState({ first: 0, count: 40 })
  const [edges, setEdges] = React.useState({ start: false, end: false })
  const [width, setWidth] = React.useState<number>()
  // On a phone one pinned column would cover nearly everything, so there it scrolls with the others.
  const [crowded, setCrowded] = React.useState(false)
  const [active, setActive] = React.useState<{ line: string | null; column: number }>({ line: null, column: 0 })
  const [editing, setEditing] = React.useState(false)
  const [target, setTarget] = React.useState<{ row: Row; column?: string } | null>(null)
  const [moving, setMoving] = React.useState<{ id: string; at: number } | null>(null)
  const [copied, copyText] = useCopy(1200)
  // Only the columns that fit. `hidden` is a string so that the state changes with its content, not on every resize.
  const [hidden, setHidden] = React.useState("")
  const columns = React.useMemo(() => {
    const gone = new Set(hidden.split("\n"))
    return allColumns.filter((column) => !gone.has(column.id))
  }, [allColumns, hidden])
  const pinnedWidth = columns.reduce((sum, column) => sum + (column.pinned ? (column.width ?? WIDTH) : 0), 0)
  const selectable = selected !== undefined
  const creatable = onCreate !== undefined
  const movable = onMove !== undefined && !sort
  const leading = selectable || onMove !== undefined

  const lines = React.useMemo(() => {
    const column = sort && columns.find((c) => c.id === sort.column)
    const order = (list: Row[]) =>
      column?.compare ? [...list].sort((a, b) => column.compare!(a, b) * (sort!.direction === "asc" ? 1 : -1)) : list
    const all: Line<Row>[] = []
    let number = 0
    const add = (list: Row[], depth = 0) =>
      order(list).forEach((row) => {
        const id = rowId(row)
        const inside = tree?.childrenOf(row)
        all.push({ kind: "row", id, row, number: ++number, depth, parent: !!inside?.length })
        if (inside && tree!.expanded.has(id)) add(inside, depth + 1)
      })
    if (groups)
      for (const group of groups) {
        all.push({ kind: "group", id: `group:${group.id}`, group })
        if (collapsed?.has(group.id)) number += group.rows.length
        else {
          add(group.rows)
          if (group.totals) all.push({ kind: "total", id: `total:${group.id}`, group })
        }
      }
    else add(rows ?? [])
    if (loading) {
      const count = all.length ? 3 : 8
      for (let i = 0; i < count; i++) all.push({ kind: "loading", id: `loading:${i}` })
    }
    if (creatable) all.push({ kind: "create", id: "create:" })
    return all
  }, [columns, rows, groups, rowId, sort, collapsed, tree, creatable, loading])

  const ids = React.useMemo(() => {
    const list = groups ? groups.flatMap((g) => g.rows) : (rows ?? [])
    const deep = (row: Row): string[] => [rowId(row), ...(tree?.childrenOf(row) ?? []).flatMap(deep)]
    return list.flatMap(deep)
  }, [groups, rows, rowId, tree])
  const indexOf = React.useMemo(() => new Map(lines.map((line, i) => [line.id, i])), [lines])
  const cells = [...(leading ? [SELECT] : []), ...columns.map((c) => c.id), ...(menu ? [MENU] : [])]
  const activeIndex = Math.max(0, indexOf.get(active.line ?? "") ?? 0)

  /** How far down a line can start and still be seen as a whole: between the column names and the sums. */
  const lowest = () => root.current!.clientHeight - HEAD - height - (columns.some((c) => c.footer) ? FOOT : 0)

  // The table gets shorter, for example because a bar opens under it. The row somebody has just ticked stays in view.
  const tall = React.useRef(0)
  const keepInView = React.useEffectEvent(() => {
    const element = root.current!
    const lost = tall.current - element.clientHeight
    tall.current = element.clientHeight
    const below = activeIndex * pitch - element.scrollTop - lowest()
    if (below > 0 && below <= lost && element.contains(document.activeElement)) element.scrollTop += below
  })

  // What is on screen. State changes only when a row enters or leaves, not on every pixel.
  React.useLayoutEffect(() => {
    const element = root.current!
    const read = () => {
      keepInView()
      const first = Math.max(0, Math.floor(element.scrollTop / pitch) - OVERSCAN)
      const count = Math.ceil(element.clientHeight / pitch) + OVERSCAN * 2
      setView((was) => (was.first === first && was.count === count ? was : { first, count }))
      // Counted from the side the text starts on, so it also works from right to left.
      const passed = Math.abs(element.scrollLeft)
      const start = passed > 0
      const end = passed + element.clientWidth < element.scrollWidth - 1
      setEdges((was) => (was.start === start && was.end === end ? was : { start, end }))
      if (lines.length === 0) setWidth(element.clientWidth)
      setCrowded(pinnedWidth > element.clientWidth / 2)
      setHidden(
        allColumns
          .filter((column) => column.from !== undefined && element.clientWidth < column.from)
          .map((column) => column.id)
          .join("\n")
      )
    }
    read()
    element.addEventListener("scroll", read, { passive: true })
    const resize = new ResizeObserver(read)
    resize.observe(element)
    return () => {
      element.removeEventListener("scroll", read)
      resize.disconnect()
    }
  }, [lines.length, allColumns, hidden, pinnedWidth, pitch])

  const nearEnd = view.first + view.count >= lines.length
  const askForMore = React.useEffectEvent(() => onMore?.())
  React.useEffect(() => {
    if (nearEnd && !loading) askForMore()
  }, [nearEnd, loading, lines.length])

  // One tab stop for the whole table: links and buttons in cells are reached with Enter instead.
  React.useLayoutEffect(() => {
    root
      .current!.querySelectorAll<HTMLElement>("[data-resting] :is(a[href], button, input, [tabindex='0'])")
      .forEach((el) => (el.tabIndex = -1))
  })

  React.useLayoutEffect(() => {
    if (!refocus.current) return
    refocus.current = false
    const element = root.current!
    const cell = element.querySelector<HTMLElement>("[data-active-cell]")
    if (!cell) return
    cell.focus({ preventScroll: true })
    // Sideways: next to the pinned columns instead of under them, and clear of the faded edge.
    if (cell.ariaColSpan || getComputedStyle(cell).position === "sticky") return
    const frame = element.getBoundingClientRect()
    const box = cell.getBoundingClientRect()
    const rtl = isRtl(element)
    const pinned = (leading ? 40 : 0) + (crowded ? 0 : pinnedWidth)
    const before = (rtl ? frame.right - box.right : box.left - frame.left) - pinned
    const after =
      (rtl ? frame.left - box.left : box.right - frame.right) + (menu ? 40 : 0) + Math.min(40, frame.width * 0.12)
    const passed = Math.abs(element.scrollLeft)
    const by = before < 0 ? (passed + before < 4 ? -passed : before) : after > 0 ? Math.min(before, after) : 0
    if (by) element.scrollLeft += rtl ? -by : by
  }, [active, view, columns, leading, menu, pinnedWidth, crowded])

  const moveTo = (index: number, column: number) => {
    const to = Math.max(0, Math.min(lines.length - 1, index))
    const element = root.current!
    const top = to * pitch
    if (top < element.scrollTop) element.scrollTop = top
    else if (top > element.scrollTop + lowest()) element.scrollTop = top - lowest()
    refocus.current = true
    setEditing(false)
    setActive({ line: lines[to]?.id ?? null, column: Math.max(0, Math.min(cells.length - 1, column)) })
    return to
  }

  /** A cell becomes the active one by having the focus, whoever put it there: a key, a click or a screen reader. */
  const follow = (line: string, column: number) => () =>
    setActive((now) => (now.line === line && now.column === column ? now : { line, column }))

  const select = (line: Line<Row>, extend = false) => {
    if (!selected || line?.kind !== "row") return
    const next = new Set(selected)
    const from = indexOf.get(anchor.current ?? "")
    if (extend && from !== undefined) {
      const to = indexOf.get(line.id)!
      for (const each of lines.slice(Math.min(from, to), Math.max(from, to) + 1))
        if (each.kind === "row") next.add(each.id)
    } else {
      if (next.has(line.id)) next.delete(line.id)
      else next.add(line.id)
      anchor.current = line.id
    }
    onSelectedChange?.(next)
  }

  const fold = (group: DataTableGroup<Row>) => {
    const next = new Set(collapsed)
    if (next.has(group.id)) next.delete(group.id)
    else next.add(group.id)
    onCollapsedChange?.(next)
  }

  const unfold = (id: string, open = !tree!.expanded.has(id)) => {
    const next = new Set(tree!.expanded)
    if (open) next.add(id)
    else next.delete(id)
    tree!.onExpandedChange(next)
  }

  const resize = (column: DataTableColumn<Row>, width: number) =>
    onColumnResize?.(column.id, Math.max(NARROWEST, Math.round(width)))

  // `at` is a position among `lines`: the row lands in front of the line that is there now.
  const drop = (id: string, at: number) => {
    const from = indexOf.get(id)!
    if (at === from || at === from + 1) return
    const to = Math.max(at, lines[0]?.kind === "group" ? 1 : 0)
    const heading = lines.slice(0, to).findLast((line) => line.kind === "group")
    const next = lines[to]
    onMove?.(id, {
      before: next?.kind === "row" ? next.id : null,
      group: heading?.kind === "group" ? heading.group.id : undefined,
    })
  }

  const enter = (line: Line<Row>, column: number, cell?: Element | null) => {
    if (line.kind === "group") return fold(line.group)
    if (line.kind === "create") return onCreate?.()
    if (line.kind !== "row") return
    if (cells[column] === MENU) return cell?.querySelector<HTMLElement>("button")?.click()
    const definition = columns[column - (leading ? 1 : 0)]
    if (!definition) return select(line)
    if (definition.edit) {
      setActive({ line: line.id, column })
      return setEditing(true)
    }
    const control = cell?.querySelector<HTMLElement>("a[href], button")
    if (!control) return onOpen?.(line.row)
    control.focus()
    // A pill opens its list at once.
    if (control.ariaHasPopup) control.click()
  }

  const copy = (line: Line<Row>, column: number, cell: HTMLElement) => {
    const given = columns.filter((each) => each.text)
    const picked = lines.flatMap((each) => (each.kind === "row" && selected?.has(each.id) ? [each.row] : []))
    const own = line.kind === "row" ? columns[column - (leading ? 1 : 0)]?.text?.(line.row) : undefined
    const value =
      picked.length && given.length
        ? picked.map((row) => given.map((each) => each.text!(row)).join("\t")).join("\n")
        : (own ?? textIn(cell))
    if (value) void copyText(value)
  }

  // The cell takes the focus back only if the editor still had it. After a click on something else
  // the focus goes where the click was aimed.
  const leave = () => {
    const cell = root.current!.querySelector<HTMLElement>("[data-editing]")
    if (cell?.contains(document.activeElement)) cell.focus({ preventScroll: true })
    setEditing(false)
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    const line = lines[activeIndex]
    const target = event.target as HTMLElement
    if (!line || !target.closest("[data-active-cell]")) return
    // Inside a cell the control that has the focus keeps its keys; Escape returns to the cell.
    if (!target.matches("[data-active-cell]")) {
      if (event.key === "Escape" && !event.defaultPrevented) {
        event.preventDefault()
        if (editing) leave()
        else target.closest<HTMLElement>("[data-active-cell]")!.focus()
      }
      return
    }
    const page = Math.max(1, Math.floor(root.current!.clientHeight / pitch) - 2)
    const { column } = active
    const mod = event.metaKey || event.ctrlKey
    const definition = columns[column - (leading ? 1 : 0)]
    const sideways = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0
    const forward = isRtl(root.current!) ? -sideways : sideways
    const open = tree && line.kind === "row" && line.parent ? tree.expanded.has(line.id) : undefined
    if (event.altKey && forward && onColumnResize && definition) {
      resize(definition, (definition.width ?? WIDTH) + forward * 16)
    } else if (
      event.altKey &&
      movable &&
      line.kind === "row" &&
      (event.key === "ArrowDown" || event.key === "ArrowUp")
    ) {
      refocus.current = true
      const past = lines[activeIndex + 1]?.kind === "total" ? 3 : 2
      drop(
        line.id,
        event.key === "ArrowDown" ? Math.min(lines.length, activeIndex + past) : Math.max(0, activeIndex - 1)
      )
    } else if (forward && open === forward < 0 && definition === columns[0]) {
      unfold(line.id)
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      const to = moveTo(activeIndex + (event.key === "ArrowDown" ? 1 : -1), column)
      if (event.shiftKey) {
        anchor.current ??= line.id
        select(lines[to], true)
      }
    } else if (forward) moveTo(activeIndex, column + forward)
    else if (event.key === "PageDown") moveTo(activeIndex + page, column)
    else if (event.key === "PageUp") moveTo(activeIndex - page, column)
    else if (event.key === "Home") moveTo(mod ? 0 : activeIndex, 0)
    else if (event.key === "End") moveTo(mod ? lines.length - 1 : activeIndex, cells.length - 1)
    else if (event.key === " ") select(line, event.shiftKey)
    else if (event.key === "Enter" || event.key === "F2") enter(line, column, target)
    else if (event.key === "a" && mod && selected) onSelectedChange?.(new Set(ids))
    else if (event.key === "c" && mod) copy(line, column, target)
    else if (event.key === "Escape" && selected?.size) onSelectedChange?.(new Set())
    else return
    event.preventDefault()
  }

  const widths = columns.map((c) => c.width ?? WIDTH)
  const template = [
    leading && "40px",
    ...widths.map((w, i) => (i === widths.length - 1 ? `minmax(${w}px, 1fr)` : `${w}px`)),
    menu && "40px",
  ]
    .filter(Boolean)
    .join(" ")
  // A pinned cell hides what passes under it. It has the ground of the page, and on that the one of its row.
  const pin = (column: number) => {
    const ground = "sticky z-10 bg-ground before:absolute before:inset-0 before:-z-10 before:bg-(--on)"
    if (cells[column] === MENU)
      return {
        className: cn(
          ground,
          "group-data-more/table:shadow-pin-edge-right before:row-last rtl:group-data-more/table:shadow-pin-edge-left"
        ),
        style: { insetInlineEnd: 0 },
      }
    const isSelect = leading && column === 0
    const at = column - (leading ? 1 : 0)
    if (!isSelect && (crowded || !columns[at]?.pinned)) return undefined
    const last = crowded || !columns[at + 1]?.pinned
    return {
      className: cn(
        ground,
        column === 0 && "before:row-first",
        last && "group-data-scrolled/table:shadow-pin-edge-left rtl:group-data-scrolled/table:shadow-pin-edge-right"
      ),
      style: {
        insetInlineStart: isSelect ? 0 : (leading ? 40 : 0) + widths.slice(0, at).reduce((a, b) => a + b, 0),
      },
    }
  }

  const some = !!selected?.size
  const all = some && ids.every((id) => selected!.has(id))
  const last = Math.min(lines.length, view.first + view.count)
  const visible = lines.slice(view.first, last).map((line, i) => ({ line, index: view.first + i }))
  if (lines[activeIndex] && (activeIndex < view.first || activeIndex >= last))
    visible.push({ line: lines[activeIndex], index: activeIndex })
  const footer = columns.some((c) => c.footer !== undefined)
  const omitted = allColumns.filter((column) => !columns.includes(column)).map((column) => column.header)

  // The handle follows the pointer by rows, not by pixels: what matters is the line it would land on.
  const drag = (event: React.PointerEvent<HTMLElement>, id: string) => {
    if (event.button !== 0) return
    event.preventDefault()
    event.stopPropagation()
    const handle = event.currentTarget
    const top = root.current!.querySelector("[data-slot=data-table-body]")!
    const at = (pointer: PointerEvent) =>
      Math.max(0, Math.min(lines.length, Math.round((pointer.clientY - top.getBoundingClientRect().top) / pitch)))
    let to = indexOf.get(id)!
    const follow = (pointer: PointerEvent) => {
      to = at(pointer)
      setMoving({ id, at: to })
    }
    const stop = (pointer: PointerEvent) => {
      handle.removeEventListener("pointermove", follow)
      handle.removeEventListener("pointerup", stop)
      handle.removeEventListener("pointercancel", stop)
      setMoving(null)
      if (pointer.type === "pointerup") drop(id, to)
    }
    handle.setPointerCapture(event.pointerId)
    handle.addEventListener("pointermove", follow)
    handle.addEventListener("pointerup", stop)
    handle.addEventListener("pointercancel", stop)
    setMoving({ id, at: to })
  }

  const stretch = (event: React.PointerEvent<HTMLElement>, column: DataTableColumn<Row>) => {
    if (event.button !== 0) return
    event.preventDefault()
    const handle = event.currentTarget
    const from = event.clientX
    const was = handle.parentElement!.offsetWidth
    const sign = isRtl(handle) ? -1 : 1
    const follow = (pointer: PointerEvent) => resize(column, was + (pointer.clientX - from) * sign)
    const stop = () => {
      handle.removeEventListener("pointermove", follow)
      handle.removeEventListener("pointerup", stop)
      handle.removeEventListener("pointercancel", stop)
    }
    handle.setPointerCapture(event.pointerId)
    handle.addEventListener("pointermove", follow)
    handle.addEventListener("pointerup", stop)
    handle.addEventListener("pointercancel", stop)
  }

  const renderLine = (line: Line<Row>, index: number) => {
    const picked = line.kind === "row" && !!selected?.has(line.id)
    const isActive = index === activeIndex
    const place = "absolute inset-x-0 grid h-(--row-height)"
    const style = { top: index * pitch }
    const cell = {
      role: "gridcell",
      "aria-colspan": cells.length,
      "data-active-cell": isActive || undefined,
      tabIndex: isActive ? 0 : -1,
      onFocus: follow(line.id, 0),
    } as const
    if (line.kind === "loading")
      return (
        <div
          key={line.id}
          aria-hidden
          data-slot="data-table-loading"
          className={cn(place, "row-ground [--row-hover:var(--row)]")}
          style={{ ...style, gridTemplateColumns: template }}
        >
          {cells.map((id, column) => (
            <span
              key={id}
              className={cn(
                inset,
                "hstack",
                id === SELECT && "justify-center",
                columns[column - (leading ? 1 : 0)]?.align === "end" && "justify-end"
              )}
            >
              {id !== MENU && (
                <Skeleton
                  className="h-3.5 rounded-sm"
                  // Uneven lengths look like text. They depend on the place, so they stay the same when it renders again.
                  style={{ width: id === SELECT ? 14 : `${40 + ((index * 3 + column * 2) % 5) * 10}%` }}
                />
              )}
            </span>
          ))}
        </div>
      )
    if (line.kind === "create")
      return (
        <div
          key={line.id}
          role="row"
          aria-rowindex={index + 2}
          data-slot="data-table-create"
          className={cn(place, "group/row row-ground [--row:transparent]")}
          style={style}
        >
          <div
            {...cell}
            onClick={() => onCreate?.()}
            className={cn(cellFocus, "hstack cursor-pointer rounded-lg whitespace-nowrap text-muted-foreground")}
          >
            {/* The plus stands under the checkboxes and the words under the names. */}
            <span className={cn("sticky start-0 hstack px-3", leading ? "gap-5.5" : "gap-2.5")}>
              <TableNewEntryBadge />
              {text.create}
            </span>
          </div>
        </div>
      )
    if (line.kind === "total")
      return (
        <div
          key={line.id}
          role="row"
          aria-rowindex={index + 2}
          data-slot="data-table-group-total"
          className={cn(place, "text-muted-foreground")}
          style={{ ...style, gridTemplateColumns: template }}
        >
          {cells.map((id, column) => {
            const pinned = pin(column)
            const here = isActive && column === active.column
            return (
              <div
                key={id}
                role="gridcell"
                tabIndex={here ? 0 : -1}
                data-active-cell={here || undefined}
                onFocus={follow(line.id, column)}
                className={cn(
                  inset,
                  cellFocus,
                  "hstack min-w-0 truncate",
                  columns[column - (leading ? 1 : 0)]?.align === "end" && sum,
                  pinned?.className
                )}
                style={pinned?.style}
              >
                {shorten(line.group.totals![id])}
              </div>
            )
          })}
        </div>
      )
    if (line.kind === "group") {
      const shut = !!collapsed?.has(line.group.id)
      return (
        <div
          key={line.id}
          role="row"
          aria-rowindex={index + 2}
          data-slot="data-table-group"
          className={place}
          style={style}
        >
          <div
            {...cell}
            aria-expanded={!shut}
            onClick={() => fold(line.group)}
            className={cn(cellFocus, "hstack min-w-0 cursor-pointer rounded-lg hover:bg-(--surface-hover)")}
          >
            <span className="sticky start-0 hstack icons-16 min-w-0 gap-2 px-3 font-medium text-foreground">
              <Icon
                icon={ArrowDown01Icon}
                className={cn(
                  "text-muted-foreground transition-transform duration-quick",
                  shut && "-rotate-90 rtl:rotate-90"
                )}
              />
              <span className="truncate">{line.group.label}</span>
              <span className="small-print font-normal">{line.group.rows.length}</span>
            </span>
            {line.group.aside && (
              <span className="sticky end-0 ms-auto px-3 text-muted-foreground">{line.group.aside}</span>
            )}
          </div>
        </div>
      )
    }
    const opened = line.parent ? tree!.expanded.has(line.id) : undefined
    const state = rowState?.(line.row)
    return (
      <div
        key={line.id}
        role="row"
        aria-rowindex={index + 2}
        aria-level={tree && line.depth + 1}
        aria-expanded={opened}
        aria-selected={selectable ? picked : undefined}
        aria-current={line.id === current || undefined}
        data-slot="data-table-row"
        data-selected={picked || undefined}
        data-moving={moving?.id === line.id || undefined}
        className={cn(place, "group/row row-ground data-moving:opacity-50")}
        style={{ ...style, gridTemplateColumns: template }}
      >
        {cells.map((id, column) => {
          const definition = columns[column - (leading ? 1 : 0)]
          const here = isActive && column === active.column
          const pinned = pin(column)
          const shared = {
            role: "gridcell",
            tabIndex: here ? 0 : -1,
            "data-active-cell": here || undefined,
            "data-column": id === SELECT || id === MENU ? undefined : id,
            style: pinned?.style,
            onFocus: follow(line.id, column),
            onMouseDown: (event: React.MouseEvent) => event.shiftKey && event.preventDefault(),
          } as const
          const look = cn("relative min-w-0", cellFocus, pinned?.className)
          if (id === SELECT)
            return (
              <div
                key={id}
                {...shared}
                data-resting=""
                onClick={(event) => {
                  setActive({ line: line.id, column })
                  select(line, event.shiftKey)
                }}
                className={cn(look, "centered", selectable && "cursor-pointer")}
              >
                {movable && (
                  <span
                    aria-hidden
                    data-slot="data-table-handle"
                    onPointerDown={(event) => drag(event, line.id)}
                    onClick={(event) => event.stopPropagation()}
                    className="absolute inset-y-0 start-0 centered icons-14 w-3.5 cursor-grab touch-none text-subtle-foreground opacity-0 group-hover/row:opacity-100 active:cursor-grabbing pointer-coarse:opacity-100"
                  >
                    <Icon icon={DragDropVerticalIcon} />
                  </span>
                )}
                <span
                  aria-hidden
                  className={cn(
                    "text-xs text-subtle-foreground tabular-nums",
                    selectable && "group-hover/row:hidden group-has-focus-visible/row:hidden",
                    picked && "hidden"
                  )}
                >
                  {line.number}
                </span>
                {selectable && (
                  <Checkbox
                    readOnly
                    checked={picked}
                    aria-label={text.selectRow(line.number)}
                    className={cn(
                      "pointer-events-none",
                      !picked && "hidden group-hover/row:flex group-has-focus-visible/row:flex"
                    )}
                  />
                )}
              </div>
            )
          if (id === MENU)
            return (
              <div key={id} {...shared} data-resting="" className={cn(look, "hstack justify-end px-1.5")}>
                <DropdownMenu>
                  <DropdownMenuTrigger render={<Button variant="muted" size="icon-xs" aria-label={text.options} />}>
                    <Icon icon={MoreHorizontalIcon} />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    {menu!(line.row)}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )
          if (here && editing && definition.edit)
            return (
              <div
                key={id}
                {...shared}
                tabIndex={-1}
                data-slot="data-table-cell"
                data-editing=""
                className={cn(look, "bg-ground before:hidden")}
              >
                <DataTableEditor row={line.row} render={definition.edit} done={leave} />
              </div>
            )
          return (
            <div
              key={id}
              {...shared}
              aria-label={definition.text?.(line.row)}
              data-slot="data-table-cell"
              data-resting=""
              onDoubleClick={(event) => {
                if (!(event.target as Element).closest("a[href], button, input"))
                  enter(line, column, event.currentTarget)
              }}
              className={cn(look, "group/cell")}
            >
              <div
                className={cn(
                  "hstack size-full min-w-0 overflow-hidden px-2.5 whitespace-nowrap group-first/cell:ps-3 group-last/cell:pe-3",
                  definition.align === "end" && "justify-end"
                )}
              >
                {tree && column === (leading ? 1 : 0) ? (
                  <span
                    data-slot="data-table-tree-cell"
                    className="hstack take-rest gap-1"
                    style={{ paddingInlineStart: line.depth * 20 }}
                  >
                    <span className="centered size-5 shrink-0">
                      {line.parent && (
                        <Button
                          variant="ghost"
                          size="icon-xs"
                          aria-label={opened ? text.collapse : text.expand}
                          className="text-subtle-foreground"
                          onClick={(event) => {
                            event.stopPropagation()
                            unfold(line.id)
                          }}
                        >
                          <Icon
                            icon={ArrowRight01Icon}
                            className={cn(
                              "size-3.5 transition-transform duration-quick rtl:-scale-x-100",
                              opened && "rotate-90 rtl:-rotate-90"
                            )}
                          />
                        </Button>
                      )}
                    </span>
                    {shorten(definition.cell(line.row))}
                  </span>
                ) : (
                  shorten(definition.cell(line.row))
                )}
                {state && column === (leading ? 1 : 0) && (
                  <Tooltip>
                    <TooltipTrigger
                      aria-label={state.label}
                      data-slot="data-table-row-state"
                      className={cn(
                        "ms-auto centered icons-14 shrink-0 rounded-full ps-1.5 outline-none",
                        state.tone === "warning"
                          ? "text-warning-foreground/80 hover:text-warning-foreground"
                          : state.tone === "busy"
                            ? "text-subtle-foreground"
                            : "text-interactive/80 hover:text-interactive"
                      )}
                    >
                      {state.tone === "busy" ? <Spinner aria-hidden /> : <Icon icon={InformationCircleIcon} />}
                    </TooltipTrigger>
                    <TooltipContent className="max-w-56 text-pretty">{state.label}</TooltipContent>
                  </Tooltip>
                )}
              </div>
              {definition.actions && (
                <div
                  data-slot="data-table-cell-actions"
                  className="absolute inset-y-0 end-0 hstack gap-1 pe-1.5 opacity-0 group-focus-within/cell:opacity-100 group-hover/row:opacity-100"
                >
                  {definition.actions(line.row)}
                </div>
              )}
            </div>
          )
        })}
      </div>
    )
  }

  const body = (
    <div
      role="rowgroup"
      data-slot="data-table-body"
      className="relative"
      style={{ height: lines.length * pitch - GAP }}
      onContextMenuCapture={(event) => {
        const row = (event.target as Element).closest("[data-slot=data-table-row]")
        const cell = (event.target as Element).closest<HTMLElement>("[data-column]")
        const line = visible.find((each) => `${each.index + 2}` === row?.ariaRowIndex)?.line
        setTarget(line?.kind === "row" ? { row: line.row, column: cell?.dataset.column } : null)
      }}
    >
      {visible.map(({ line, index }) => renderLine(line, index))}
      {moving && (
        <div
          aria-hidden
          data-slot="data-table-drop-line"
          className="pointer-events-none absolute inset-x-0 z-30 -mt-0.5 h-0.5 rounded-full bg-interactive"
          style={{ top: moving.at * pitch }}
        />
      )}
    </div>
  )

  return (
    <div data-slot="data-table" className={cn("vstack min-h-0 w-full min-w-0", className)}>
      <div
        ref={root}
        role={tree ? "treegrid" : "grid"}
        // Without rows there is no cell to take the focus, and a wide table still has to scroll.
        tabIndex={lines.every((line) => line.kind === "loading") ? 0 : undefined}
        aria-label={label}
        aria-multiselectable={selectable || undefined}
        aria-rowcount={lines.length + 1}
        aria-colcount={cells.length}
        aria-busy={loading || undefined}
        data-slot="data-table-grid"
        data-copied={copied || undefined}
        data-variant={variant}
        data-scrolled={edges.start || undefined}
        data-more={edges.end || undefined}
        onKeyDown={onKeyDown}
        onFocus={(event) => {
          // After a choice in a list the focus comes back to its pill. The cell takes it, so that the arrow keys go on.
          const from = event.relatedTarget?.closest("[role=listbox], [role=menu], [role=dialog]")
          if (from && event.target.ariaHasPopup && !from.contains(root.current))
            event.target.closest<HTMLElement>("[role=gridcell]")?.focus({ preventScroll: true })
        }}
        className={cn(
          "group/table relative isolate no-scrollbar overflow-auto overscroll-x-contain text-start text-sm text-strong-foreground [--on:transparent]",
          // The frame is an outline on a border nobody sees, because padding would scroll away with the rows.
          variant === "outline" &&
            "rounded-[calc(var(--radius-lg)+--spacing(1))] border-4 border-transparent outline-1 -outline-offset-1 outline-border forced-colors:border-[Canvas]",
          // The last pixels fade out while there is more to the side. Pinned buttons stay readable without it.
          !menu &&
            "[--fade-to:right] data-more:[mask-image:linear-gradient(to_var(--fade-to),black_calc(100%-min(12%,--spacing(10))),transparent)] rtl:[--fade-to:left]"
        )}
        style={{ "--row-height": `${height}px` } as React.CSSProperties}
      >
        <div className="w-full min-w-fit">
          <div role="rowgroup" className="sticky top-0 z-20">
            <div
              role="row"
              aria-rowindex={1}
              data-slot="data-table-header"
              className="grid h-8 bg-ground small-print"
              style={{ gridTemplateColumns: template }}
            >
              {leading && (
                <div role="columnheader" {...pin(0)} className={cn("centered", pin(0)!.className)}>
                  {selectable ? (
                    <Checkbox
                      aria-label={text.selectAll}
                      checked={all}
                      indeterminate={some && !all}
                      onCheckedChange={() => onSelectedChange?.(all ? new Set() : new Set(ids))}
                    />
                  ) : (
                    <span className="sr-only">{text.number}</span>
                  )}
                </div>
              )}
              {columns.map((column, i) => {
                const sorted = sort?.column === column.id ? sort.direction : undefined
                const pinned = pin(i + (leading ? 1 : 0))
                const name = (
                  <>
                    {column.icon}
                    <TruncatedText>{column.header}</TruncatedText>
                    {sorted && (
                      <Icon
                        icon={sorted === "asc" ? ArrowUp02Icon : ArrowDown02Icon}
                        className="size-3.5 text-foreground"
                      />
                    )}
                  </>
                )
                const inner = cn(
                  "hstack icons-14 size-full min-w-0 gap-1 px-2.5 group-first/head:ps-3 group-last/head:pe-3",
                  column.align === "end" && "justify-end"
                )
                return (
                  <div
                    key={column.id}
                    role="columnheader"
                    aria-sort={
                      !column.compare
                        ? undefined
                        : sorted === "asc"
                          ? "ascending"
                          : sorted === "desc"
                            ? "descending"
                            : "none"
                    }
                    data-slot="data-table-head"
                    className={cn("group/head relative min-w-0", pinned?.className)}
                    style={pinned?.style}
                  >
                    {column.compare && onSortChange ? (
                      <button
                        type="button"
                        onClick={() =>
                          onSortChange(
                            !sorted
                              ? { column: column.id, direction: "asc" }
                              : sorted === "asc"
                                ? { column: column.id, direction: "desc" }
                                : null
                          )
                        }
                        className={cn(
                          inner,
                          "cursor-pointer rounded-md focus-line transition-colors hover:text-foreground",
                          sorted && "text-foreground"
                        )}
                      >
                        {name}
                      </button>
                    ) : (
                      <div className={inner}>{name}</div>
                    )}
                    {onColumnResize && i < columns.length - 1 && (
                      <div
                        aria-hidden
                        data-slot="data-table-resize"
                        onPointerDown={(event) => stretch(event, column)}
                        className="absolute inset-y-0 -end-1.5 z-10 flex w-3 cursor-col-resize touch-none justify-center opacity-0 after:my-2 after:w-0.5 after:rounded-full after:bg-border hover:opacity-100 hover:after:bg-interactive active:opacity-100 active:after:bg-interactive"
                      />
                    )}
                  </div>
                )
              })}
              {menu && (
                <div role="columnheader" style={{ insetInlineEnd: 0 }} className={pin(cells.length - 1)!.className}>
                  <span className="sr-only">{text.options}</span>
                </div>
              )}
            </div>
          </div>

          {lines.length === 0 ? (
            <div role="row" aria-rowindex={2} data-slot="data-table-empty">
              <div role="gridcell" aria-colspan={cells.length}>
                {/* In the middle of what is visible, also when the columns go on to the side. */}
                <div
                  className="sticky start-0 flex max-w-full justify-center px-4 py-8 text-muted-foreground"
                  style={{ width }}
                >
                  {empty ?? text.nothing}
                </div>
              </div>
            </div>
          ) : menu ? (
            <ContextMenu>
              <ContextMenuTrigger className="select-auto" render={body} />
              {target && <ContextMenuContent className="w-56">{menu(target.row, target.column)}</ContextMenuContent>}
            </ContextMenu>
          ) : (
            body
          )}

          {footer && (
            <div role="rowgroup" className="sticky bottom-0 z-20">
              <div
                role="row"
                data-slot="data-table-footer"
                className="grid h-9 bg-ground text-muted-foreground"
                style={{ gridTemplateColumns: template }}
              >
                {leading && <div role="gridcell" {...pin(0)} />}
                {columns.map((column, i) => {
                  const pinned = pin(i + (leading ? 1 : 0))
                  return (
                    <div
                      key={column.id}
                      role="gridcell"
                      className={cn(inset, "hstack min-w-0 truncate", column.align === "end" && sum, pinned?.className)}
                      style={pinned?.style}
                    >
                      {shorten(column.footer)}
                    </div>
                  )
                })}
                {menu && <div role="gridcell" {...pin(cells.length - 1)} />}
              </div>
            </div>
          )}
        </div>
      </div>
      <span role="status" className="sr-only">
        {copied ? text.copied : loading ? text.loading : ""}
      </span>
      {omitted.length > 0 && (
        <p data-slot="data-table-omitted" className="mt-2 px-3 small-print">
          {text.omitted(omitted)}
        </p>
      )}
    </div>
  )
}

/** Text keeps 10px to the next column and 12px to the round end of the row. */
const inset = "px-2.5 first:ps-3 last:pe-3"
/** Sums stand out from the words beside them. */
const sum = "justify-end font-medium text-foreground"
/** The ring turns green for a moment when the cell was copied. */
const cellFocus = "cell-focus group-data-copied/table:focus-visible:outline-success-foreground"

const isRtl = (element: Element) => getComputedStyle(element).direction === "rtl"

/** "Page 2 of 14" with the two buttons. Pages count from 1. */
function DataTablePagination({
  className,
  page,
  pageCount,
  onPageChange,
  labels = { page: (page, count) => `Page ${page} of ${count}`, previous: "Previous", next: "Next" },
  ...props
}: Omit<React.ComponentProps<"nav">, "children"> & {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
  labels?: { page: (page: number, count: number) => string; previous: string; next: string }
}) {
  return (
    <nav
      data-slot="data-table-pagination"
      aria-label={labels.page(page, pageCount)}
      className={cn("hstack justify-end gap-2", className)}
      {...props}
    >
      <span className="text-sm text-muted-foreground tabular-nums">{labels.page(page, pageCount)}</span>
      <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        {labels.previous}
      </Button>
      <Button variant="outline" size="sm" disabled={page >= pageCount} onClick={() => onPageChange(page + 1)}>
        {labels.next}
      </Button>
    </nav>
  )
}

function DataTableEditor<Row>({
  row,
  render,
  done,
}: {
  row: Row
  render: (row: Row, done: () => void) => React.ReactNode
  done: () => void
}) {
  return render(row, done)
}

/** A text editor for one cell. Enter or leaving the field saves, Escape keeps the old value. */
function DataTableTextEditor({
  value,
  label,
  onSave,
  done,
  align,
}: {
  value: string
  label: string
  onSave: (value: string) => void
  /** Closes the editor. Comes from the `edit` function of the column. */
  done: () => void
  /** Keep the side of the column. */
  align?: "start" | "end"
}) {
  const closed = React.useRef(false)
  const close = (save: boolean, next: string) => {
    if (closed.current) return
    closed.current = true
    if (save && next !== value) onSave(next)
    done()
  }
  return (
    <input
      autoFocus
      aria-label={label}
      defaultValue={value}
      onFocus={(event) => event.target.select()}
      onBlur={(event) => close(true, event.target.value)}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          event.preventDefault()
          close(true, event.currentTarget.value)
        } else if (event.key === "Escape") {
          event.preventDefault()
          close(false, value)
        }
      }}
      className={cn(
        "size-full bg-transparent px-2.5 text-sm text-foreground outline-none",
        align === "end" && "text-end"
      )}
    />
  )
}

export { DataTable, DataTablePagination, DataTableTextEditor }
