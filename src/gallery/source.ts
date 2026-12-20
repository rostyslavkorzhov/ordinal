// Everything the documentation knows about its pages. Lists and texts are here from the start, samples come with their
// page, and code comes when somebody asks for it.
import type * as React from "react"
import { components as files, samples } from "virtual:index"

import type { IconSvgElement } from "@/components/ui/icon"
import { colours } from "@/lib/tokens"

import about from "./about.json"
import written from "./docs.json"
import guides from "./guides.json"
import { components, system } from "./menu"
import { addressOf, fileOf, kebab, samplesIn, sentence } from "./samples"

export { files }

export interface Demo {
  /** `Button_Sizes`, its name in the file with the samples. */
  name: string
  /** `Sizes` */
  id: string
  title: string
  text: string
  file: string
  /** There once `load` has brought its page. */
  readonly Component: React.ComponentType
}
export interface PageInfo {
  id: string
  /** Such as /docs/button. */
  address: string
  title: string
  text?: string
  /** Its section in the menu. */
  group: string
  /** Path inside src/components, without `ui/` and the ending. */
  file?: string
  demos: Demo[]
  guide?: Guide
}
/** Prose as HTML, code as it is, steps that follow each other, or ways of which people choose one. */
export type Piece = { html: string } | { code: string; language: string } | { steps: Part[] } | { ways: Part[] }
/** A step or a way, with everything below its heading. */
export interface Part {
  id: string
  title: string
  pieces: Piece[]
}
/** A text from docs/, in pieces. */
export interface Guide {
  pieces: Piece[]
  headings: { id: string; title: string }[]
}

/** What scripts/build-docs.mjs reads from the code and from guide.md. */
export interface Docs {
  do: string[]
  avoid: string[]
  keys: [string[], string][]
  access: string[]
  colours: string[]
  parts: PartDocs[]
  types: { name: string; type?: string; fields?: FieldDocs[] }[]
}
export interface PartDocs {
  name: string
  text: string
  takes: string[]
  props: FieldDocs[]
}
export interface FieldDocs {
  name: string
  type: string
  default?: string
  required?: boolean
  text: string
}
export const docs = written as unknown as Record<string, Docs>

/** The components that paint with a colour token, in alphabetical order. */
export const usersOf = (token: string) => Object.keys(docs).filter((id) => docs[id].colours.includes(token))

type Samples = Record<string, React.ComponentType>
const modules = import.meta.glob<Samples>("./demos/*.tsx")
const loaded = new Map<string, Samples>()

/** Brings the samples of these pages. */
export async function load(...wanted: PageInfo[]) {
  const names = new Set(wanted.flatMap((page) => page.demos.map((demo) => demo.file)))
  await Promise.all([...names].map(async (name) => loaded.set(name, await modules[`./demos/${name}.tsx`]())))
}

const texts = import.meta.glob<string>("./demos/*.tsx", { query: "?raw", import: "default" })
/** The code of a sample, ready to paste into a file. */
export const codeOf = async ({ file, name }: Demo) =>
  samplesIn(await texts[`./demos/${file}.tsx`]()).find((sample) => sample.name === name)!.code

const sources = import.meta.glob<string>(["../components/ui/*.tsx", "../components/site/*.tsx"], {
  query: "?raw",
  import: "default",
})
/** The code of a component. */
export const sourceOf = (file: string) => sources[`../components/${file.includes("/") ? file : `ui/${file}`}.tsx`]()

// Pages that are not one component, or that are called something else than it.
const special: Record<string, { title?: string; text?: string }> = {
  Colour: {
    text: `${colours.reduce((sum, group) => sum + group.tokens.length, 0)} colours named after their job. Each has a light and a dark value.`,
  },
  Shape: { title: "Space and shape", text: "Distances, corners and shadows." },
  Motion: { text: "How long things take and how they start and stop." },
  Texture: { text: "Patterns, fades and light. Each is one class." },
  Targets: { text: "Small things that are easy to hit." },
  PageGrid: { title: "Page grid", text: "The grid under a document or an article." },
  Icons: { title: "Icons", text: "Hugeicons, each drawn at the size its container asks for." },
  WidgetExamples: {
    title: "More widgets",
    text: "Twenty-six more cards, made only of parts that are already here. Copy one and change the words.",
  },
  Screens: {
    title: "Sample screens",
    text: "Nine pages of a real system, put together from the parts. Nothing here is a component of its own.",
  },
  FieldStates: {
    title: "States and sizes",
    text: "Every control in every state, side by side. Most mistakes in a design system are in a state nobody looked at.",
  },
  SiteBento: { title: "Card frame", text: "White cards in one grey frame." },
  SiteQuotes: { title: "Quotes", text: "What people say, side by side." },
}

const descriptions = about as Record<string, { title?: string; text: string }>

// Every page that is a guide or has samples, before it has a place in the menu.
const found = new Map<string, Omit<PageInfo, "group">>()
for (const { id, title, lead, ...guide } of guides as (Guide & { id: string; title: string; lead: string })[])
  found.set(id, { id, address: addressOf(id), title, text: lead, demos: [], guide })
for (const { page, ...sample } of samples) {
  let entry = found.get(page)
  if (!entry) {
    const own = special[page]
    const path = fileOf(page)
    const known = path in files ? path : undefined
    const description = known ? descriptions[known] : undefined
    entry = {
      id: page,
      address: addressOf(page),
      file: known,
      title: own?.title ?? description?.title ?? sentence(kebab(page)),
      text: own?.text ?? description?.text,
      demos: [],
    }
    found.set(page, entry)
  }
  entry.demos.push({
    ...sample,
    get Component() {
      return loaded.get(sample.file)![sample.name]
    },
  })
}

interface MenuEntry {
  id: string
  address: string
  title: string
  icon?: IconSvgElement
}

/** The list of all components. It has no samples of its own. */
export const list: Omit<PageInfo, "group"> = {
  id: "Components",
  address: addressOf("Components"),
  title: "All components",
  text: "Everything by what people need it for. The same order as in the menu.",
  demos: [],
}
found.set(list.id, list)

const entryOf = (page: string): MenuEntry => {
  const known = found.get(page)
  if (!known) throw new Error(`src/gallery/menu.ts names a page "${page}", but there is none.`)
  return { id: known.id, address: known.address, title: known.title }
}

/** The sections of the menu with their pages, in the order people see them. */
export const menu: { title: string; entries: MenuEntry[] }[] = [
  ...Object.entries(system).map(([title, icons]) => ({
    title,
    entries: Object.entries(icons).map(([page, icon]) => ({ ...entryOf(page), icon })),
  })),
  ...Object.entries(components).map(([title, list]) => ({
    title,
    entries: list.map(entryOf).sort((a, b) => a.title.localeCompare(b.title)),
  })),
]

/** The pages in the order of the menu. */
export const pages: PageInfo[] = menu.flatMap(({ title, entries }) =>
  entries.map(({ id }) => ({ ...found.get(id)!, group: title }))
)

/** The page of a component by its file: `button`, `site/hero`. */
export const byFile = new Map(pages.flatMap((page) => (page.file ? [[page.file, page] as const] : [])))

const wrong = [...found.keys()].filter((id) => pages.filter((page) => page.id === id).length !== 1)
if (wrong.length) throw new Error(`Every page needs one place in src/gallery/menu.ts. Look at ${wrong.join(", ")}.`)
