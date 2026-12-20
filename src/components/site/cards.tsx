import * as React from "react"

import { Display } from "@/components/ui/typography"
import { focusRing } from "@/lib/styles"
import { cn } from "@/lib/utils"

/** The frosted label on a photo. */
function SiteMediaLabel({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="site-media-label"
      className={cn(
        "inline-hstack h-7 rounded-md border surface-media px-2.5 text-sm leading-5 [--surface-media-blur:6px] [--surface-media-fg:rgb(255_255_255/0.8)] [--surface-media-fill:rgb(255_255_255/0.07)]",
        className
      )}
      {...props}
    />
  )
}

/** A dark stage for a picture with words on it, in both themes. */
const scene = "dark relative isolate overflow-hidden rounded-3xl bg-background ring-1 ring-white/10"

function SiteMediaCards({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="site-media-cards"
      className={cn("site-plate grid gap-2 rounded-4xl bg-desk p-2 lg:grid-cols-3", className)}
      {...props}
    />
  )
}

/** A 600px photo that is a link: label, one sentence and a button at the bottom. Always dark. */
function SiteMediaCard({
  className,
  media,
  label,
  title,
  action,
  ...props
}: Omit<React.ComponentProps<"a">, "title" | "children" | "media"> & {
  media?: React.ReactNode
  label?: React.ReactNode
  title: React.ReactNode
  /** The words on the button. The whole card is the link. */
  action?: string
}) {
  return (
    <a
      data-slot="site-media-card"
      className={cn("group/media-card block min-w-0 rounded-3xl focus-glow", className)}
      {...props}
    >
      <span className={cn(scene, "vstack h-150 items-center justify-end px-6 pb-6 text-center")}>
        <span className="picture-behind">{media}</span>
        <span className="absolute inset-0 -z-10 bg-black/15" />
        <span className="vstack items-center gap-2">
          {label && <SiteMediaLabel>{label}</SiteMediaLabel>}
          <span className="text-2xl font-medium text-balance text-white">{title}</span>
        </span>
        {action && (
          <span className="mt-3 inline-hstack h-11 rounded-xl bg-primary px-5 text-base font-medium text-primary-foreground transition-colors group-hover/media-card:bg-primary-hover sm:h-10 sm:px-4 sm:text-sm">
            {action}
          </span>
        )}
      </span>
    </a>
  )
}

/** The closing picture with a headline on the left. Always dark. */
function SiteCallToAction({
  className,
  title,
  description,
  media,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  media?: React.ReactNode
}) {
  return (
    <div data-slot="site-cta" className={cn("site-plate rounded-4xl bg-foreground/2 p-2", className)} {...props}>
      <div className={scene}>
        <div className="picture-behind">{media}</div>
        <div className="absolute inset-0 -z-10 bg-black/20 lg:bg-transparent lg:bg-linear-to-r lg:from-black/25 lg:to-transparent lg:to-67% lg:rtl:bg-linear-to-l" />
        <div className="vstack gap-10 p-8 sm:p-12 lg:min-h-125 lg:flex-row lg:items-center lg:p-14">
          <div className="w-full lg:w-1/2">
            <Display size="40" className="max-w-md text-white">
              {title}
            </Display>
            {description && (
              <p className="mt-5 max-w-sm text-base leading-6 text-pretty text-white/80">{description}</p>
            )}
            {children && <div className="mt-8 hstack flex-wrap gap-3">{children}</div>}
          </div>
        </div>
      </div>
    </div>
  )
}

/** A small card for a list of apps or integrations. */
function SiteTile({
  className,
  icon,
  title,
  description,
  aside,
  ...props
}: Omit<React.ComponentProps<"a">, "title" | "children"> & {
  icon?: React.ReactNode
  title: string
  description?: string
  aside?: React.ReactNode
}) {
  const Tag = props.href ? "a" : "div"
  return (
    <Tag
      data-slot="site-tile"
      className={cn(
        "hstack gap-3 rounded-2xl border border-border bg-card p-3",
        props.href && ["transition-colors hover:bg-card-hover", focusRing],
        className
      )}
      {...(props as object)}
    >
      {icon && (
        <span className="centered icons-20 size-9 shrink-0 overflow-hidden rounded-lg bg-muted text-muted-foreground">
          {icon}
        </span>
      )}
      <span className="vstack min-w-0 gap-0.5">
        <span className="truncate text-sm leading-5 font-medium text-foreground">{title}</span>
        {description && <span className="truncate text-2xs leading-4 text-muted-foreground">{description}</span>}
      </span>
      {aside && <span className="ms-auto shrink-0">{aside}</span>}
    </Tag>
  )
}

export { SiteCallToAction, SiteMediaCard, SiteMediaCards, SiteMediaLabel, SiteTile }
