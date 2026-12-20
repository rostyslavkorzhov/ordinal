# Hero

The first screen of a page, and the plate that shows the product.

```tsx
import {
  SiteHero,
  SiteScreen,
  SiteAnnouncement,
  SiteHeroEditorial,
  SiteHeroPrompt,
  SiteHeroCard,
} from "ordinalui/site/hero"
```

## Do

- One sentence, one button. The picture says the rest.

## Avoid

- Two heroes on a page.

## Accessibility

- The headline is the `h1` of the page.

## Parts

- `SiteHero`: The first screen. The headline sits at the bottom left; `media` fills the space behind it and fades into the page on all four sides. `tone="dark"` is the full-height black version for photos and video. Takes everything `<section>` takes.
- `SiteScreen`: A product screenshot, or the live interface, on a grey plate. It runs out at the bottom. Takes everything `<div>` takes.
- `SiteAnnouncement`: A small line above a headline that leads to the latest news. Takes everything `<a>` takes.
- `SiteHeroEditorial`: A full window of picture with one centred sentence at the bottom, like the cover of a magazine. Two shades keep the text readable on any photo. Takes everything `<section>` takes.
- `SiteHeroPrompt`: A first screen that asks instead of telling: one sentence, the assistant's box, and a rail of pictures that lead to the most wanted places. Pass a `PromptInput` as children and `SiteHeroCard` in `rail`. Takes everything `<section>` takes.
- `SiteHeroCard`: A small picture with a name. It grows a little from its bottom corner when people point at it. Takes everything `<a>` takes.

### SiteHero

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` |  | A badge or a few words above the headline. |
| `title` (required) | `React.ReactNode` |  |  |
| `description` | `React.ReactNode` |  |  |
| `media` | `React.ReactNode` |  |  |
| `control` | `React.ReactNode` |  | Something small for the picture, such as a button that stops a film. At the bottom right, on a phone at the top. |
| `tone` | `"light" \| "dark"` | `"light"` |  |

### SiteScreen

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `height` | `number` | `800` | Its height in pixels. |
| `fade` | `boolean` | `true` | Dissolves the lower edge into the page. |

### SiteAnnouncement

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `label` (required) | `React.ReactNode` |  |  |

### SiteHeroEditorial

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `announcement` | `React.ReactNode` |  | A `SiteAnnouncement` above the headline. |
| `title` (required) | `React.ReactNode` |  |  |
| `description` | `React.ReactNode` |  |  |
| `media` (required) | `React.ReactNode` |  |  |

### SiteHeroPrompt

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` (required) | `React.ReactNode` |  |  |
| `media` | `React.ReactNode` |  |  |
| `rail` | `React.ReactNode` |  |  |

### SiteHeroCard

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `media` (required) | `React.ReactNode` |  |  |

## Samples

### Fading

The headline sits at the bottom left and the picture fades into the page, so each theme has its own picture.

```tsx
import { SiteButton } from "ordinalui/site/button"
import { SiteHero } from "ordinalui/site/hero"
import { Hills } from "ordinalui/samples/hills"

export function SiteHeroLightExample() {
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
```

### Dark

The height of the window, for photos and video.

```tsx
import { SiteButton } from "ordinalui/site/button"
import { SiteHero } from "ordinalui/site/hero"
import { Hills } from "ordinalui/samples/hills"

export function SiteHeroDarkExample() {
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
```

### The product on a plate

Real interface instead of a picture of it, so it is always sharp and up to date.

```tsx
import { SiteScreen } from "ordinalui/site/hero"
import { SiteSection } from "ordinalui/site/section"
import { AppShellRecordsExample } from "./app-shell-records-example" // a sample on the page "App shell"

export function SiteHeroScreenExample() {
  return (
    <SiteSection>
      <SiteScreen height={640}>
        <div inert className="h-full *:h-full *:rounded-none *:border-0">
          <AppShellRecordsExample />
        </div>
      </SiteScreen>
    </SiteSection>
  )
}
```

### Over a picture

A line with the latest news and a large headline in the middle, like the cover of a magazine.

```tsx
import { SiteAnnouncement, SiteHeroEditorial } from "ordinalui/site/hero"
import { SiteButton } from "ordinalui/site/button"
import { Hills } from "ordinalui/samples/hills"

export function SiteHeroEditorialExample() {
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
```

### With a question

Visitors start by typing, and cards at the side show what comes out of it.

```tsx
"use client"

import * as React from "react"
import { SiteHeroCard, SiteHeroPrompt } from "ordinalui/site/hero"
import { PromptInput } from "ordinalui/prompt-input"
import { Hills } from "ordinalui/samples/hills"

export function SiteHeroPromptExample() {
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
```
