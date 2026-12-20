import * as React from "react"

import { cn } from "@/lib/utils"

/** A job on its way from one person to the next, joined by a curve. For two to four stops. */
function Relay({ className, children, ...props }: React.ComponentProps<"ol">) {
  const stops = React.Children.toArray(children).filter(React.isValidElement) as React.ReactElement<RelayStopProps>[]
  return (
    <ol data-slot="relay" className={cn("vstack min-w-0", className)} {...props}>
      {stops.map((stop, index) =>
        React.cloneElement(stop, { even: index % 2 === 1, last: index === stops.length - 1 })
      )}
    </ol>
  )
}

interface RelayStopProps extends Omit<React.ComponentProps<"li">, "children"> {
  /** A 32px avatar, with a badge for the state. */
  avatar: React.ReactNode
  name: React.ReactNode
  detail?: React.ReactNode
  /** At the end of the name, such as a travel time. */
  aside?: React.ReactNode
  /** Set by `Relay`. */
  even?: boolean
  /** Set by `Relay`. */
  last?: boolean
}

function RelayStop({ className, avatar, name, detail, aside, even = false, last = false, ...props }: RelayStopProps) {
  return (
    <li data-slot="relay-stop" className={cn("relative min-h-32 last:min-h-0", className)} {...props}>
      {!last && (
        <div aria-hidden className="pointer-events-none absolute inset-y-0 start-3.5 end-6 rtl:-scale-x-100">
          <svg viewBox="0 0 288 128" preserveAspectRatio="none" className="absolute top-4 size-full overflow-visible">
            <path
              d={even ? "M46 12C46 72 288 34 288 78S14 98 14 128" : "M14 12C14 72 288 34 288 78S46 98 46 128"}
              fill="none"
              stroke="var(--strong-border)"
              strokeWidth="1.5"
              strokeDasharray="1 5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      )}
      <div className={cn("relative hstack gap-3 py-3", even ? "ms-11 me-3" : "ms-3 me-11")}>
        <span className="rounded-full bg-ground ring-4 ring-ground">{avatar}</span>
        <div className="take-rest bg-ground">
          <div className="ends gap-1.5">
            <span className="min-w-0 truncate text-sm font-medium">{name}</span>
            {aside && <span className="shrink-0">{aside}</span>}
          </div>
          {detail && <span className="block truncate small-print">{detail}</span>}
        </div>
      </div>
    </li>
  )
}

export { Relay, RelayStop }
