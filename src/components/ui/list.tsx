import * as React from "react"

import { cn } from "@/lib/utils"

/** Rows with a 36px mark, two lines of text and something at the end. */
function List({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="list" className={cn("vstack gap-4", className)} {...props} />
}

function ListItem({
  className,
  mark,
  title,
  description,
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "title"> & {
  mark?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <li data-slot="list-item" className={cn("hstack", className)} {...props}>
      {mark && (
        <span
          data-slot="list-item-mark"
          className="me-3 centered icons-20 size-9 shrink-0 rounded-lg bg-muted text-muted-foreground"
        >
          {mark}
        </span>
      )}
      <div className="take-rest">
        <div className="truncate text-sm font-medium">{title}</div>
        {description && <div className="truncate small-print">{description}</div>}
      </div>
      {children && <div className="ms-3 hstack shrink-0 gap-1 text-sm">{children}</div>}
    </li>
  )
}

export { List, ListItem }
