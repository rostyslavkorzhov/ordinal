"use client"

import * as React from "react"
import { ColorPickerIcon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useHydrated } from "@/hooks/use-hydrated"
import { hues, type Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

/** Hue 0 to 360, the rest 0 to 1. */
interface Hsva {
  h: number
  s: number
  v: number
  a: number
}

const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value))
const byte = (value: number) =>
  Math.round(clamp(value) * 255)
    .toString(16)
    .padStart(2, "0")

function toRgb({ h, s, v }: Hsva): [number, number, number] {
  const channel = (n: number) => {
    const k = (n + h / 60) % 6
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1))
  }
  return [channel(5), channel(3), channel(1)]
}

function toHex(color: Hsva, alpha: boolean) {
  return `#${toRgb(color).map(byte).join("")}${alpha && color.a < 1 ? byte(color.a) : ""}`
}

/** Reads #rgb, #rrggbb, #rrggbbaa, rgb() and hsl(). */
function parseColor(text: string): Hsva | null {
  const value = text.trim().toLowerCase()
  let rgb: number[] | undefined
  let a = 1
  const hex = /^#?([\da-f]{3,8})$/.exec(value)?.[1]
  if (hex && [3, 4, 6, 8].includes(hex.length)) {
    const full = hex.length < 6 ? hex.replace(/./g, "$&$&") : hex
    rgb = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255)
    if (full.length === 8) a = parseInt(full.slice(6), 16) / 255
  }
  const call = /^(rgb|hsl)a?\(([^)]+)\)$/.exec(value)
  if (call) {
    const parts = call[2].split(/[\s,/]+/).filter(Boolean)
    const numbers = parts.map((part) => parseFloat(part))
    if (numbers.length < 3 || numbers.some(Number.isNaN)) return null
    if (numbers.length > 3) a = clamp(parts[3].endsWith("%") ? numbers[3] / 100 : numbers[3])
    if (call[1] === "rgb") rgb = numbers.slice(0, 3).map((n) => clamp(n / 255))
    else {
      const [h, s, l] = [((numbers[0] % 360) + 360) % 360, clamp(numbers[1] / 100), clamp(numbers[2] / 100)]
      const v = l + s * Math.min(l, 1 - l)
      return { h, s: v === 0 ? 0 : 2 * (1 - l / v), v, a }
    }
  }
  if (!rgb) return null
  const [r, g, b] = rgb
  const high = Math.max(r, g, b)
  const range = high - Math.min(r, g, b)
  const h =
    range === 0 ? 0 : high === r ? ((g - b) / range + 6) % 6 : high === g ? (b - r) / range + 2 : (r - g) / range + 4
  return { h: h * 60, s: high === 0 ? 0 : range / high, v: high, a }
}

const formats = {
  hex: (color: Hsva, alpha: boolean) => toHex(color, alpha),
  rgb: (color: Hsva, alpha: boolean) => {
    const parts = toRgb(color).map((channel) => Math.round(channel * 255))
    return `rgb(${parts.join(" ")}${alpha && color.a < 1 ? ` / ${Math.round(color.a * 100)}%` : ""})`
  },
  hsl: (color: Hsva, alpha: boolean) => {
    const l = color.v * (1 - color.s / 2)
    const s = l === 0 || l === 1 ? 0 : (color.v - l) / Math.min(l, 1 - l)
    return `hsl(${Math.round(color.h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%${alpha && color.a < 1 ? ` / ${Math.round(color.a * 100)}%` : ""})`
  },
} as const

const thumb =
  "pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgb(0_0_0/0.2),0_1px_3px_rgb(0_0_0/0.3)]"

/** One draggable surface for the field and both tracks. Arrow keys move by 1%, with Shift by 10%. */
function Surface({
  className,
  label,
  text,
  x,
  y,
  onMove,
  disabled,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "onChange"> & {
  label: string
  text: string
  x: number
  y?: number
  onMove: (x: number, y: number) => void
  disabled?: boolean
}) {
  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    onMove(clamp((event.clientX - box.left) / box.width), clamp((event.clientY - box.top) / box.height))
  }
  return (
    <div
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(x * 100)}
      aria-valuetext={text}
      aria-disabled={disabled || undefined}
      className={cn(
        "relative touch-none focus-glow select-none aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
        className
      )}
      onPointerDown={(event) => {
        if (disabled || event.button !== 0) return
        event.currentTarget.setPointerCapture(event.pointerId)
        move(event)
      }}
      onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && move(event)}
      onKeyDown={(event) => {
        const size = event.shiftKey ? 0.1 : 0.01
        const step = {
          ArrowLeft: [-size, 0],
          ArrowRight: [size, 0],
          ArrowUp: y === undefined ? [size, 0] : [0, -size],
          ArrowDown: y === undefined ? [-size, 0] : [0, size],
          Home: [-1, 0],
          End: [1, 0],
        }[event.key]
        if (!step || disabled) return
        event.preventDefault()
        onMove(clamp(x + step[0]), clamp((y ?? 0) + step[1]))
      }}
      {...props}
    >
      {children}
    </div>
  )
}

interface EyeDropperWindow {
  EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> }
}

/**
 * A free colour: a field for saturation and brightness, a track for the hue, an optional one for opacity,
 * and the value as text. For tags and statuses use `HuePicker`, which only offers the hues of the system.
 */
function ColorPicker({
  className,
  value,
  defaultValue = "#615fff",
  onValueChange,
  alpha = false,
  disabled = false,
  labels,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Adds the slider for transparency. */
  alpha?: boolean
  disabled?: boolean
  labels?: Partial<typeof colorPickerLabels>
}) {
  const text = { ...colorPickerLabels, ...labels }
  const [color, setColor] = React.useState<Hsva>(() => parseColor(value ?? defaultValue) ?? { h: 0, s: 0, v: 0, a: 1 })
  const [format, setFormat] = React.useState<keyof typeof formats>("hex")
  const [draft, setDraft] = React.useState<string | null>(null)

  // A new value from outside wins; our own echo does not, so the hue survives black and white.
  const current = toHex(color, alpha)
  const outside = value === undefined ? null : parseColor(value)
  const [seen, setSeen] = React.useState(value)
  if (value !== seen) {
    setSeen(value)
    if (outside && toHex(outside, alpha) !== current) setColor(outside)
  }

  const update = (next: Partial<Hsva>) => {
    const merged = { ...color, ...next }
    setColor(merged)
    onValueChange?.(formats.hex(merged, alpha))
  }
  const commit = () => {
    const parsed = draft === null ? null : parseColor(draft)
    if (parsed) update(parsed)
    setDraft(null)
  }
  const solid = `hsl(${color.h} 100% 50%)`
  const opaque = toHex({ ...color, a: 1 }, false)
  const Dropper = useHydrated() ? (window as EyeDropperWindow).EyeDropper : undefined

  return (
    <div data-slot="color-picker" className={cn("vstack w-full gap-4", className)} {...props}>
      <Surface
        label={text.field}
        text={`${text.saturation} ${Math.round(color.s * 100)}%, ${text.brightness} ${Math.round(color.v * 100)}%`}
        x={color.s}
        y={1 - color.v}
        disabled={disabled}
        onMove={(s, y) => update({ s, v: 1 - y })}
        className="h-40 cursor-crosshair rounded-lg"
        style={{
          background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), ${solid}`,
        }}
      >
        <span
          className={thumb}
          style={{ left: `${color.s * 100}%`, top: `${(1 - color.v) * 100}%`, backgroundColor: opaque }}
        />
      </Surface>
      <div className="hstack gap-3">
        {Dropper && (
          <Button
            variant="muted"
            size="icon-sm"
            aria-label={text.eyedropper}
            disabled={disabled}
            onClick={() =>
              new Dropper().open().then(
                (result) => {
                  const picked = parseColor(result.sRGBHex)
                  if (picked) update({ ...picked, a: color.a })
                },
                () => {}
              )
            }
          >
            <Icon icon={ColorPickerIcon} />
          </Button>
        )}
        <div className="vstack take-rest gap-2 px-2">
          <Surface
            label={text.hue}
            text={`${Math.round(color.h)}°`}
            x={color.h / 360}
            disabled={disabled}
            onMove={(x) => update({ h: x * 360 })}
            className="my-0.5 h-3 rounded-full"
          >
            <span
              aria-hidden
              className="absolute -inset-x-2 inset-y-0 rounded-full bg-[linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)]"
            />
            <span className={thumb} style={{ left: `${(color.h / 360) * 100}%`, top: "50%", backgroundColor: solid }} />
          </Surface>
          {alpha && (
            <Surface
              label={text.opacity}
              text={`${Math.round(color.a * 100)}%`}
              x={color.a}
              disabled={disabled}
              onMove={(a) => update({ a })}
              className="my-0.5 h-3 rounded-full"
            >
              <span
                aria-hidden
                className="absolute -inset-x-2 inset-y-0 overflow-hidden rounded-full pattern-checker [--checker-size:4px]"
              >
                <span
                  className="absolute inset-0"
                  style={{ background: `linear-gradient(to right, transparent, ${opaque})` }}
                />
              </span>
              <span className={thumb} style={{ left: `${color.a * 100}%`, top: "50%", backgroundColor: opaque }} />
            </Surface>
          )}
        </div>
      </div>
      <div className="hstack">
        <Select value={format} onValueChange={(next) => next && setFormat(next)} disabled={disabled}>
          <SelectTrigger className="w-20 rounded-e-none text-xs" aria-label={text.format}>
            <SelectValue>{(shown: string) => shown.toUpperCase()}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {Object.keys(formats).map((name) => (
              <SelectItem key={name} value={name}>
                {name.toUpperCase()}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input
          aria-label={text.value}
          disabled={disabled}
          spellCheck={false}
          dir="ltr"
          className="-ms-px flex-1 rounded-s-none font-mono text-xs rtl:ms-0 rtl:-me-px rtl:rounded-s-md rtl:rounded-e-none rtl:text-right"
          value={draft ?? formats[format](color, alpha)}
          aria-invalid={draft !== null && !parseColor(draft) ? true : undefined}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={commit}
          onKeyDown={(event) => event.key === "Enter" && commit()}
        />
      </div>
    </div>
  )
}

const colorPickerLabels = {
  field: "Saturation and brightness",
  saturation: "Saturation",
  brightness: "brightness",
  hue: "Hue",
  opacity: "Opacity",
  eyedropper: "Pick a colour from the screen",
  format: "Format",
  value: "Colour value",
}

/** The hues of the system as 24px swatches. Arrow keys move and choose, like any radio group. */
function HuePicker({
  className,
  value,
  onValueChange,
  options = hues,
  columns = 9,
  disabled = false,
  "aria-label": label = "Colour",
  ...props
}: Omit<React.ComponentProps<"div">, "onChange"> & {
  value?: Hue
  onValueChange?: (value: Hue) => void
  /** The hues to choose from. All 18 unless it is set. */
  options?: readonly Hue[]
  columns?: number
  disabled?: boolean
}) {
  const choose = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const forward = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1
    const step = { ArrowRight: forward, ArrowLeft: -forward, ArrowDown: columns, ArrowUp: -columns }[event.key]
    if (!step) return
    event.preventDefault()
    const at = value ? options.indexOf(value) : -1
    const next = options[(at + step + options.length) % options.length]
    onValueChange?.(next)
    event.currentTarget.querySelector<HTMLElement>(`[data-value=${next}]`)?.focus()
  }
  return (
    <div
      role="radiogroup"
      aria-label={label}
      data-slot="hue-picker"
      className={cn("grid w-fit gap-1", className)}
      style={{ gridTemplateColumns: `repeat(${columns}, 1.5rem)` }}
      onKeyDown={choose}
      {...props}
    >
      {options.map((hue, index) => {
        const checked = hue === value
        return (
          <button
            key={hue}
            type="button"
            role="radio"
            data-value={hue}
            aria-checked={checked}
            aria-label={hue}
            disabled={disabled}
            tabIndex={checked || (!value && index === 0) ? 0 : -1}
            onClick={() => onValueChange?.(hue)}
            className={cn(
              `hue-${hue}`,
              "centered size-6 cursor-pointer rounded-sm border-2 border-transparent focus-glow hover:bg-muted disabled:pointer-events-none disabled:opacity-50 aria-checked:border-hue-solid"
            )}
          >
            <span className="size-4 rounded-2xs bg-hue-solid" />
          </button>
        )
      })}
    </div>
  )
}

export { ColorPicker, HuePicker }
