"use client"

import * as React from "react"
import { ArrowDown01Icon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

export interface TreeNode {
  id: string
  label: string
  icon?: React.ReactNode
  children?: TreeNode[]
}

type Flat = { node: TreeNode; depth: number; parent: string | null }

/** Nested things in 28px rows: layers, folders, accounts. Arrow keys open, close and move. */
function Tree({
  className,
  nodes,
  label,
  selected,
  onSelectedChange,
  expanded: controlled,
  defaultExpanded = [],
  onExpandedChange,
  ref,
  ...props
}: Omit<React.ComponentProps<"ul">, "children"> & {
  /** The rows, each with an `id`, a `label` and perhaps `children`. */
  nodes: TreeNode[]
  /** The name of the tree for screen readers. */
  label: string
  selected?: string | null
  onSelectedChange?: (id: string) => void
  /** The rows that are open, by `id`. Leave out to let the tree remember it. */
  expanded?: readonly string[]
  defaultExpanded?: readonly string[]
  onExpandedChange?: (expanded: string[]) => void
}) {
  const root = React.useRef<HTMLUListElement>(null)
  React.useImperativeHandle(ref, () => root.current!, [])
  const [own, setOwn] = React.useState(defaultExpanded)
  const [focused, setFocused] = React.useState<string | null>(null)
  const open = new Set(controlled ?? own)

  const rows: Flat[] = []
  const walk = (list: TreeNode[], depth: number, parent: string | null) => {
    for (const node of list) {
      rows.push({ node, depth, parent })
      if (node.children && open.has(node.id)) walk(node.children, depth + 1, node.id)
    }
  }
  walk(nodes, 0, null)

  const tabStop = rows.find((r) => r.node.id === (focused ?? selected))?.node.id ?? rows[0]?.node.id
  const toggle = (id: string, show = !open.has(id)) => {
    const next = [...open].filter((other) => other !== id).concat(show ? id : [])
    setOwn(next)
    onExpandedChange?.(next)
  }
  const focus = (id?: string | null) => {
    if (!id) return
    setFocused(id)
    root.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]`)?.focus()
  }

  const onKeyDown = (event: React.KeyboardEvent, { node, parent }: Flat, index: number) => {
    const isOpen = open.has(node.id)
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl"
    const [inward, outward] = rtl ? ["ArrowLeft", "ArrowRight"] : ["ArrowRight", "ArrowLeft"]
    if (event.key === "ArrowDown") focus(rows[index + 1]?.node.id)
    else if (event.key === "ArrowUp") focus(rows[index - 1]?.node.id)
    else if (event.key === "Home") focus(rows[0].node.id)
    else if (event.key === "End") focus(rows.at(-1)!.node.id)
    else if (event.key === inward && node.children) {
      if (isOpen) focus(node.children[0]?.id)
      else toggle(node.id, true)
    } else if (event.key === outward) {
      if (node.children && isOpen) toggle(node.id, false)
      else focus(parent)
    } else if (event.key === "Enter" || event.key === " ") onSelectedChange?.(node.id)
    else if (event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
      const after = [...rows.slice(index + 1), ...rows.slice(0, index)]
      focus(after.find((r) => r.node.label.toLowerCase().startsWith(event.key.toLowerCase()))?.node.id)
    } else return
    event.preventDefault()
  }

  return (
    <ul
      ref={root}
      role="tree"
      aria-label={label}
      data-slot="tree"
      className={cn("vstack gap-px", className)}
      {...props}
    >
      {rows.map((row, index) => {
        const { node, depth } = row
        const isOpen = open.has(node.id)
        return (
          <li
            key={node.id}
            role="treeitem"
            aria-level={depth + 1}
            aria-expanded={node.children ? isOpen : undefined}
            aria-selected={node.id === selected}
            tabIndex={node.id === tabStop ? 0 : -1}
            data-id={node.id}
            data-slot="tree-item"
            onFocus={() => setFocused(node.id)}
            onKeyDown={(event) => onKeyDown(event, row, index)}
            onClick={() => onSelectedChange?.(node.id)}
            className="hstack icons-16 h-7 min-w-0 cursor-pointer gap-1.5 rounded-md px-1.5 text-sm font-book text-foreground focus-glow hover:bg-(--surface-hover) aria-selected:bg-(--surface-active) aria-selected:font-medium"
            style={{ paddingInlineStart: 6 + depth * 18 }}
          >
            <span
              className="centered size-4 shrink-0 text-muted-foreground"
              onClick={(event) => {
                if (!node.children) return
                event.stopPropagation()
                toggle(node.id)
              }}
            >
              {node.children && (
                <Icon
                  icon={ArrowDown01Icon}
                  className={cn("size-3.5 transition-transform duration-quick", !isOpen && "-rotate-90")}
                />
              )}
            </span>
            {node.icon && <span className="centered size-4 shrink-0 text-muted-foreground">{node.icon}</span>}
            <span className="min-w-0 truncate">{node.label}</span>
          </li>
        )
      })}
    </ul>
  )
}

export { Tree }
