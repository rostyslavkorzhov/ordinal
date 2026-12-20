import * as React from "react"

import { Longform } from "@/components/ui/typography"
import { cn } from "@/lib/utils"

/** Releases, newest first. The date stays in view while its text scrolls past. */
function SiteChangelog({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="site-changelog" className={cn("lg:px-6", className)} {...props} />
}

function SiteChangelogEntry({
  className,
  date,
  dateTime,
  version,
  title,
  children,
  ...props
}: Omit<React.ComponentProps<"article">, "title"> & {
  date: string
  /** The date in a form machines read: `2026-09-17`. */
  dateTime?: string
  version?: string
  title: string
}) {
  return (
    <article
      data-slot="site-changelog-entry"
      className={cn(
        "relative grid scroll-mt-28 gap-y-6 not-last-of-type:pb-24 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-x-12 lg:grid-cols-[minmax(9rem,1fr)_minmax(0,42rem)_minmax(0,1fr)]",
        className
      )}
      {...props}
    >
      <header className="relative z-20 md:sticky md:top-28 md:mt-1.5 md:self-start">
        <span
          aria-hidden
          className="absolute -start-[15px] top-[7px] size-[7px] rounded-full bg-subtle-foreground ring-4 ring-ground lg:-start-[27px]"
        />
        <time dateTime={dateTime} className="block text-sm font-medium text-foreground">
          {date}
        </time>
        {version && <p className="mt-1 font-mono text-xs text-muted-foreground">{version}</p>}
      </header>
      <div className="min-w-0">
        <h2 className="text-2xl font-semibold text-balance text-foreground">{title}</h2>
        <Longform className="mt-5 max-w-2xl">{children}</Longform>
      </div>
    </article>
  )
}

export { SiteChangelog, SiteChangelogEntry }
