"use client"

import * as React from "react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { Display } from "@/components/ui/typography"
import { cn } from "@/lib/utils"

/**
 * The first screen. The headline sits at the bottom left; `media` fills the space behind it and fades
 * into the page on all four sides. `tone="dark"` is the full-height black version for photos and video.
 */
function SiteHero({
  className,
  eyebrow,
  title,
  description,
  media,
  control,
  tone = "light",
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  /** A badge or a few words above the headline. */
  eyebrow?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  media?: React.ReactNode
  /** Something small for the picture, such as a button that stops a film. At the bottom right, on a phone at the top. */
  control?: React.ReactNode
  tone?: "light" | "dark"
}) {
  const dark = tone === "dark"
  return (
    <section
      data-slot="site-hero"
      data-tone={tone}
      className={cn(
        "relative isolate vstack overflow-hidden px-(--site-gutter) text-foreground",
        dark ? "dark min-h-svh bg-background" : "min-h-216 bg-subtle",
        className
      )}
      {...props}
    >
      <div data-slot="site-hero-media" className="absolute inset-0 -z-10 overflow-hidden">
        {media}
        {dark ? (
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/70 to-transparent lg:h-[34%]" />
        ) : (
          <>
            <div className="absolute inset-x-0 top-0 h-[22%] bg-linear-to-b from-background to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-[45%] bg-linear-to-t from-background to-transparent" />
            <div className="absolute inset-y-0 left-0 w-[14%] bg-linear-to-r from-background to-transparent" />
            <div className="absolute inset-y-0 right-0 w-[14%] bg-linear-to-l from-background to-transparent" />
          </>
        )}
      </div>
      <div className="relative mx-auto vstack w-full max-w-site flex-1 justify-end">
        <div className="relative py-12 sm:py-16 lg:px-6 lg:py-20">
          {eyebrow && <p className="mb-5 text-sm text-muted-foreground">{eyebrow}</p>}
          <Display as="h1" size="56" className="max-w-3xl text-foreground">
            {title}
          </Display>
          {description && (
            <p className="mt-5 max-w-lg text-base leading-6 text-pretty text-strong-foreground">{description}</p>
          )}
          {children && <div className="mt-8 hstack flex-wrap gap-3">{children}</div>}
          {control && (
            <div className="absolute end-0 top-2 sm:top-auto sm:bottom-16 lg:end-6 lg:bottom-20">{control}</div>
          )}
        </div>
      </div>
    </section>
  )
}

/** A product screenshot, or the live interface, on a grey plate. It runs out at the bottom. */
function SiteScreen({
  className,
  height = 800,
  fade = true,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Its height in pixels. */
  height?: number
  /** Dissolves the lower edge into the page. */
  fade?: boolean
}) {
  return (
    <div data-slot="site-screen" className="-mx-3 lg:mx-0">
      <div
        className={cn(
          "w-full overflow-clip rounded-4xl bg-desk p-2",
          fade && "fade-bottom [--fade-bottom-stop:94%]",
          className
        )}
        style={{ height }}
        {...props}
      >
        <div className="relative size-full overflow-hidden rounded-3xl border bg-background">{children}</div>
      </div>
    </div>
  )
}

/** A small line above a headline that leads to the latest news. */
function SiteAnnouncement({
  className,
  label,
  children,
  ...props
}: React.ComponentProps<"a"> & { label: React.ReactNode }) {
  return (
    <a
      data-slot="site-announcement"
      className={cn(
        "group/announcement inline-hstack icons-16 w-fit gap-2 rounded-lg border surface-media py-1.5 ps-1.5 pe-2 text-sm text-white outline-none [--surface-media-blur:2px] [--surface-media-border:rgb(255_255_255/0.3)] [--surface-media-fill:transparent] focus-visible:ring-3 focus-visible:ring-white/50 focus-visible:[--surface-media-border:white]",
        className
      )}
      {...props}
    >
      <span className="rounded-sm bg-white px-2 py-0.5 text-xs text-neutral-950">{label}</span>
      {children}
      <Icon
        flip
        icon={ArrowRight02Icon}
        className="transition-transform duration-quick ease-smooth-out group-hover/announcement:translate-x-(--distance-tiny) rtl:group-hover/announcement:-translate-x-(--distance-tiny)"
      />
    </a>
  )
}

/**
 * A full window of picture with one centred sentence at the bottom, like the cover of a magazine. Two shades keep the
 * text readable on any photo.
 */
function SiteHeroEditorial({
  className,
  announcement,
  title,
  description,
  media,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  /** A `SiteAnnouncement` above the headline. */
  announcement?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  media: React.ReactNode
}) {
  return (
    <section
      data-slot="site-hero-editorial"
      className={cn("dark relative isolate vstack min-h-svh overflow-hidden bg-black text-white", className)}
      {...props}
    >
      <div className="absolute inset-0 -z-20 *:size-full *:object-cover">{media}</div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-transparent to-black/45" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-32 bg-linear-to-b from-black/45 to-transparent" />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-[50svh] bg-linear-to-t from-black/70 to-transparent lg:h-[34svh]"
      />
      <div className="relative mx-auto vstack min-h-svh w-full max-w-site flex-1 justify-end px-(--site-gutter) pb-14 lg:pb-20">
        <div className="vstack w-full items-start gap-5 lg:items-center lg:text-center">
          {announcement}
          <div className="vstack w-full items-start gap-3 lg:items-center">
            <Display as="h1" size="64" className="max-w-4xl">
              {title}
            </Display>
            {description && <p className="max-w-xl text-base leading-6 text-pretty text-white/80">{description}</p>}
          </div>
          {children && <div className="hstack shrink-0 flex-wrap gap-2">{children}</div>}
        </div>
      </div>
    </section>
  )
}

/**
 * A first screen that asks instead of telling: one sentence, the assistant's box, and a rail of pictures that lead
 * to the most wanted places. Pass a `PromptInput` as children and `SiteHeroCard` in `rail`.
 */
function SiteHeroPrompt({
  className,
  title,
  media,
  rail,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title: React.ReactNode
  media?: React.ReactNode
  rail?: React.ReactNode
}) {
  return (
    <section
      data-slot="site-hero-prompt"
      className={cn(
        "dark relative isolate vstack min-h-svh overflow-hidden bg-neutral-950 px-(--site-gutter) text-white",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 -z-10 *:size-full *:object-cover">{media}</div>
      <div className="mx-auto vstack w-full max-w-120 flex-1 animate-in items-center justify-center gap-4 py-24 duration-slow fade-in motion-reduce:animate-none">
        <h1 className="text-center text-2xl font-medium text-balance sm:text-3xl">{title}</h1>
        <div className="w-full">{children}</div>
      </div>
      {rail && (
        <ul className="mx-auto no-scrollbar flex w-full max-w-site edge-fade-x snap-x gap-3 overflow-x-auto pt-4 pb-6 lg:gap-4">
          {rail}
        </ul>
      )}
    </section>
  )
}

/** A small picture with a name. It grows a little from its bottom corner when people point at it. */
function SiteHeroCard({
  className,
  media,
  children,
  ...props
}: Omit<React.ComponentProps<"a">, "media"> & { media: React.ReactNode }) {
  return (
    <li className="w-41.25 shrink-0 snap-start sm:w-49.25">
      <a
        data-slot="site-hero-card"
        className={cn(
          "group/hero-card vstack gap-2 text-sm text-white/70 outline-none hover:text-white focus-visible:text-white",
          className
        )}
        {...props}
      >
        <span className="relative block aspect-[197/111] w-full origin-bottom-left overflow-hidden rounded-lg bg-white/5 transition-transform duration-slow ease-smooth-out *:size-full *:object-cover group-hover/hero-card:scale-104 group-focus-visible/hero-card:ring-2 group-focus-visible/hero-card:ring-white/70 group-focus-visible/hero-card:ring-offset-2 group-focus-visible/hero-card:ring-offset-black motion-reduce:transition-none">
          {media}
        </span>
        <span className="truncate">{children}</span>
      </a>
    </li>
  )
}

export { SiteAnnouncement, SiteHero, SiteHeroCard, SiteHeroEditorial, SiteHeroPrompt, SiteScreen }
