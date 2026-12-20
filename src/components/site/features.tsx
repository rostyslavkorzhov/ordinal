import * as React from "react"

import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

/** Two columns of soft grey fields. Each one is a title, a line of text and a fading picture. */
function SiteFeatures({ className, ...props }: Div) {
  return (
    <div data-slot="site-features" className={cn("-mx-3 grid gap-2 lg:mx-0 lg:grid-cols-2", className)} {...props} />
  )
}

function SiteFeature({
  className,
  title,
  description,
  children,
  ...props
}: Omit<Div, "title"> & { title: React.ReactNode; description?: React.ReactNode }) {
  return (
    <div
      data-slot="site-feature"
      className={cn(
        "relative vstack min-w-0 items-start overflow-hidden rounded-4xl bg-desk px-3 pt-3 sm:px-6 sm:pt-6 lg:min-h-100",
        className
      )}
      {...props}
    >
      <h3 className="text-md leading-6 font-medium text-foreground">{title}</h3>
      {description && <p className="mt-2 text-md leading-6 text-muted-foreground">{description}</p>}
      {children && (
        <div
          data-slot="site-feature-media"
          className="pointer-events-none mt-8 flex h-60 w-[calc(100%+0.75rem)] shrink-0 justify-end overflow-hidden fade-bottom-end [--fade-bottom-stop:40%] [--fade-end-stop:45%] *:min-w-0 *:shrink-0 sm:w-[calc(100%+1.5rem)]"
        >
          {children}
        </div>
      )}
    </div>
  )
}

/** White cards on one grey plate. Twelve columns on a wide screen. */
function SiteBento({ className, ...props }: Div) {
  return (
    <div
      data-slot="site-bento"
      className={cn("site-plate grid gap-2 rounded-4xl bg-desk p-2 sm:grid-cols-2 lg:grid-cols-12", className)}
      {...props}
    />
  )
}

/** `size="lg"` takes half of the frame, `size="sm"` a third. */
function SiteBentoCard({
  className,
  size = "sm",
  title,
  description,
  children,
  ...props
}: Omit<React.ComponentProps<"article">, "title"> & {
  size?: "lg" | "sm"
  title: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <article
      data-slot="site-bento-card"
      className={cn(
        "vstack overflow-hidden rounded-3xl border bg-background",
        size === "lg" ? "min-h-96 sm:col-span-2 lg:col-span-6 lg:min-h-119" : "min-h-72 lg:col-span-4 lg:min-h-88",
        className
      )}
      {...props}
    >
      <div className="relative min-h-56 flex-1 overflow-hidden fade-bottom [--fade-bottom-stop:calc(100%-6rem)]">
        <div className="absolute inset-3 flex items-start justify-center-safe *:min-w-0 *:shrink-0 sm:inset-6 sm:bottom-0">
          {children}
        </div>
      </div>
      <div className="p-3 pt-0 sm:p-6 sm:pt-0">
        <h3 className="text-base leading-6 font-medium text-foreground">{title}</h3>
        {description && <p className="mt-2 max-w-xs text-md leading-6 text-strong-foreground">{description}</p>}
      </div>
    </article>
  )
}

/** Closes a frame with one line and one button. */
function SiteBentoFooter({
  className,
  icon,
  title,
  description,
  action,
  ...props
}: Omit<Div, "title"> & {
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
}) {
  return (
    <div
      data-slot="site-bento-footer"
      className={cn("col-span-full vstack gap-4 px-4 py-4 sm:flex-row sm:items-center sm:px-6", className)}
      {...props}
    >
      {icon && (
        <span className="centered icons-20 size-11 shrink-0 overflow-hidden rounded-xl bg-background text-foreground">
          {icon}
        </span>
      )}
      <div>
        <div className="text-base leading-6 font-medium text-foreground">{title}</div>
        {description && <div className="text-md leading-6 text-strong-foreground">{description}</div>}
      </div>
      {action && <div className="shrink-0 self-start sm:ms-auto sm:self-auto">{action}</div>}
    </div>
  )
}

/** Quotes side by side in the same grey frame; the first one is wider. */
function SiteQuotes({ className, children, footer, ...props }: Div & { footer?: React.ReactNode }) {
  return (
    <div data-slot="site-quotes" className={cn("site-plate vstack rounded-4xl bg-desk p-2", className)} {...props}>
      <div className="grid gap-2 lg:grid-cols-[3fr_2fr]">{children}</div>
      {footer}
    </div>
  )
}

function SiteQuote({
  className,
  children,
  avatar,
  name,
  role,
  quiet = false,
  ...props
}: Omit<React.ComponentProps<"figure">, "role"> & {
  avatar?: React.ReactNode
  name: React.ReactNode
  role?: React.ReactNode
  /** The light grey card instead of the white one. */
  quiet?: boolean
}) {
  return (
    <figure
      data-slot="site-quote"
      className={cn(
        "vstack justify-between gap-6 rounded-3xl border p-6 sm:gap-8",
        quiet ? "ground-subtle" : "ground-card",
        className
      )}
      {...props}
    >
      <blockquote className="text-base leading-6 font-normal before:content-['“'] after:content-['”'] sm:text-2xl sm:leading-8 lg:max-w-[70%]">
        {children}
      </blockquote>
      <figcaption className="hstack gap-3">
        {avatar}
        <div>
          <div className="text-base leading-6 font-medium text-foreground">{name}</div>
          {role && <div className="text-base leading-6 text-muted-foreground">{role}</div>}
        </div>
      </figcaption>
    </figure>
  )
}

export { SiteBento, SiteBentoCard, SiteBentoFooter, SiteFeature, SiteFeatures, SiteQuote, SiteQuotes }
