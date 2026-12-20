import * as React from "react"

import { Display } from "@/components/ui/typography"
import { cn } from "@/lib/utils"

/*
 * A website page is a stack of these, 1352px wide at most. Space alone sets them apart, there are no lines between them.
 */

/** One block of a page. `spacing` adds 96px above and below. */
function SiteSection({
  className,
  spacing = "none",
  children,
  ...props
}: React.ComponentProps<"section"> & {
  spacing?: "none" | "top" | "both"
}) {
  return (
    <section data-slot="site-section" className={cn("relative px-(--site-gutter)", className)} {...props}>
      <div
        className={cn(
          "relative mx-auto w-full max-w-site",
          spacing !== "none" && "pt-16 sm:pt-24",
          spacing === "both" && "pb-16 sm:pb-24"
        )}
      >
        {children}
      </div>
    </section>
  )
}

/**
 * A 40px headline with a paragraph. `split` puts the text on the right and the button under the
 * headline; `center` stacks them. `muted` is the second half of the headline, in grey.
 */
function SiteSectionHeader({
  className,
  eyebrow,
  title,
  muted,
  description,
  align = "split",
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  /** A badge or a few words above the headline. */
  eyebrow?: React.ReactNode
  title: React.ReactNode
  muted?: React.ReactNode
  description?: React.ReactNode
  /** Where the text stands: next to the headline, centred, or under it. */
  align?: "split" | "center" | "start"
}) {
  const split = align === "split"
  return (
    <div
      data-slot="site-section-header"
      data-align={align}
      className={cn(
        "vstack lg:px-6",
        split && "gap-6 md:grid md:auto-cols-[minmax(0,max-content)] md:items-start md:justify-between md:gap-x-10",
        align === "center" && "items-center gap-5 text-center",
        align === "start" && "items-start gap-4",
        className
      )}
      {...props}
    >
      {eyebrow && (
        <div
          data-slot="site-section-eyebrow"
          className={cn("text-sm text-muted-foreground", split && "md:col-start-1 md:row-start-1")}
        >
          {eyebrow}
        </div>
      )}
      <Display
        size="40"
        className={cn(
          "text-foreground",
          split && ["max-w-lg md:col-start-1", eyebrow ? "md:row-start-2" : "md:row-start-1"]
        )}
      >
        {title}
        {muted && (
          <>
            {align === "center" ? <br /> : " "}
            <span className="text-muted-foreground">{muted}</span>
          </>
        )}
      </Display>
      {description && (
        <p
          className={cn(
            "max-w-sm text-base leading-6 text-pretty text-strong-foreground",
            split && ["md:col-start-2 md:row-span-2", eyebrow ? "md:row-start-2" : "md:row-start-1"],
            align === "center" && "max-w-xl"
          )}
        >
          {description}
        </p>
      )}
      {children && (
        <div
          className={cn(
            "hstack flex-wrap gap-3",
            split && ["md:col-start-1", eyebrow ? "md:row-start-3" : "md:row-start-2"]
          )}
        >
          {children}
        </div>
      )}
    </div>
  )
}

/** One thought in large text, with the name of who said it or a link below. */
function SiteStatement({
  className,
  children,
  source,
  ...props
}: React.ComponentProps<"figure"> & { source?: React.ReactNode }) {
  return (
    <figure data-slot="site-statement" className={cn("vstack gap-6 lg:px-6", className)} {...props}>
      <blockquote className="text-lg/7 font-normal text-pretty sm:text-2xl/8 lg:max-w-[70%]">{children}</blockquote>
      {source && <figcaption className="hstack gap-2 text-sm text-muted-foreground">{source}</figcaption>}
    </figure>
  )
}

export { SiteSection, SiteSectionHeader, SiteStatement }
