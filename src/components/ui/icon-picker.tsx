"use client"

import * as React from "react"

import { HuePicker } from "@/components/ui/color-picker"
import { Icon, type IconSvgElement } from "@/components/ui/icon"
import { MenuSearchRow, MenuStatus, menuSearchInput } from "@/components/ui/menu-parts"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

export interface PickerIcon {
  name: string
  icon: IconSvgElement
  /** Other words people may search for. */
  keywords?: string
}

/** A searchable grid of icons, with a row of hues when `onColorChange` is set. Put it in a flush popover. */
function IconPicker({
  className,
  icons,
  value,
  onValueChange,
  color,
  onColorChange,
  colors,
  columns = 8,
  placeholder = "Search icons",
  label = "Icons",
  ...props
}: Omit<React.ComponentProps<"div">, "color" | "onChange"> & {
  icons: PickerIcon[]
  value?: string
  onValueChange: (name: string) => void
  color?: Hue
  onColorChange?: (color: Hue) => void
  /** The hues people can choose. All 18 unless it is set. */
  colors?: readonly Hue[]
  columns?: number
  placeholder?: string
  /** The name of the button. */
  label?: string
}) {
  const [query, setQuery] = React.useState("")
  const grid = React.useRef<HTMLDivElement>(null)
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const shown = icons.filter((item) =>
    words.every((word) => `${item.name} ${item.keywords ?? ""}`.toLowerCase().includes(word))
  )
  const first = shown.some((item) => item.name === value) ? value : shown[0]?.name

  const move = (event: React.KeyboardEvent) => {
    const cells = [...(grid.current?.querySelectorAll<HTMLElement>("[role=option]") ?? [])]
    const at = cells.indexOf(document.activeElement as HTMLElement)
    const forward = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1
    const next = {
      ArrowRight: at + forward,
      ArrowLeft: at - forward,
      ArrowDown: at + columns,
      ArrowUp: at - columns,
      Home: 0,
      End: cells.length - 1,
    }[event.key]
    if (next === undefined || !cells[next]) return
    event.preventDefault()
    cells[next].focus()
  }
  return (
    <div data-slot="icon-picker" className={cn("vstack min-h-0 w-full flex-1", className)} {...props}>
      <MenuSearchRow>
        <input
          type="search"
          aria-label={placeholder}
          placeholder={placeholder}
          className={cn(menuSearchInput, "[&::-webkit-search-cancel-button]:hidden")}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault()
              grid.current?.querySelector<HTMLElement>("[tabindex='0']")?.focus()
            }
            if (event.key === "Enter" && shown[0]) onValueChange(shown[0].name)
          }}
        />
      </MenuSearchRow>
      {onColorChange && (
        <div className="border-b border-popover-border p-2">
          <HuePicker
            value={color}
            onValueChange={onColorChange}
            options={colors}
            columns={columns}
            className="justify-between"
          />
        </div>
      )}
      <div className="max-h-64 min-h-0 flex-1 [scrollbar-width:thin] [scrollbar-color:var(--popover-border)_transparent] overflow-y-auto p-2">
        {shown.length === 0 ? (
          <MenuStatus query={query} />
        ) : (
          <div
            ref={grid}
            role="listbox"
            aria-label={label}
            aria-orientation="horizontal"
            className={cn(color && `hue-${color}`, "grid gap-0.5")}
            style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
            onKeyDown={move}
          >
            {shown.map((item) => (
              <button
                key={item.name}
                type="button"
                role="option"
                aria-label={item.name}
                aria-selected={item.name === value}
                title={item.name}
                tabIndex={item.name === first ? 0 : -1}
                onClick={() => onValueChange(item.name)}
                className={cn(
                  "centered aspect-square icons-16 cursor-pointer rounded-md text-muted-foreground focus-glow hover:bg-accent aria-selected:bg-accent aria-selected:text-foreground",
                  color && "text-hue-icon aria-selected:bg-hue-soft aria-selected:text-hue-soft-foreground"
                )}
              >
                <Icon icon={item.icon} />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export { IconPicker }
