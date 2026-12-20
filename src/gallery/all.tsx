import { Heading } from "@/components/ui/typography"
import { pages, type PageInfo } from "@/gallery/source"

/** Sections that are about the whole system. The rest of the menu are components. */
const about = new Set(["Getting started", "Foundations", "Guides"])

const groups = new Map<string, PageInfo[]>()
for (const page of pages) if (!about.has(page.group)) groups.set(page.group, [...(groups.get(page.group) ?? []), page])

const idOf = (group: string) => `all-${group.toLowerCase()}`
export const groupHeadings = [...groups.keys()].map((group) => ({ id: idOf(group), title: group }))

/** Every component with the sentence that says what it is for. */
export function All() {
  return [...groups].map(([group, entries]) => (
    <section key={group} aria-labelledby={idOf(group)} className="flex min-w-0 flex-col gap-3">
      <Heading as="h2" size="3" id={idOf(group)}>
        {group}
      </Heading>
      <ul className="-mx-3 grid gap-px sm:grid-cols-2">
        {entries.map((page) => (
          <li key={page.id}>
            <a
              href={page.address}
              className="flex h-full flex-col gap-0.5 rounded-xl px-3 py-2.5 focus-line transition-colors duration-quick hover:bg-row-hover"
            >
              <span className="text-sm font-medium">{page.title}</span>
              <span className="text-xs text-pretty text-muted-foreground">{page.text?.replaceAll("`", "")}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  ))
}
