import * as React from "react"
import { DirectionProvider } from "@/components/direction-provider"
import {
  ArrowExpand01Icon,
  ArrowLeft01Icon,
  ArrowLeftRightIcon,
  ArrowRight01Icon,
  ComputerIcon,
  Moon02Icon,
  RulerIcon,
  Search01Icon,
  SourceCodeIcon,
  Sun03Icon,
} from "@hugeicons/core-free-icons"

import { useTheme } from "@/components/theme-provider"
import { AppShell } from "@/components/ui/app-shell"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandItemValue,
  CommandList,
} from "@/components/ui/command"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Icon } from "@/components/ui/icon"
import { Kbd } from "@/components/ui/kbd"
import { Link } from "@/components/ui/link"
import { Page, PageBody, PageHeader } from "@/components/ui/page"
import { Segment, SegmentItem } from "@/components/ui/segment"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuIcon,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { Toaster } from "@/components/ui/sonner"
import { TableOfContents } from "@/components/ui/table-of-contents"
import { Toggle } from "@/components/ui/toggle"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Heading, Text } from "@/components/ui/typography"
import { All, groupHeadings } from "@/gallery/all"
import { Mark, name } from "@/gallery/brand"
import { Code } from "@/gallery/code"
import { Examples, isTile } from "@/gallery/examples"
import { Guide } from "@/gallery/guide"
import { Inspect } from "@/gallery/inspect"
import { GitHubButton } from "@/gallery/marks"
import { headingsOf, Reference, TokenUse } from "@/gallery/reference"
import { go, hasReturned, useLinks, usePath } from "@/gallery/route"
import { kebab } from "@/gallery/samples"
import { Sentence } from "@/gallery/sentence"
import {
  byFile,
  codeOf,
  docs,
  files,
  list,
  load,
  menu,
  pages,
  sourceOf,
  type Demo,
  type PageInfo,
} from "@/gallery/source"
import { cn } from "@/lib/utils"

/** A sample on a page of its own, without the documentation around it. Only parts of a website have one. */
const fullAddress = (page: PageInfo, demo: Demo) => `${page.address}/${kebab(demo.id)}`

const byAddress = new Map(pages.map((page) => [page.address, page]))
const alone = new Map(
  pages
    .filter((page) => page.group === "Website")
    .flatMap((page) => page.demos.map((demo) => [fullAddress(page, demo), { page, demo }]))
)
const isPage = (address: string) => byAddress.has(address) || alone.has(address)

/** Every address there is, with its page. With a `demo` it is only that sample. */
export const addresses: { address: string; page: PageInfo; demo?: Demo }[] = [
  ...pages.map((page) => ({ address: page.address, page })),
  ...[...alone].map(([address, shown]) => ({ address, ...shown })),
]

/** The page as text, next to it: /docs/button.md. The first one has the name of its guide. */
export const markdownOf = (page: PageInfo) =>
  page.file || page.guide ? `/docs/${page.file ?? kebab(page.id)}.md` : undefined

/** Brings what a page shows. It can be drawn afterwards. */
export async function prepare(address: string) {
  const page = byAddress.get(address) ?? alone.get(address)?.page
  if (page) await load(page)
}

/** How far the list fades out at the top and at the bottom, in pixels. A row that matters is never in there. */
const FADE = 40

/**
 * All pages by section. The list always shows the open page: in the middle if it was out of sight, else it only moves as
 * far as it has to.
 */
function Menu({ open, onPick }: { open?: string; onPick: () => void }) {
  const id = React.useId()
  const list = React.useRef<HTMLDivElement>(null)
  React.useLayoutEffect(() => {
    const box = list.current!
    const row = box.querySelector("[aria-current=page]")?.getBoundingClientRect()
    if (!row) return
    const { top, bottom } = box.getBoundingClientRect()
    if (row.bottom < top || row.top > bottom) box.scrollTop += (row.top + row.bottom - top - bottom) / 2
    else box.scrollTop += Math.min(0, row.top - top - FADE) + Math.max(0, row.bottom - bottom + FADE)
  }, [open])
  return (
    <SidebarContent ref={list}>
      {menu.map(({ title, entries }, i) => (
        <SidebarGroup key={title}>
          <SidebarGroupLabel id={`${id}-${i}`}>{title}</SidebarGroupLabel>
          <SidebarMenu aria-labelledby={`${id}-${i}`}>
            {entries.map((entry) => (
              <SidebarMenuItem key={entry.id}>
                <SidebarMenuButton active={open === entry.id} render={<a href={entry.address} />} onClick={onPick}>
                  {entry.icon && (
                    <SidebarMenuIcon>
                      <Icon icon={entry.icon} />
                    </SidebarMenuIcon>
                  )}
                  <span>{entry.title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      ))}
    </SidebarContent>
  )
}

function Navigation({ open, onSearch }: { open?: string; onSearch: () => void }) {
  const { sheet, setFolded } = useSidebar()
  // On a tablet the samples need the width more than the list of pages does.
  React.useLayoutEffect(() => {
    const tablet = window.matchMedia("(width < 64rem)")
    const follow = () => setFolded(tablet.matches)
    follow()
    tablet.addEventListener("change", follow)
    return () => tablet.removeEventListener("change", follow)
  }, [setFolded])
  const close = () => sheet?.setOpen(false)
  return (
    <Sidebar label="Documentation">
      <SidebarHeader>
        <SidebarMenuButton variant="title" render={<a href="/" />}>
          <Mark />
          <span>{name}</span>
        </SidebarMenuButton>
      </SidebarHeader>
      <SidebarGroup className="pb-3 not-first:pt-1">
        <SidebarMenuButton variant="outline" className="text-muted-foreground" onClick={onSearch}>
          <SidebarMenuIcon>
            <Icon icon={Search01Icon} />
          </SidebarMenuIcon>
          <span>Search</span>
          <Kbd variant="ghost" className="ms-auto">
            ⌘K
          </Kbd>
        </SidebarMenuButton>
      </SidebarGroup>
      <Menu open={open} onPick={close} />
    </Sidebar>
  )
}

/** Names before descriptions. Every word typed has to be in there, so "date" does not find "Icon". */
function rank(_id: string, search: string, [title = "", text = ""]: string[] = []) {
  const name = title.toLowerCase()
  const words = search.toLowerCase().split(/\s+/).filter(Boolean)
  if (name.startsWith(words.join(" "))) return 1
  if (words.every((word) => name.includes(word))) return 0.8
  return words.every((word) => `${name} ${text.toLowerCase()}`.includes(word)) ? 0.3 : 0
}

/** What a page can also be found by: its description and the names of its samples. */
const words = (page: PageInfo) => [page.text, ...page.demos.flatMap((demo) => [demo.title, demo.text])].join(" ")

function Palette({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const jump = (address: string) => {
    onOpenChange(false)
    go(address)
  }
  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title="Search" description="Find a component" filter={rank}>
      <CommandInput placeholder="Find a component…" />
      <CommandList>
        <CommandEmpty title="Nothing by that name" />
        {menu.map((section) => (
          <CommandGroup key={section.title} heading={section.title}>
            {section.entries.map(({ id, title, address }) => {
              const page = byAddress.get(address)!
              return (
                <CommandItem key={id} value={id} keywords={[title, words(page)]} onSelect={() => jump(address)}>
                  {title}
                  {page.demos.length > 1 && <CommandItemValue>{page.demos.length} samples</CommandItemValue>}
                </CommandItem>
              )
            })}
          </CommandGroup>
        ))}
      </CommandList>
    </CommandDialog>
  )
}

/** The direction goes on the page for CSS and into the provider for the arrow keys. An app needs both. */
function useDirection() {
  const [direction, setDirection] = React.useState<"ltr" | "rtl">(() =>
    typeof document !== "undefined" && document.documentElement.dir === "rtl" ? "rtl" : "ltr"
  )
  React.useLayoutEffect(() => {
    document.documentElement.dir = direction
  }, [direction])
  return [direction, setDirection] as const
}

function ThemeSwitch() {
  const { theme, setTheme } = useTheme()
  return (
    <Segment
      variant="outline"
      size="sm"
      aria-label="Theme"
      value={theme}
      onValueChange={(value) => setTheme(value as typeof theme)}
    >
      <SegmentItem value="light" aria-label="Light">
        <Icon icon={Sun03Icon} />
      </SegmentItem>
      <SegmentItem value="dark" aria-label="Dark">
        <Icon icon={Moon02Icon} />
      </SegmentItem>
      <SegmentItem value="system" aria-label="Like the system">
        <Icon icon={ComputerIcon} />
      </SegmentItem>
    </Segment>
  )
}

/**
 * Website blocks follow the width of the window. Next to the sidebar there can be less room than that. Then the block
 * keeps the width that belongs to the window and is shown a little smaller.
 */
function Stage({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = React.useState(1)
  React.useLayoutEffect(() => {
    const box = ref.current!
    const fit = () => {
      const least = [1024, 768, 640].find((width) => window.innerWidth >= width) ?? 0
      setZoom(Math.min(1, box.clientWidth / least))
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(box)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={ref}>
      <div style={{ zoom }}>{children}</div>
    </div>
  )
}

function Sample({
  id,
  demo,
  inspect,
  plain,
  full,
}: {
  id: string
  demo: Demo
  inspect: boolean
  plain: boolean
  full?: string
}) {
  const [code, setCode] = React.useState<string | null>(null)
  return (
    <section aria-labelledby={id} className="flex min-w-0 flex-col gap-3">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <Heading as="h2" size="3" id={id}>
            {demo.title}
          </Heading>
          {demo.text && (
            <Text tone="muted" className="max-w-2xl text-pretty">
              <Sentence>{demo.text}</Sentence>
            </Text>
          )}
        </div>
        <div className="-mb-1 flex shrink-0 gap-1">
          {full && (
            <Button variant="muted" size="sm" render={<a href={full} />}>
              <Icon data-icon="inline-start" icon={ArrowExpand01Icon} />
              Full size
            </Button>
          )}
          {!plain && (
            <Button
              variant="muted"
              size="sm"
              aria-expanded={code !== null}
              onClick={() => (code === null ? void codeOf(demo).then(setCode) : setCode(null))}
            >
              <Icon data-icon="inline-start" icon={SourceCodeIcon} />
              Code
            </Button>
          )}
        </div>
      </div>
      <div
        data-gallery-demo={demo.id}
        className={
          full
            ? "min-w-0 overflow-clip rounded-3xl border"
            : plain
              ? "min-w-0"
              : // A sample that is a window has a frame of its own. A card is no window.
                "min-w-0 rounded-3xl not-has-[>*>*>.rounded-3xl:is(:not([data-slot]),[data-slot=app-shell],[data-slot=event-calendar],[data-slot=workflow-canvas])]:border not-has-[>*>*>.rounded-3xl:is(:not([data-slot]),[data-slot=app-shell],[data-slot=event-calendar],[data-slot=workflow-canvas])]:p-4 sm:not-has-[>*>*>.rounded-3xl:is(:not([data-slot]),[data-slot=app-shell],[data-slot=event-calendar],[data-slot=workflow-canvas])]:p-8"
        }
      >
        <Inspect on={inspect}>
          {full ? (
            <Stage>
              <demo.Component />
            </Stage>
          ) : (
            <demo.Component />
          )}
        </Inspect>
      </div>
      {code !== null && <Code>{code}</Code>}
    </section>
  )
}

function ComponentPage({
  page,
  inspect,
  scroller,
}: {
  page: PageInfo
  inspect: boolean
  scroller: React.RefObject<HTMLElement | null>
}) {
  const [source, setSource] = React.useState<string | null>(null)
  const written = page.file ? docs[page.file] : undefined
  const colour = page.id === "Colour"
  const headings = [
    ...(page.guide?.headings ?? []),
    ...(page.id === list.id ? groupHeadings : []),
    ...page.demos.map((demo) => ({ id: demo.name, title: demo.title })),
    ...(colour ? [{ id: "Colour-use", title: "Who uses which" }] : []),
    ...(written ? headingsOf(page.id, written) : []),
  ]
  const file = page.file ? files[page.file] : undefined
  const parts = file?.parts.filter((part) => byFile.has(part) && byFile.get(part) !== page) ?? []
  const index = pages.indexOf(page)
  const [before, after] = [pages[index - 1], pages[index + 1]]
  const website = page.group === "Website"
  // Small pieces in a grid of their own. They need the whole width.
  const tiles = page.demos.filter(isTile)
  // The same page as text, for agents and for whoever likes that better.
  const markdown = (
    <Link variant="quiet" href={markdownOf(page)}>
      Read it as Markdown
    </Link>
  )
  const article = (
    <article
      className={cn(
        "flex w-full min-w-0 flex-col gap-12",
        !website && (tiles.length ? "max-w-7xl gap-8" : "max-w-4xl")
      )}
    >
      <header className="flex flex-col gap-1">
        <Heading as="h1" size="1">
          {page.title}
        </Heading>
        {page.text && (
          <Text tone="muted" className="max-w-2xl text-pretty">
            <Sentence>{page.text}</Sentence>
          </Text>
        )}
        {page.file && (
          <Text size="xs" tone="subtle" className="mt-2">
            <span className="font-mono">{page.file.includes("/") ? page.file : `ui/${page.file}`}.tsx</span>
            {file?.base && ", behaviour from Base UI"}
            {parts.length > 0 && (
              <>
                , built with{" "}
                {parts.map((part, i) => (
                  <React.Fragment key={part}>
                    {i > 0 && ", "}
                    <Link variant="quiet" href={byFile.get(part)!.address}>
                      {byFile.get(part)!.title}
                    </Link>
                  </React.Fragment>
                ))}
              </>
            )}
            {". "}
            {markdown}
          </Text>
        )}
        {page.guide && (
          <Text size="xs" tone="subtle" className="mt-2">
            {markdown}
          </Text>
        )}
      </header>
      {page.guide && <Guide pieces={page.guide.pieces} />}
      {page.id === list.id && <All />}
      {tiles.length > 0 && (
        <>
          <Examples demos={tiles} inspect={inspect} />
          <div className="-mb-2 pt-8">
            <Heading as="h2" size="2">
              Whole screens
            </Heading>
            <Text tone="muted" className="max-w-2xl text-pretty">
              Nine pages of a real system, put together from the same parts.
            </Text>
          </div>
        </>
      )}
      {page.demos
        .filter((demo) => !isTile(demo))
        .map((demo) => (
          <Sample
            key={demo.id}
            id={demo.name}
            demo={demo}
            inspect={inspect}
            plain={page.group === "Foundations"}
            full={website ? fullAddress(page, demo) : undefined}
          />
        ))}
      {colour && <TokenUse id="Colour-use" />}
      {written && <Reference id={page.id} docs={written} />}
      {page.file && page.group !== "Foundations" && (
        <section className="flex flex-col items-start gap-3">
          <Button
            variant="outline"
            size="sm"
            aria-expanded={source !== null}
            onClick={() => (source === null ? void sourceOf(page.file!).then(setSource) : setSource(null))}
          >
            <Icon data-icon="inline-start" icon={SourceCodeIcon} />
            {source === null ? "Show the component" : "Hide the component"}
          </Button>
          {source !== null && <Code>{source}</Code>}
        </section>
      )}
      <nav aria-label="Pages" className="flex justify-between gap-4 border-t border-border pt-4">
        {before ? (
          <Button variant="muted" size="sm" render={<a href={before.address} />}>
            <Icon flip data-icon="inline-start" icon={ArrowLeft01Icon} />
            {before.title}
          </Button>
        ) : (
          <span />
        )}
        {after && (
          <Button variant="muted" size="sm" render={<a href={after.address} />}>
            {after.title}
            <Icon flip data-icon="inline-end" icon={ArrowRight01Icon} />
          </Button>
        )}
      </nav>
    </article>
  )
  if (website) return article
  return (
    <div className="flex justify-center gap-8">
      {article}
      {headings.length > 3 && !tiles.length && (
        <TableOfContents
          className="sticky top-0 hidden max-h-[calc(100dvh-8rem)] w-48 shrink-0 self-start overflow-y-auto @min-[70rem]:flex"
          entries={headings}
          root={scroller}
        />
      )}
    </div>
  )
}

function NotFound() {
  return (
    <Empty className="min-h-96">
      <EmptyHeader>
        <EmptyTitle>There is no such page</EmptyTitle>
        <EmptyDescription>It may have another name by now.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" render={<a href={list.address} />}>
          See all components
        </Button>
      </EmptyContent>
    </Empty>
  )
}

/** `at` is the address of the page when a script writes it into a file. A browser knows where it is. */
export function Gallery({ at = "/docs" }: { at?: string }) {
  const path = usePath(at, prepare)
  useLinks(isPage)
  const page = byAddress.get(path)
  const full = alone.get(path)
  const [search, setSearch] = React.useState(false)
  const [inspect, setInspect] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const [direction, setDirection] = useDirection()
  const body = React.useRef<HTMLDivElement>(null)
  const places = React.useRef(new Map<string, number>())

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return
      event.preventDefault()
      setSearch((open) => !open)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  // A new page starts at the top or at the heading in its address. Who goes back finds it where they left it.
  React.useLayoutEffect(() => {
    document.title = `${(page ?? full?.page)?.title ?? "Not found"} · ${name}`
    const heading = document.getElementById(decodeURIComponent(location.hash.slice(1)))
    if (heading) heading.scrollIntoView()
    else body.current?.scrollTo(0, hasReturned() ? (places.current.get(path) ?? 0) : 0)
  }, [path, page, full])

  if (full)
    return (
      <TooltipProvider>
        <main className="bg-background pb-24">
          <full.demo.Component />
        </main>
        <Button
          variant="outline"
          className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 shadow-floating"
          render={<a href={full.page.address} />}
        >
          <Icon flip data-icon="inline-start" icon={ArrowLeft01Icon} />
          Back
        </Button>
      </TooltipProvider>
    )

  return (
    <DirectionProvider direction={direction}>
      <TooltipProvider>
        <AppShell width="15rem" sidebar={<Navigation open={page?.id} onSearch={() => setSearch(true)} />}>
          <Page>
            <PageHeader
              scrolled={scrolled}
              actions={
                <div className="flex items-center gap-2 pe-1">
                  {page && page.demos.length > 0 && (
                    <Toggle size="sm" pressed={inspect} onPressedChange={setInspect}>
                      <Icon data-icon="inline-start" icon={RulerIcon} />
                      Inspect
                    </Toggle>
                  )}
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <Toggle
                          size="sm"
                          aria-label="Right to left"
                          pressed={direction === "rtl"}
                          onPressedChange={(pressed) => setDirection(pressed ? "rtl" : "ltr")}
                        />
                      }
                    >
                      <Icon icon={ArrowLeftRightIcon} />
                    </TooltipTrigger>
                    <TooltipContent>Right to left</TooltipContent>
                  </Tooltip>
                  <ThemeSwitch />
                  <GitHubButton className="max-sm:hidden" />
                </div>
              }
            >
              <SidebarTrigger />
              <Breadcrumb>
                <BreadcrumbList>
                  {page && (
                    <>
                      <BreadcrumbItem className="max-sm:hidden">{page.group}</BreadcrumbItem>
                      <BreadcrumbSeparator className="max-sm:hidden" />
                    </>
                  )}
                  <BreadcrumbItem>
                    <BreadcrumbPage>{page?.title ?? "Not found"}</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </PageHeader>
            <PageBody
              ref={body}
              onScroll={({ currentTarget: { scrollTop } }) => {
                setScrolled(scrollTop > 0)
                places.current.set(path, scrollTop)
              }}
              className="@container p-4 pb-24 sm:p-8 sm:pb-24"
            >
              {page ? <ComponentPage key={page.id} page={page} inspect={inspect} scroller={body} /> : <NotFound />}
            </PageBody>
          </Page>
        </AppShell>
        <Palette open={search} onOpenChange={setSearch} />
        <Toaster />
      </TooltipProvider>
    </DirectionProvider>
  )
}
