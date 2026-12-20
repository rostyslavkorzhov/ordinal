import { HugeiconsIcon, type HugeiconsIconProps, type IconSvgElement } from "@hugeicons/react"

import { cn } from "@/lib/utils"

/**
 * Draws one Hugeicons icon. It is 16px unless the control around it, or a `size-*` class, says otherwise.
 * The stroke thickens as the icon shrinks, so every icon on screen carries the same weight.
 * `flip` mirrors it on pages that read from right to left: for arrows and everything else that points along the line.
 * The sizing rules hang on `data-glyph`, so a component can give the icon its own `data-slot`.
 */
function Icon({
  icon,
  flip = false,
  className,
  ...props
}: Omit<HugeiconsIconProps, "size" | "strokeWidth" | "absoluteStrokeWidth"> & { flip?: boolean }) {
  return (
    <HugeiconsIcon
      data-slot="icon"
      data-glyph=""
      aria-hidden={props["aria-label"] ? undefined : true}
      icon={icon}
      className={cn(flip && "rtl:-scale-x-100", className)}
      {...props}
    />
  )
}

export { Icon, type IconSvgElement }
