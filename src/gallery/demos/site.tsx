import * as React from "react"
import {
  BicycleIcon,
  Calendar03Icon,
  Clock01Icon,
  Mail01Icon,
  Package01Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import { SiteCompare, SiteCompareCard, SiteCompareSide } from "@/components/site/compare"
import { SiteGallery, SiteGalleryItem } from "@/components/site/gallery"
import { SiteAnnouncement, SiteHeroCard, SiteHeroEditorial, SiteHeroPrompt } from "@/components/site/hero"
import { SiteButton } from "@/components/site/button"
import { SiteLogo, SiteLogos } from "@/components/site/logos"
import { SitePerson, SiteRole, SiteRoles, SiteTeam } from "@/components/site/people"
import { SiteSection, SiteSectionHeader, SiteStatement } from "@/components/site/section"
import { SiteTopics } from "@/components/site/topics"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Chip } from "@/components/ui/chip"
import { Icon } from "@/components/ui/icon"
import { PromptInput } from "@/components/ui/prompt-input"
import { Display } from "@/components/ui/typography"
import { Widget, WidgetBody, WidgetHeader, WidgetRow } from "@/components/ui/widget"
import { orders, people, stages } from "@/components/samples/data"
import { Hills } from "@/components/samples/hills"
import { StageMark } from "@/components/samples/order-pills"

/** Over a picture. A line with the latest news and a large headline in the middle, like the cover of a magazine. */
export function SiteHero_Editorial() {
  return (
    <SiteHeroEditorial
      announcement={
        <SiteAnnouncement label="New" href="#SiteHero">
          Slots for cargo bikes
        </SiteAnnouncement>
      }
      title="Bikes that are ready when you are"
      description="Two shops, one calendar and a message when the work is done."
      media={<Hills mood="dusk" seed={4} />}
    >
      <SiteButton>Book a slot</SiteButton>
    </SiteHeroEditorial>
  )
}

/** With a question. Visitors start by typing, and cards at the side show what comes out of it. */
export function SiteHero_Prompt() {
  const [text, setText] = React.useState("")
  return (
    <SiteHeroPrompt
      title="What is wrong with your bike?"
      media={<Hills mood="dusk" seed={6} />}
      rail={
        <>
          <SiteHeroCard href="#SiteHero" media={<Hills mood="dusk" seed={2} />}>
            The chain jumps
          </SiteHeroCard>
          <SiteHeroCard href="#SiteHero" media={<Hills mood="night" seed={5} />}>
            The light went out
          </SiteHeroCard>
        </>
      }
    >
      <PromptInput
        variant="card"
        size="lg"
        value={text}
        onValueChange={setText}
        onSubmit={() => setText("")}
        placeholder="It squeaks when I brake in the rain…"
      />
    </SiteHeroPrompt>
  )
}

/** Topics that change while the page scrolls. The text stays, the picture follows. With reduced motion they stack. */
export function SiteTopics_Scrolling() {
  const stage = (children: React.ReactNode) => (
    <div className="flex size-full items-center justify-center p-6">{children}</div>
  )
  const board = (
    <Widget width="wide">
      <WidgetHeader icon={<Icon icon={Wrench01Icon} />} title="On the stands" action="Thursday" />
      <WidgetBody>
        {orders.slice(0, 3).map((order) => (
          <div key={order.id} className="flex items-center gap-3 text-sm">
            <span className="min-w-0 flex-1 truncate">{order.title}</span>
            <Chip color={stages[order.stage].color}>
              <StageMark stage={order.stage} /> {stages[order.stage].label}
            </Chip>
          </div>
        ))}
      </WidgetBody>
    </Widget>
  )
  return (
    <SiteSection>
      <SiteTopics
        step={50}
        header={
          <Display size="40">
            A day in the workshop. <span className="text-muted-foreground">From the first bike to the last.</span>
          </Display>
        }
        items={[
          {
            id: "morning",
            title: "Bikes come in",
            description: "The front desk takes a photo, writes down the problem and gives out a number.",
            content: stage(board),
          },
          {
            id: "noon",
            title: "Work gets shared",
            description: "Everyone sees which bike is next and which parts are missing.",
            content: stage(
              <Widget>
                <WidgetHeader icon={<Icon icon={Package01Icon} />} title="Missing parts" action="3" />
                <WidgetBody>
                  <WidgetRow icon={<Icon icon={Clock01Icon} />} label="Arrives on Friday">
                    Chains, 11 speed
                  </WidgetRow>
                </WidgetBody>
              </Widget>
            ),
          },
          {
            id: "evening",
            title: "Customers hear from us",
            description: "A message goes out by itself as soon as a bike has passed its test ride.",
            content: stage(
              <Widget>
                <WidgetHeader icon={<Icon icon={Mail01Icon} />} title="Your bike is ready" action="17:05" />
                <p className="text-sm text-muted-foreground">You can pick it up until 18:00, or any time tomorrow.</p>
              </Widget>
            ),
          },
        ]}
      />
    </SiteSection>
  )
}

const marks: [string, React.ReactNode][] = [
  ["Nordwheel", <circle key="a" cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="3" />],
  ["Brakeworks", <path key="b" d="M4 4h16v6H4zM4 14h10v6H4z" fill="currentColor" />],
  ["Lumen", <path key="c" d="M12 2 22 20H2z" fill="currentColor" />],
  ["Ketten", <path key="d" d="M3 12a5 5 0 0 1 9-3 5 5 0 1 1 0 6 5 5 0 0 1-9-3z" fill="currentColor" />],
  ["Halden", <path key="e" d="M4 3h4v7h8V3h4v18h-4v-7H8v7H4z" fill="currentColor" />],
]

/** Names people know. One quiet row in the text colour, so no logo shouts louder than the page. */
export function SiteLogos_Row() {
  return (
    <SiteSection spacing="both">
      <SiteLogos label="Parts from makers we trust">
        {marks.map(([name, shape]) => (
          <SiteLogo key={name} name={name}>
            <svg viewBox="0 0 24 24" aria-hidden>
              {shape}
            </svg>
            {name}
          </SiteLogo>
        ))}
      </SiteLogos>
    </SiteSection>
  )
}

/** Pictures that pass by. They stop under the pointer, on focus and with the button. */
export function SiteGallery_Pictures() {
  return (
    <SiteGallery label="From the workshop" seconds={50}>
      {(
        [
          [4 / 3, "Harbour Street, early", "day", 1],
          [3 / 4, "The van", "dusk", 2],
          [1, "Wheels", "day", 3],
          [4 / 3, "Last test ride", "night", 4],
          [3 / 4, "Mill Lane", "day", 7],
        ] as const
      ).map(([ratio, caption, mood, seed]) => (
        <SiteGalleryItem key={caption} ratio={ratio} caption={caption}>
          <Hills mood={mood} seed={seed} />
        </SiteGalleryItem>
      ))}
    </SiteGallery>
  )
}

/** The people. A picture, a name and what they do. */
export function SitePeople_Team() {
  return (
    <SiteSection spacing="both">
      <SiteSectionHeader title="Who works here" />
      <SiteTeam className="mt-12 sm:mt-16">
        {people.map((person) => (
          <SitePerson
            key={person.id}
            name={person.name}
            role={person.role}
            picture={
              <Avatar shape="square" color={person.color} className="size-full rounded-none text-4xl">
                <AvatarFallback className="rounded-none text-4xl">{person.initials}</AvatarFallback>
              </Avatar>
            }
          />
        ))}
      </SiteTeam>
    </SiteSection>
  )
}

/** Open jobs. One line each, with the team and the place. */
export function SitePeople_Jobs() {
  return (
    <SiteSection spacing="both">
      <SiteSectionHeader title="Work with us" />
      <SiteRoles className="mt-12 sm:mt-16">
        <SiteRole href="#SitePeople" title="Mechanic for cargo bikes" team="Workshop" place="Mill Lane" />
        <SiteRole href="#SitePeople" title="Front desk, weekends" team="Shop" place="Harbour Street" />
        <SiteRole href="#SitePeople" title="Driver for the van" team="Pick-up" place="Both shops" />
      </SiteRoles>
    </SiteSection>
  )
}

/** With cards. Grows with its cards, turns on a phone, and moves once when it comes into view. */
export function SiteCompare_Sides() {
  const cards = [
    [Calendar03Icon, "Two lists", "Every shop kept its own.", "One list", "Both shops see the same day."],
    [
      BicycleIcon,
      "Lost bikes",
      "One that moved was on neither list.",
      "One drag",
      "The bike and its parts move along.",
    ],
    [Mail01Icon, "Phone calls", "Customers had to ask.", "A message", "It goes out by itself when the bike is ready."],
    [Clock01Icon, "Old plans", "They were a day behind.", "Today", "The plan changes while you look at it."],
  ] as const
  return (
    <SiteSection>
      <SiteCompare
        hint
        fit="content"
        orientation="responsive"
        beforeLabel="Two calendars"
        afterLabel="One calendar"
        before={
          <SiteCompareSide side="before" name="Two calendars" media={<Hills mood="night" seed={3} />}>
            {cards.map(([icon, title, text]) => (
              <SiteCompareCard key={title} icon={<Icon icon={icon} />} title={title}>
                {text}
              </SiteCompareCard>
            ))}
          </SiteCompareSide>
        }
        after={
          <SiteCompareSide side="after" name="One calendar" media={<Hills mood="dusk" seed={3} />}>
            {cards.map(([icon, , , title, text]) => (
              <SiteCompareCard key={title} icon={<Icon icon={icon} />} title={title}>
                {text}
              </SiteCompareCard>
            ))}
          </SiteCompareSide>
        }
      />
    </SiteSection>
  )
}

/** One sentence that matters. Large, centred and with the person who said it. */
export function SiteSection_Statement() {
  return (
    <SiteSection spacing="both">
      <SiteStatement source="Mara Ellison, rides to work every day">
        I bring it on the way to work and ride it home in the evening.
      </SiteStatement>
    </SiteSection>
  )
}
