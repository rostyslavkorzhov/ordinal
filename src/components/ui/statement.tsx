import * as React from "react"

import { cn } from "@/lib/utils"

/** Amounts with a name, like a bill: rows, then what they add up to. */
function Statement({ className, ...props }: React.ComponentProps<"dl">) {
  return <dl data-slot="statement" className={cn("vstack min-w-0 gap-3 text-sm", className)} {...props} />
}

const tones = {
  default: "text-foreground",
  muted: "text-muted-foreground",
  warning: "text-warning-foreground",
  destructive: "text-destructive",
  success: "text-success-foreground",
} as const

/** `icon` goes in front, `detail` under the name, `valueDetail` under the amount. */
function StatementRow({
  className,
  icon,
  label,
  detail,
  value,
  valueDetail,
  tone = "muted",
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  icon?: React.ReactNode
  label: React.ReactNode
  detail?: React.ReactNode
  value: React.ReactNode
  valueDetail?: React.ReactNode
  /** Colours the amount. */
  tone?: keyof typeof tones
}) {
  return (
    <div data-slot="statement-row" className={cn("flex min-w-0 items-start gap-2", className)} {...props}>
      <dt className="flex take-rest gap-2">
        {icon && <span className="hstack icons-16 h-5 shrink-0 text-muted-foreground">{icon}</span>}
        <span className="take-rest">
          <span className="block truncate font-medium">{label}</span>
          {detail && <span className="block truncate text-muted-foreground">{detail}</span>}
        </span>
      </dt>
      <dd className={cn("shrink-0 text-end tabular-nums", tones[tone])}>
        <span className="block">
          <bdi>{value}</bdi>
        </span>
        {valueDetail && (
          <span className="block text-muted-foreground">
            <bdi>{valueDetail}</bdi>
          </span>
        )}
      </dd>
    </div>
  )
}

function StatementTotal({
  className,
  label,
  value,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { label: React.ReactNode; value: React.ReactNode }) {
  return (
    <div
      data-slot="statement-total"
      className={cn("ends items-baseline gap-2 border-t border-border pt-3 font-medium", className)}
      {...props}
    >
      <dt className="min-w-0 truncate">{label}</dt>
      <dd className="shrink-0 tabular-nums">
        <bdi>{value}</bdi>
      </dd>
    </div>
  )
}

export { Statement, StatementRow, StatementTotal }
