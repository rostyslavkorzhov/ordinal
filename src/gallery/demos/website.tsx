import {
  ArrowUpRight01Icon,
  Bicycle01Icon,
  Calendar03Icon,
  Mail01Icon,
  Package01Icon,
  UserMultiple02Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import { SiteAction, SiteButton } from "@/components/site/button"
import { SiteCallToAction, SiteMediaCard, SiteMediaCards, SiteTile } from "@/components/site/cards"
import { SiteChangelog, SiteChangelogEntry } from "@/components/site/changelog"
import { SiteCompare } from "@/components/site/compare"
import { SiteFaq } from "@/components/site/faq"
import {
  SiteBento,
  SiteBentoCard,
  SiteBentoFooter,
  SiteFeature,
  SiteFeatures,
  SiteQuote,
  SiteQuotes,
} from "@/components/site/features"
import { SiteFooter, SiteFooterColumn, SiteFooterGroup, SiteFooterLink } from "@/components/site/footer"
import { SiteHeader, SiteNav, SiteNavLink, SiteNavMenu } from "@/components/site/header"
import { SiteHero, SiteScreen } from "@/components/site/hero"
import { SiteSection, SiteSectionHeader } from "@/components/site/section"
import { SiteSwitcher } from "@/components/site/switcher"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ChartTicks } from "@/components/ui/chart-ticks"
import { Icon } from "@/components/ui/icon"
import { NavigationMenuLink } from "@/components/ui/navigation-menu"
import { Display } from "@/components/ui/typography"
import { Widget, WidgetBody, WidgetHeader, WidgetRow } from "@/components/ui/widget"
import { people } from "@/components/samples/data"
import { AppShell_Records, Gantt_Week, Kanban_Board, Timeline_Steps } from "@/gallery/demos/patterns"
import { DataTable_Records } from "@/gallery/demos/data"
import { Hills } from "@/components/samples/hills"

const logo = (
  <a href="#SiteHeader" className="flex items-center gap-2 rounded-sm text-base font-semibold">
    <span className="flex size-7 items-center justify-center rounded-md bg-foreground text-background">
      <Icon icon={Bicycle01Icon} />
    </span>
    Fernhill
  </a>
)

/** The bar. 72 pixels high and see-through until the page scrolls under it. */
export function SiteHeader_Bar({
  position = "static",
  className,
}: {
  position?: "static" | "fixed"
  className?: string
}) {
  return (
    <SiteHeader
      position={position}
      className={className}
      logo={logo}
      nav={
        <SiteNav>
          <SiteNavMenu label="Services">
            <ul className="grid w-80 gap-1">
              {[
                ["Full service", "Everything cleaned, set and checked"],
                ["Repairs", "Most are ready the same day"],
                ["Fitting", "Find the right size and position"],
              ].map(([title, text]) => (
                <li key={title}>
                  <NavigationMenuLink href="#SiteHeader" className="flex-col items-start gap-0.5">
                    <span className="text-sm font-medium">{title}</span>
                    <span className="text-xs text-muted-foreground">{text}</span>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </SiteNavMenu>
          <SiteNavLink href="#SiteHeader">Prices</SiteNavLink>
          <SiteNavLink href="#SiteHeader">For companies</SiteNavLink>
          <SiteNavLink href="#SiteHeader">Journal</SiteNavLink>
        </SiteNav>
      }
      actions={<Button size="sm">Book a slot</Button>}
      menu={["Services", "Prices", "For companies", "Journal"].map((label) => (
        <a key={label} href="#SiteHeader" className="rounded-md px-2 py-2 hover:bg-muted">
          {label}
        </a>
      ))}
    />
  )
}

/** Buttons of a page. A plain one, and one that leads on with an arrow. */
export function SiteButton_Pair() {
  return (
    <div className="flex flex-wrap items-center gap-3 p-6">
      <SiteButton>Book a slot</SiteButton>
      <SiteButton variant="secondary">See the prices</SiteButton>
      <SiteAction>See how it works</SiteAction>
      <SiteAction size="xl">Talk to us</SiteAction>
    </div>
  )
}

/** Fading. The headline sits at the bottom left and the picture fades into the page, so each theme has its own picture. */
export function SiteHero_Light() {
  return (
    <SiteHero
      eyebrow="Two shops, one calendar"
      title="Repairs without the wait"
      description="Choose a day, bring the bike, and get a message when it is ready. Most repairs are finished the same afternoon."
      media={
        <>
          <Hills className="size-full dark:hidden" />
          <Hills mood="night" className="hidden size-full dark:block" />
        </>
      }
    >
      <SiteButton>Book a slot</SiteButton>
      <SiteButton variant="secondary">See the prices</SiteButton>
    </SiteHero>
  )
}

/** Dark. The height of the window, for photos and video. */
export function SiteHero_Dark() {
  return (
    <SiteHero
      tone="dark"
      title="Open until the last ride"
      description="From May to September we close at nine."
      media={<Hills mood="dusk" seed={3} />}
    >
      <SiteButton>Plan a visit</SiteButton>
    </SiteHero>
  )
}

/** The product on a plate. Real interface instead of a picture of it, so it is always sharp and up to date. */
export function SiteHero_Screen() {
  return (
    <SiteSection>
      <SiteScreen height={640}>
        <div inert className="h-full *:h-full *:rounded-none *:border-0">
          <AppShell_Records />
        </div>
      </SiteScreen>
    </SiteSection>
  )
}

/** Headings. `start` stacks everything on one side, and a few words above the headline say which part of the page this is. */
export function SiteSection_Headings() {
  return (
    <>
      <SiteSection spacing="both">
        <SiteSectionHeader
          align="start"
          eyebrow="For teams"
          title="Three benches, one list."
          muted="Everybody sees what comes next."
          description="New orders arrive at the top. Whoever has time takes the first one."
        >
          <SiteAction>Start with your list</SiteAction>
        </SiteSectionHeader>
      </SiteSection>
      <SiteSection spacing="both">
        <SiteSectionHeader
          eyebrow={<Badge variant="outline">New</Badge>}
          title="Parts order themselves."
          muted="You only say yes."
          description="When stock runs low, the next order is ready. It leaves when you agree."
        />
      </SiteSection>
    </>
  )
}

/** Blocks. 1352 pixels wide at most, with 96 pixels of space above and below. */
export function SiteSection_Frame() {
  return (
    <>
      <SiteSection spacing="both">
        <SiteSectionHeader
          title="One calendar for both shops."
          muted="Nobody has to call the other bench."
          description="Every order has a place, a person and a day. When one of them changes, the others follow."
        >
          <SiteAction>See the calendar</SiteAction>
        </SiteSectionHeader>
      </SiteSection>
      <SiteSection spacing="both">
        <SiteSectionHeader
          align="center"
          title="Parts that are there"
          muted="when the bike is."
          description="Stock is checked when you book, not when you arrive."
        />
      </SiteSection>
    </>
  )
}

/** Four sides of one product. Text on top, a piece of the interface fading out below. */
export function SiteFeatures_Grid() {
  return (
    <SiteSection>
      <SiteFeatures>
        <SiteFeature title="Everything in one list" description="Orders, customers and parts, sorted the way you work.">
          <div inert className="w-full">
            <div className="w-3xl">
              <DataTable_Records />
            </div>
          </div>
        </SiteFeature>
        <SiteFeature title="A week at a glance" description="See who is free before you promise a day.">
          <div inert className="w-full">
            <div className="w-3xl">
              <Gantt_Week />
            </div>
          </div>
        </SiteFeature>
        <SiteFeature
          title="From the door to the test ride"
          description="Cards move from column to column as the work does."
        >
          <div inert className="w-full">
            <div className="w-3xl">
              <Kanban_Board />
            </div>
          </div>
        </SiteFeature>
        <SiteFeature title="Customers know where they are" description="Each step sends one short message.">
          <div inert className="w-full">
            <div className="w-2xl ps-2">
              <Timeline_Steps />
            </div>
          </div>
        </SiteFeature>
      </SiteFeatures>
    </SiteSection>
  )
}

/** Cards in a grey frame. Two large ones, three small ones and a closing line. */
export function SiteBento_Frame() {
  return (
    <SiteSection>
      <SiteBento>
        <SiteBentoCard
          size="lg"
          title="Stock that counts itself"
          description="Each order takes its parts off the shelf."
        >
          <Widget>
            <WidgetHeader icon={<Icon icon={Package01Icon} />} title="Chain, 11 speed" description="Shelf B12" />
            <WidgetBody>
              <div className="text-2xl font-medium">
                3 <span className="text-sm font-normal text-muted-foreground">left</span>
              </div>
              <ChartTicks value={3} max={20} color="red" scale={[0, 10, 20]} label="3 of 20" />
            </WidgetBody>
          </Widget>
        </SiteBentoCard>
        <SiteBentoCard
          size="lg"
          title="Times people can plan with"
          description="The estimate comes from the last hundred repairs of the same kind."
        >
          <Widget>
            <WidgetHeader
              icon={<Icon icon={Wrench01Icon} />}
              title="Full service"
              description="WO-1042"
              action="Thursday"
            />
            <WidgetBody>
              <WidgetRow icon={<Icon icon={Calendar03Icon} />} label="Ready">
                Friday 18 September, 16:00
              </WidgetRow>
              <WidgetRow icon={<Icon icon={UserMultiple02Icon} />} label="At the bench">
                Tomasz and Ines
              </WidgetRow>
            </WidgetBody>
          </Widget>
        </SiteBentoCard>
        {[
          ["Invoices", "Written when the bike leaves.", Mail01Icon],
          ["Companies", "One bill a month for the whole fleet.", UserMultiple02Icon],
          ["Parts", "Ordered before they run out.", Package01Icon],
        ].map(([title, text, icon]) => (
          <SiteBentoCard key={title as string} title={title as string} description={text as string}>
            <span className="flex icons-24 size-16 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
              <Icon icon={icon as typeof Mail01Icon} />
            </span>
          </SiteBentoCard>
        ))}
        <SiteBentoFooter
          icon={<Icon icon={Bicycle01Icon} />}
          title="Bring your own list"
          description="We import orders and customers from a spreadsheet."
          action={<SiteButton variant="outline">Ask about the import</SiteButton>}
        />
      </SiteBento>
    </SiteSection>
  )
}

/** Quotes. The first one is wider and white, the second one quiet. */
export function SiteQuotes_Pair() {
  const face = (index: number) => (
    <Avatar size="xl" color={people[index].color}>
      <AvatarFallback>{people[index].initials}</AvatarFallback>
    </Avatar>
  )
  return (
    <SiteSection>
      <SiteQuotes>
        <SiteQuote avatar={face(3)} name="Jonas Lind" role="Parts and stock">
          I used to walk to the shelf to see what was missing. Now I order before anyone asks.
        </SiteQuote>
        <SiteQuote quiet avatar={face(4)} name="Priya Nair" role="Front desk">
          Nobody calls to ask if the bike is ready.
        </SiteQuote>
      </SiteQuotes>
    </SiteSection>
  )
}

/** Photo cards. The whole card is the link. Always dark, in both themes. */
export function SiteCards_Photos() {
  return (
    <SiteSection>
      <SiteMediaCards aria-label="Places">
        <SiteMediaCard
          href="#SiteCards"
          media={<Hills mood="day" seed={4} />}
          label="North shop"
          title="Between the station and the river"
          action="Open the map"
        />
        <SiteMediaCard
          href="#SiteCards"
          media={<Hills mood="dusk" seed={2} />}
          label="South shop"
          title="With a test track in the yard"
          action="Open the map"
        />
        <SiteMediaCard
          href="#SiteCards"
          media={<Hills mood="night" seed={6} />}
          label="On the road"
          title="A van for fleets and schools"
          action="Ask for a visit"
        />
      </SiteMediaCards>
    </SiteSection>
  )
}

/** The last picture. One sentence and one button before the footer. */
export function SiteCards_Closing() {
  return (
    <SiteSection>
      <SiteCallToAction
        title="Your bike can be ready tomorrow"
        description="Choose a slot. You can change it until the evening before."
        media={<Hills mood="dusk" seed={5} />}
      >
        <SiteAction size="xl">Book a slot</SiteAction>
      </SiteCallToAction>
    </SiteSection>
  )
}

/** Tiles. For lists of apps, brands or integrations. */
export function SiteCards_Tiles() {
  return (
    <div className="grid gap-2 p-6 sm:grid-cols-2 lg:grid-cols-3">
      {[
        ["Calendar", "Two-way, every few minutes", Calendar03Icon],
        ["Mail", "Messages and invoices", Mail01Icon],
        ["Parts catalogue", "Prices and stock of suppliers", Package01Icon],
      ].map(([title, text, icon]) => (
        <SiteTile
          key={title as string}
          href="#SiteCards"
          icon={<Icon icon={icon as typeof Mail01Icon} />}
          title={title as string}
          description={text as string}
          aside={<Icon flip icon={ArrowUpRight01Icon} className="text-muted-foreground" />}
        />
      ))}
    </div>
  )
}

/** Topics on the left, the product on the right. Arrow keys move between them. */
export function SiteSwitcher_Topics() {
  const frame = (content: React.ReactNode) => (
    <div inert className="h-120 rounded-4xl bg-desk p-2">
      <div className="h-full overflow-hidden rounded-3xl border ground-background p-4">{content}</div>
    </div>
  )
  return (
    <SiteSection spacing="both">
      <SiteSwitcher
        header={
          <Display size="40">
            One calendar for both shops.{" "}
            <span className="text-muted-foreground">Nobody has to call the other bench.</span>
          </Display>
        }
        items={[
          {
            id: "list",
            title: "Orders",
            description: "Every order in one list that you can sort, filter and edit in place.",
            content: frame(<DataTable_Records />),
          },
          {
            id: "week",
            title: "Week",
            description: "Who does what, and where there is still room.",
            content: frame(<Gantt_Week />),
          },
          {
            id: "board",
            title: "Board",
            description: "From waiting to ready, one column per stage.",
            content: frame(<Kanban_Board />),
          },
        ]}
      />
    </SiteSection>
  )
}

/** Before and after. Drag the line or use the arrow keys. */
export function SiteCompare_Directions() {
  return (
    <SiteSection>
      <div className="flex flex-col gap-6">
        <SiteCompare
          before={<Hills mood="day" seed={2} />}
          after={<Hills mood="night" seed={2} />}
          beforeLabel="Day"
          afterLabel="Night"
        />
        <SiteCompare
          orientation="horizontal"
          before={<Hills mood="day" seed={5} />}
          after={<Hills mood="dusk" seed={5} />}
          beforeLabel="Noon"
          afterLabel="Evening"
        />
      </div>
    </SiteSection>
  )
}

/** Releases. The date stays in view while its text scrolls past. */
export function SiteChangelog_Releases() {
  return (
    <SiteSection spacing="both">
      <SiteChangelog>
        <SiteChangelogEntry date="17 September 2026" dateTime="2026-09-17" version="4.2" title="Slots for cargo bikes">
          <p>Cargo bikes need a bigger stand, so they now have slots of their own.</p>
          <ul>
            <li>The form asks for the kind of bike first.</li>
            <li>A slot for a cargo bike blocks the large stand and nothing else.</li>
          </ul>
        </SiteChangelogEntry>
        <SiteChangelogEntry date="2 September 2026" dateTime="2026-09-02" version="4.1" title="One message less">
          <p>
            Customers no longer get a message when the work starts. They told us that two are enough: one when the date
            is fixed, one when the bike is ready.
          </p>
        </SiteChangelogEntry>
      </SiteChangelog>
    </SiteSection>
  )
}

/** Questions. Several can be open at once. */
export function SiteFaq_Questions() {
  return (
    <SiteSection spacing="top">
      <SiteSectionHeader align="center" title="Questions people ask at the door" />
      <SiteFaq
        items={[
          {
            question: "Do I need an appointment?",
            answer:
              "For a puncture, no. For everything else a slot means that the bench and the parts are free when you come.",
          },
          {
            question: "What does a service cost?",
            answer:
              "Between €60 and €120, depending on the bike. Parts are extra, and we call before we go over the estimate.",
          },
          {
            question: "Can I bring my own parts?",
            answer: "Yes. We fit them, but the guarantee covers only our work.",
          },
          {
            question: "Do you repair every brand?",
            answer: "Every bike with standard parts. For some electric systems we have to send the motor to the maker.",
          },
        ]}
      />
      <div className="h-24" />
    </SiteSection>
  )
}

/** The end of the page. Columns of links, the address, and one line for the law. */
export function SiteFooter_Columns() {
  const group = (title: string, links: string[]) => (
    <SiteFooterGroup title={title}>
      {links.map((label) => (
        <SiteFooterLink key={label} href="#SiteFooter">
          {label}
        </SiteFooterLink>
      ))}
    </SiteFooterGroup>
  )
  return (
    <SiteFooter
      logo={logo}
      legal={<span>© 2026 Fernhill Cycles, an invented workshop</span>}
      aside={
        <a href="#SiteFooter" className="text-xs text-foreground/80 hover:text-foreground">
          English
        </a>
      }
    >
      {group("Services", ["Full service", "Repairs", "Fitting", "Storage"])}
      {group("Bikes", ["Rental", "Cargo", "Children", "Second hand"])}
      <SiteFooterColumn>
        {group("Company", ["Team", "Jobs"])}
        {group("Help", ["Questions", "Contact"])}
      </SiteFooterColumn>
      {group("Legal", ["Terms", "Privacy", "Imprint"])}
    </SiteFooter>
  )
}
