import * as React from "react"
import { encode } from "uqr"

import { cn } from "@/lib/utils"

/** A link people can scan. It stays black on white in both themes, because cameras expect that. */
function QrCode({
  className,
  value,
  size = 84,
  label,
  correction = "M",
  caption,
  style,
  ...props
}: Omit<React.ComponentProps<"figure">, "children"> & {
  value: string
  /** Its width in pixels. */
  size?: number
  /** What the code opens, for screen readers. */
  label: string
  /** How much may be covered or dirty: L 7%, M 15%, Q 25%, H 30%. */
  correction?: "L" | "M" | "Q" | "H"
  caption?: React.ReactNode
}) {
  const { data, size: cells } = encode(value, { ecc: correction, border: 2 })
  const path = data.flatMap((row, y) => row.map((dark, x) => (dark ? `M${x} ${y}h1v1h-1z` : ""))).join("")
  return (
    <figure
      data-slot="qr-code"
      className={cn("relative inline-hstack shrink-0 flex-col gap-2", className)}
      style={{ "--qr-code-size": `${size}px`, ...style } as React.CSSProperties}
      {...props}
    >
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${cells} ${cells}`}
        shapeRendering="crispEdges"
        className="size-(--qr-code-size) rounded-2xs bg-white"
      >
        <path d={path} fill="#000" />
      </svg>
      {caption && <figcaption className="small-print">{caption}</figcaption>}
    </figure>
  )
}

export { QrCode }
