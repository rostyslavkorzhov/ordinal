"use client"

import * as React from "react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface ContentsEntry {
  /** The id of the heading on the page. */
  id: string
  title: string
  /** 1 is a section, 2 a part of it. */
  level?: 1 | 2 | 3
}

/**
 * The heading that is being read: the last one above a line. The line lies in the upper fifth of the box. Over the last
 * half of a screen it moves down to the end, so that the last headings have their turn, too.
 */
function useReading(entries: ContentsEntry[], follows: boolean, root?: React.RefObject<HTMLElement | null>) {
  const [active, setActive] = React.useState(entries[0]?.id)
  // Whoever picks a heading sees it marked until they scroll, even if the page is too short to bring it to the top.
  const picked = React.useRef(false)
  const key = entries.map((entry) => entry.id).join()
  React.useEffect(() => {
    if (!follows) return
    const ids = key.split(",")
    const box = root?.current ?? document.documentElement
    const stop = new AbortController()
    let frame = 0
    const look = () => {
      frame = 0
      if (picked.current) return
      const height = box.clientHeight
      const way = box.scrollHeight - height
      const atEnd = way > 0 ? Math.max(0, 1 - (way - box.scrollTop) / Math.min(height / 2, way)) : 0
      const line = (root?.current ? box.getBoundingClientRect().top : 0) + height * (0.2 + 0.8 * atEnd)
      const above = ids.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line)
      setActive(above.at(-1) ?? ids[0])
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(look)
    }
    const release = () => {
      picked.current = false
    }
    onScroll()
    const passive = { passive: true, signal: stop.signal }
    ;(root?.current ?? document).addEventListener("scroll", onScroll, passive)
    for (const type of ["wheel", "touchmove", "keydown", "pointerdown"]) window.addEventListener(type, release, passive)
    return () => {
      stop.abort()
      cancelAnimationFrame(frame)
    }
  }, [key, root, follows])
  const choose = (id: string) => {
    picked.current = true
    setActive(id)
  }
  return [active, choose] as const
}

/**
 * Links to the headings of a long page. Beside the text it follows the reader: the heading being read is dark and has a
 * grey ground, like the open page in a sidebar. `variant="plain"` is the list at the start of a document. It does not follow.
 */
function TableOfContents({
  className,
  entries,
  variant = "rail",
  label = "On this page",
  showLabel = variant === "rail",
  empty,
  root,
  onNavigate,
  ...props
}: Omit<React.ComponentProps<"nav">, "children"> & {
  entries: ContentsEntry[]
  variant?: "rail" | "plain"
  /** The heading, and the name for screen readers. */
  label?: string
  /** Shows the heading. On beside a text, off at the start of one. */
  showLabel?: boolean
  /** What to say while the text has no headings yet. */
  empty?: React.ReactNode
  /** The scrolling element, if it is not the window. */
  root?: React.RefObject<HTMLElement | null>
  /** Called instead of following the link, for pages that scroll by themselves. */
  onNavigate?: (id: string) => void
}) {
  const follows = variant === "rail"
  const [active, choose] = useReading(entries, follows, root)
  if (entries.length === 0) return empty ? <p className="text-sm text-muted-foreground">{empty}</p> : null
  return (
    <nav
      data-slot="table-of-contents"
      aria-label={label}
      data-variant={variant}
      className={cn("not-longform vstack text-sm", follows ? "gap-1" : "py-2", className)}
      {...props}
    >
      {showLabel && (
        <span aria-hidden className={cn("pb-1 small-print font-medium", follows && "px-2")}>
          {label}
        </span>
      )}
      <ul className={cn("vstack", follows && "gap-px")}>
        {entries.map((entry) => (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              aria-current={follows && entry.id === active ? "location" : undefined}
              onClick={(event) => {
                choose(entry.id)
                if (onNavigate) {
                  event.preventDefault()
                  onNavigate(entry.id)
                }
              }}
              className={cn(
                "text-muted-foreground",
                follows
                  ? [
                      "flex rounded-md py-1 pe-2 text-xs/5 focus-glow transition-colors duration-quick hover:bg-row-hover hover:text-foreground aria-[current=location]:bg-row-current aria-[current=location]:text-foreground",
                      { 1: "ps-2", 2: "ps-5", 3: "ps-8" }[entry.level ?? 1],
                    ]
                  : [
                      buttonVariants({ variant: "link", size: "sm" }),
                      "-ms-px max-w-full shrink justify-start pe-0 text-muted-foreground",
                      { 1: "ps-0", 2: "ps-4", 3: "ps-8" }[entry.level ?? 1],
                    ]
              )}
            >
              <span className="truncate">{entry.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export { TableOfContents }
