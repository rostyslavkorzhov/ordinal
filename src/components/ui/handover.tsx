import * as React from "react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

/** Something passes from one person or place to the next. Two or three `HandoverParty` in order. */
function Handover({ className, children, ...props }: React.ComponentProps<"ol">) {
  const parties = React.Children.toArray(children)
  return (
    <ol data-slot="handover" className={cn("flex min-w-0 items-start gap-2", className)} {...props}>
      {parties.map((party, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <li aria-hidden className="flex icons-16 shrink-0 pt-2 text-muted-foreground">
              <Icon flip icon={ArrowRight02Icon} />
            </li>
          )}
          {party}
        </React.Fragment>
      ))}
    </ol>
  )
}

/** `avatar` is a 32px avatar or an icon in one. */
function HandoverParty({
  className,
  avatar,
  role,
  name,
  ...props
}: Omit<React.ComponentProps<"li">, "children" | "role"> & {
  avatar: React.ReactNode
  /** "From", "To", "Checked by". */
  role: React.ReactNode
  name: React.ReactNode
}) {
  return (
    <li
      data-slot="handover-party"
      className={cn("vstack take-rest items-center gap-2 text-center", className)}
      {...props}
    >
      {avatar}
      <span className="vstack max-w-full min-w-0">
        <span className="truncate small-print">{role}</span>
        <span className="truncate text-sm font-medium">{name}</span>
      </span>
    </li>
  )
}

export { Handover, HandoverParty }
