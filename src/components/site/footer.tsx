import * as React from "react"

import { cn } from "@/lib/utils"

/** Logo on the left, columns of links on the right, small print below. */
function SiteFooter({
  className,
  logo,
  children,
  legal,
  aside,
  navLabel = "Footer",
  ...props
}: React.ComponentProps<"footer"> & {
  logo: React.ReactNode
  /** Copyright and status, bottom left. */
  legal?: React.ReactNode
  /** Social links and the language, bottom right. */
  aside?: React.ReactNode
  /** The name of the list of links for screen readers. */
  navLabel?: string
}) {
  return (
    <footer data-slot="site-footer" className={cn("bg-background px-(--site-gutter)", className)} {...props}>
      <div className="mx-auto w-full max-w-site">
        <div className="grid gap-12 py-14 min-[1360px]:grid-cols-[1fr_5fr] lg:px-6 lg:py-20">
          <div className="self-start">{logo}</div>
          <nav
            aria-label={navLabel}
            className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,11rem),1fr))] gap-x-6 gap-y-10"
          >
            {children}
          </nav>
        </div>
      </div>
      {(legal || aside) && (
        <div className="mx-auto vstack w-full max-w-site gap-6 pt-6 pb-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between lg:px-6">
          <div className="vstack items-start gap-4 text-xs text-foreground/80 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6 sm:whitespace-nowrap">
            {legal}
          </div>
          <div className="hstack flex-wrap gap-6">{aside}</div>
        </div>
      )}
    </footer>
  )
}

/** Stack two groups in one column by nesting them in a SiteFooterColumn. */
function SiteFooterColumn({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("vstack min-w-0 gap-10", className)} {...props} />
}

function SiteFooterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-3 text-sm font-medium text-foreground">{title}</h2>
      <ul className="vstack gap-0.5">{children}</ul>
    </div>
  )
}

function SiteFooterLink({ className, ...props }: React.ComponentProps<"a">) {
  return (
    <li>
      <a
        className={cn(
          "inline-hstack min-h-7 rounded-sm text-sm text-muted-foreground focus-glow transition-colors hover:text-foreground",
          className
        )}
        {...props}
      />
    </li>
  )
}

export { SiteFooter, SiteFooterColumn, SiteFooterGroup, SiteFooterLink }
