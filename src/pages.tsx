// Every page of the website as HTML. scripts/build-site.mjs writes each into a file of its own.
import { renderToString } from "react-dom/server"

import { name } from "@/gallery/brand"
import { addresses, markdownOf, prepare } from "@/gallery/gallery"
import { app as documentation } from "@/gallery/start"
import { app as landing } from "@/landing/start"

export { name, website } from "@/gallery/brand"

export interface Page {
  address: string
  title: string
  description: string
  /** Where the same page is as text. */
  markdown?: string
  /** Not for search engines. */
  hidden?: boolean
  /** The files in src/ that it starts with. The browser can ask for them early. */
  modules: string[]
  draw: () => Promise<string>
}

const plain = (text = "") => text.replaceAll("`", "")

export const pages: Page[] = [
  {
    address: "/",
    title: `${name} · The design system for complex systems`,
    description:
      "Minimal and opinionated React components for software that people work in all day. In light and dark, on Base UI and Tailwind CSS 4, with documentation that agents can read.",
    modules: ["src/landing/start.tsx"],
    draw: async () => renderToString(landing),
  },
  ...addresses.map(({ address, page, demo }) => ({
    address,
    title: `${page.title} · ${name}`,
    description: plain(page.text) + (page.file ? " A React component with samples, props and rules." : ""),
    markdown: demo ? undefined : markdownOf(page),
    hidden: demo !== undefined,
    modules: [
      "src/gallery/start.tsx",
      ...new Set((demo ? [demo] : page.demos).map(({ file }) => `src/gallery/demos/${file}.tsx`)),
    ],
    draw: async () => {
      await prepare(address)
      return renderToString(documentation(address))
    },
  })),
  {
    address: "/404",
    title: `Not found · ${name}`,
    description: "There is no such page.",
    hidden: true,
    modules: ["src/gallery/start.tsx"],
    draw: async () => renderToString(documentation("/404")),
  },
]
