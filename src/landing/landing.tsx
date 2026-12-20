"use client"

import * as React from "react"
import {
  CheckListIcon,
  Moon02Icon,
  PauseIcon,
  PlayIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
  Sun03Icon,
} from "@hugeicons/core-free-icons"

import { SiteAction, SiteButton } from "@/components/site/button"
import { SiteHeader, SiteNav, SiteNavLink } from "@/components/site/header"
import { SiteHero } from "@/components/site/hero"
import { SiteSection, SiteSectionHeader } from "@/components/site/section"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { Icon, type IconSvgElement } from "@/components/ui/icon"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Display } from "@/components/ui/typography"
import { AgentCard } from "@/gallery/agents"
import { author, AuthorMark, Mark, name, repository } from "@/gallery/brand"
import { Install } from "@/gallery/install"
import { GitHubButton } from "@/gallery/marks"
import { cn } from "@/lib/utils"

import { Film } from "./film"
import { Live } from "./live"

const pages = [
  ["Docs", "/docs"],
  ["Components", "/docs/components"],
  ["Examples", "/docs/examples"],
]

/** For the phone and the foot of the page. The bar shows the last one as an icon. */
const links = [...pages, ["GitHub", repository]]

const logo = (
  <a href="/" className="hstack gap-2 rounded-sm text-base font-semibold focus-glow">
    <Mark className="size-6" />
    {name}
  </a>
)

/** Who made it, in the first screen and at the foot of the page. The line is only under the name, not the icon. */
function Credit({ className }: { className?: string }) {
  return (
    <p className={cn("hstack flex-wrap gap-x-2 text-sm text-muted-foreground", className)}>
      Designed and built by
      <a
        href={author.website}
        className="group/credit inline-hstack gap-1.5 rounded-sm whitespace-nowrap text-foreground focus-glow"
      >
        <AuthorMark />
        <span className="underline decoration-foreground/20 decoration-1 underline-offset-[5px] transition-colors group-hover/credit:decoration-foreground">
          {author.name}
        </span>
      </a>
    </p>
  )
}

/** Changes between light and dark. Both icons are there, so the server does not have to know which one it is. */
function ThemeButton() {
  const { resolved, setTheme } = useTheme()
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Change between light and dark"
      onClick={() => setTheme(resolved === "dark" ? "light" : "dark")}
    >
      <Icon icon={Moon02Icon} className="dark:hidden" />
      <Icon icon={Sun03Icon} className="hidden dark:block" />
    </Button>
  )
}

/** Runs while it can be seen and nobody has stopped it. */
function Hero() {
  const [stopped, setStopped] = React.useState(false)
  const [away, setAway] = React.useState(false)
  const hero = React.useRef<HTMLElement>(null)
  React.useEffect(() => {
    const observer = new IntersectionObserver((changes) => setAway(!changes.at(-1)!.isIntersecting))
    observer.observe(hero.current!)
    return () => observer.disconnect()
  }, [])
  return (
    <SiteHero
      ref={hero}
      className="min-h-[clamp(40rem,100svh,68rem)] bg-background"
      media={<Film paused={stopped || away} />}
      title="The design system for complex systems"
      description="Minimal and opinionated. 152 React components for software that people work in all day."
      control={
        <Button
          variant="outline"
          size="icon"
          // Up by the credit and the space above it, so that it is level with the buttons
          className="motion-reduce:hidden sm:mb-11"
          aria-label={stopped ? "Play the film" : "Stop the film"}
          onClick={() => setStopped((now) => !now)}
        >
          <Icon icon={stopped ? PlayIcon : PauseIcon} />
        </Button>
      }
    >
      <SiteButton render={<a href="/docs" />}>Get started</SiteButton>
      <SiteButton variant="secondary" render={<a href="/docs/components" />}>
        Browse components
      </SiteButton>
      <Credit className="mt-3 w-full" />
    </SiteHero>
  )
}

const facts: { icon: IconSvgElement; title: string; text: string }[] = [
  {
    icon: SlidersHorizontalIcon,
    title: "Consistent by default",
    text: "One accent colour, one set of sizes, one way to do each thing. Screens match, even when different people build them.",
  },
  {
    icon: CheckListIcon,
    title: "Every state included",
    text: "Loading, empty and error. Dark mode, phones, keyboards, screen readers and right-to-left. You don’t add them later.",
  },
  {
    icon: SparklesIcon,
    title: "Ready for coding agents",
    text: "The documentation ships inside the package, so your agent reads the rules for the exact version you have installed.",
  },
]

export function Landing() {
  return (
    <TooltipProvider>
      <SiteHeader
        logo={logo}
        solidAfter={120}
        nav={
          <SiteNav>
            {pages.map(([label, href]) => (
              <SiteNavLink key={label} href={href}>
                {label}
              </SiteNavLink>
            ))}
          </SiteNav>
        }
        actions={
          <>
            <div className="hstack gap-0.5">
              <GitHubButton className="max-[22rem]:hidden" />
              <ThemeButton />
            </div>
            <Button variant="secondary" size="sm" render={<a href="/docs" />}>
              Get started
            </Button>
          </>
        }
        menu={links.map(([label, href]) => (
          <a key={label} href={href} className="rounded-lg px-2 py-2 focus-glow hover:bg-muted">
            {label}
          </a>
        ))}
      />
      <main>
        <Hero />
        <SiteSection spacing="top" className="overflow-x-clip">
          <SiteSectionHeader
            className="mb-10"
            title={<span className="sm:whitespace-nowrap">An app built with Ordinal.</span>}
            muted={<span className="whitespace-nowrap">Go ahead, use it.</span>}
            description="It runs an invented bike workshop. Move an order in the calendar, reply to a customer, or ask the assistant who is free."
          />
          <Live />
        </SiteSection>
        <SiteSection spacing="top">
          <div className="grid gap-x-10 gap-y-10 md:grid-cols-3 lg:px-6">
            {facts.map(({ icon, title, text }) => (
              <div key={title} className="vstack icons-20 items-start">
                <Icon icon={icon} />
                <h3 className="mt-4 text-base/6 font-medium">{title}</h3>
                <p className="mt-1 max-w-sm text-base/6 text-pretty text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </SiteSection>
        <SiteSection spacing="both">
          <div className="-mx-3 vstack items-center rounded-4xl bg-desk px-4 py-16 text-center sm:py-24 lg:mx-0">
            <Display size="40">Set it up with one prompt</Display>
            <p className="mt-4 max-w-md text-base/6 text-pretty text-strong-foreground">
              Your coding agent installs Ordinal, reads the documentation and shows you a first page.
            </p>
            <AgentCard className="mt-10 w-full max-w-2xl" />
            <p className="mt-10 text-sm text-muted-foreground">Or do it yourself</p>
            <Install packages="ordinalui" className="mt-3 max-w-2xl text-start" />
            <SiteAction variant="ghost" className="mt-6" render={<a href="/docs" />}>
              Read the documentation
            </SiteAction>
          </div>
        </SiteSection>
      </main>
      <footer className="px-(--site-gutter)">
        <div className="mx-auto hstack w-full max-w-site flex-wrap justify-between gap-x-6 gap-y-4 pb-10 text-sm text-muted-foreground lg:px-6">
          <div className="hstack flex-wrap gap-x-6 gap-y-2">
            {logo}
            <Credit />
          </div>
          <nav aria-label="Footer" className="hstack gap-6">
            {links.map(([label, href]) => (
              <a key={label} href={href} className="rounded-sm focus-glow hover:text-foreground">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </TooltipProvider>
  )
}
