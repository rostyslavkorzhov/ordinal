import * as React from "react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

/** The team, up to four in a row. */
function SiteTeam({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="site-team"
      className={cn("grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:px-6", className)}
      {...props}
    />
  )
}

/** `picture` fills a 4:5 frame. Without one, pass initials or an icon. */
function SitePerson({
  className,
  name,
  role,
  picture,
  ...props
}: Omit<React.ComponentProps<"li">, "children" | "role"> & {
  name: React.ReactNode
  role: React.ReactNode
  picture: React.ReactNode
}) {
  return (
    <li data-slot="site-person" className={cn("vstack min-w-0 gap-3", className)} {...props}>
      <div className="centered aspect-4/5 icons-24 overflow-hidden rounded-3xl bg-muted text-2xl font-medium text-muted-foreground [&>img]:size-full [&>img]:object-cover">
        {picture}
      </div>
      <div className="min-w-0">
        <div className="truncate text-base leading-6 font-medium">{name}</div>
        <div className="truncate text-sm text-muted-foreground">{role}</div>
      </div>
    </li>
  )
}

/** Open positions, one row each. The words start where the title of the section starts, the ground of a row reaches further. */
function SiteRoles({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="site-roles" className={cn("-mx-2 rows lg:mx-2", className)} {...props} />
}

function SiteRole({
  className,
  title,
  team,
  place,
  ...props
}: Omit<React.ComponentProps<"a">, "title"> & {
  title: React.ReactNode
  team?: React.ReactNode
  place?: React.ReactNode
}) {
  return (
    <li data-slot="site-role" className="row-ground [--row-radius:var(--radius-2xl)]">
      <a
        className={cn(
          "group/role relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-0.5 rounded-2xl px-2 py-4 focus-glow focus-visible:z-10 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto] lg:px-4",
          className
        )}
        {...props}
      >
        <span className="truncate text-base leading-6 font-medium">{title}</span>
        <span className="col-start-1 truncate text-sm text-muted-foreground sm:col-start-auto">{team}</span>
        <span className="col-start-1 truncate text-sm text-muted-foreground sm:col-start-auto">{place}</span>
        <Icon
          flip
          icon={ArrowRight02Icon}
          className="col-start-2 row-span-3 row-start-1 size-4 text-muted-foreground transition-transform duration-quick ease-smooth-out group-hover/role:translate-x-(--distance-tiny) sm:col-start-auto sm:row-auto rtl:group-hover/role:-translate-x-(--distance-tiny)"
        />
      </a>
    </li>
  )
}

export { SitePerson, SiteRole, SiteRoles, SiteTeam }
