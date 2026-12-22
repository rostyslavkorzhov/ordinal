import * as React from "react"
import { afterEach, describe, expect, test, vi } from "vitest"
import { page, userEvent } from "vitest/browser"

import { ActionBar, ActionBarFold, ActionBarLayer, ActionBarSelection } from "@/components/ui/action-bar"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Page, PageBody } from "@/components/ui/page"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ViewTabs, type ViewTabsProps } from "@/components/ui/view-menu"
import { ViewToolbar, ViewToolbarActions } from "@/components/ui/view-toolbar"
import { Segment_Sizes } from "@/gallery/demos/actions"
import { DataTable_Long } from "@/gallery/demos/data"
import { Sidebar_Pages } from "@/gallery/demos/details"
import { Table_Selection, Tabs_More } from "@/gallery/demos/options"
import { Kanban_Board } from "@/gallery/demos/patterns"
import {
  DataTable_Editing,
  DataTable_Empty,
  Sortable_List,
  Sortable_Row,
  ViewMenu_Display,
  ViewMenu_Tabs,
} from "@/gallery/demos/records"

import { drag, focusIsOn, press, settled, show, texts } from "../support/browser"

afterEach(() => page.viewport(1280, 900))

/** A browser draws every fixed box on a layer of its own. Hundreds of them use up its memory, and parts of the page stay blank. */
test.each([
  ["a long table", DataTable_Long],
  ["a table with pills", DataTable_Editing],
  ["a plain table", Table_Selection],
  ["a board", Kanban_Board],
  ["a segment", Segment_Sizes],
])("the hidden inputs of %s stay in their row and take no layer of their own", async (_, Sample) => {
  await show(<Sample />)
  const inputs = [...document.querySelectorAll("input[aria-hidden=true]")]
  expect(inputs.length).toBeGreaterThan(0)
  for (const input of inputs) {
    expect(getComputedStyle(input).position).toBe("absolute")
    const row = input.closest("[role=row], tr, [data-slot=kanban-card], [data-slot=segment]")!.getBoundingClientRect()
    const place = input.getBoundingClientRect()
    expect(place.top).toBeGreaterThanOrEqual(row.top)
    expect(place.bottom).toBeLessThanOrEqual(row.bottom)
  }
})

test("on the way through a page, the focus is never under the bar that floats over its end", async () => {
  await show(
    <div className="flex h-80 w-80">
      <Page>
        <PageBody layout="list">
          {Array.from({ length: 20 }, (_, i) => (
            <Button key={i} variant="ghost">{`Order ${i + 1}`}</Button>
          ))}
        </PageBody>
        <ActionBarLayer>
          <ActionBar label="Selected orders">
            <ActionBarSelection count={3} onClear={() => {}} />
          </ActionBar>
        </ActionBarLayer>
      </Page>
    </div>
  )
  const bar = page.getByRole("toolbar").element().getBoundingClientRect().top
  for (let i = 1; i <= 20; i++) {
    await press("Tab")
    await focusIsOn(`Order ${i}`)
    expect(document.activeElement!.getBoundingClientRect().bottom).toBeLessThanOrEqual(bar)
  }
})

describe("what has no room moves into a menu", () => {
  const actions = ["Assign", "Change date", "Print labels", "Export", "Delete"]
  const bar = (onSelect: (name: string) => void, width: number) => (
    <div style={{ width }}>
      <ActionBar label="Selected orders">
        <ActionBarSelection count={3} onClear={() => {}} />
        <ActionBarFold actions={actions.map((label) => ({ label, onSelect: () => onSelect(label) }))} />
      </ActionBar>
    </div>
  )

  test("in an action bar", async () => {
    const onSelect = vi.fn()
    const screen = await show(bar(onSelect, 900))
    await expect.poll(() => texts("[data-slot=action-bar-button]")).toEqual(actions)
    await screen.rerender(bar(onSelect, 380))
    await expect.poll(() => texts("[data-slot=action-bar-button]").length).toBeLessThan(5)
    await userEvent.click(page.getByRole("button", { name: "More actions" }))
    await userEvent.click(page.getByRole("menuitem", { name: "Delete" }))
    expect(onSelect).toHaveBeenLastCalledWith("Delete")
  })

  test("but only when there is no room, whatever the words measure", async () => {
    const words = "Assign Move Delete Export Print Share Close Archive Merge Split Rename Copy".split(" ")
    const sets = words.map((_, i) => [0, 1, 2].map((step) => words[(i + step * 5) % words.length]))
    await show(
      sets.map((labels) => (
        <div key={labels.join()} className="w-225">
          <ActionBar label={labels.join()}>
            <ActionBarFold actions={labels.map((label) => ({ label, shortcut: label[0] }))} />
          </ActionBar>
        </div>
      ))
    )
    expect(texts("[data-slot=action-bar-button]")).toEqual(sets.flat().map((label) => label + label[0]))
  })

  test("with the keys people can press instead", async () => {
    await show(
      <div className="w-60">
        <ActionBar label="Selected orders">
          <ActionBarFold
            actions={[
              { label: "Assign to somebody", shortcut: "A" },
              { label: "Move to a stage", shortcut: "M" },
            ]}
          />
        </ActionBar>
      </div>
    )
    await userEvent.click(page.getByRole("button", { name: "More actions" }))
    await expect.element(page.getByRole("menuitem", { name: /^Move to a stage/ })).toHaveTextContent("Move to a stageM")
  })

  test("in a row of tabs, where the chosen one always stays", async () => {
    await page.viewport(420, 700)
    await show(<Tabs_More />)
    const tabs = () => texts("[role=tab]")
    await expect.poll(() => tabs().length).toBeLessThan(8)
    await userEvent.click(page.getByRole("button", { name: /More/ }))
    await userEvent.click(page.getByRole("menuitem", { name: /Settings/ }))
    await settled()
    await expect.element(page.getByRole("tab", { name: /Settings/ })).toHaveAttribute("aria-selected", "true")
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(420)
  })

  test("also when the tabs come from a server component", async () => {
    // From there a component arrives as something that is still to be loaded.
    const Sent = React.lazy(async () => ({ default: TabsTrigger }))
    await page.viewport(320, 700)
    await show(
      <React.Suspense>
        <Tabs defaultValue="Bikes">
          <TabsList aria-label="Sections">
            {["Overview", "Orders", "Bikes", "Invoices", "Messages", "Files"].map((name) => (
              <Sent key={name} value={name}>
                {name}
              </Sent>
            ))}
          </TabsList>
        </Tabs>
      </React.Suspense>
    )
    await expect.element(page.getByRole("button", { name: /More/ })).toBeVisible()
    await expect.element(page.getByRole("tab", { name: "Bikes" })).toBeVisible()
  })

  const sections = (names: string[], ref?: React.Ref<HTMLDivElement>) => (
    <Tabs defaultValue={names[0]}>
      <TabsList ref={ref} aria-label="Sections">
        {names.map((name) => (
          <TabsTrigger key={name} value={name}>
            {name}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )

  test("and can be chosen there, also when a project has a ref of its own on the row", async () => {
    const ref = React.createRef<HTMLDivElement>()
    const names = ["Overview", "Orders", "Bikes", "Invoices", "Messages", "Files"]
    await show(<div className="w-80">{sections(names, ref)}</div>)
    await userEvent.click(page.getByRole("button", { name: "More" }))
    await userEvent.click(page.getByRole("menuitem", { name: "Files" }))
    await expect.element(page.getByRole("tab", { name: "Files" })).toHaveAttribute("aria-selected", "true")
    expect(ref.current).toBe(page.getByRole("tablist").element())
  })

  test("but not in a dialog, only because it is still growing when it opens", async () => {
    const tabs = ["Open", "Due", "Late", "Done"]
    const views = ["All", "Mine", "New"]
    await show(
      <Dialog open>
        <DialogContent>
          <DialogTitle>Orders</DialogTitle>
          {sections(tabs)}
          <ViewTabs views={views.map((label) => ({ value: label, label }))} value="All" onValueChange={() => {}} />
        </DialogContent>
      </Dialog>
    )
    await settled()
    expect(texts("[role=tab]")).toEqual([...tabs, ...views])
  })

  test("and not for a moment, where a row was hidden until now", async () => {
    const tabs = ["Open", "Due", "Late", "Done"]
    await show(
      <div hidden data-testid="panel">
        {sections(tabs)}
      </div>
    )
    const panel = page.getByTestId("panel").element() as HTMLElement
    await settled()
    panel.hidden = false
    await new Promise((done) => requestAnimationFrame(done))
    expect(texts("[role=tab]")).toEqual(tabs)
  })
})

test("the arrow keys move through a toolbar, text fields keep theirs", async () => {
  await show(
    <ViewToolbar aria-label="Orders">
      <Button>Filter</Button>
      <input aria-label="Search" />
      <ViewToolbarActions>
        <Button disabled>Share</Button>
        <Button>New</Button>
      </ViewToolbarActions>
    </ViewToolbar>
  )
  await press("Tab", "ArrowRight")
  await focusIsOn("Search")
  await press("ArrowRight")
  await focusIsOn("Search")
  await press("Tab")
  await focusIsOn("New")
  await press("ArrowRight")
  await focusIsOn("Filter")
  await press("End")
  await focusIsOn("New")
})

describe("a list people put in order", () => {
  const steps = () => texts("[data-slot=sortable-item]").map((text) => text.replace(/^\d+ ?/, "").split(" ")[0])

  test("with the keyboard: Space lifts, arrows move, Space drops", async () => {
    await show(<Sortable_List />)
    expect(steps()).toEqual(["Look", "Wash", "Set", "Ride", "Write"])
    await press("Tab", " ", "ArrowDown", "ArrowDown", " ")
    await expect.poll(steps).toEqual(["Wash", "Set", "Look", "Ride", "Write"])
    await focusIsOn(/Look the bike over/)
  })

  test("Escape puts it back", async () => {
    await show(<Sortable_List />)
    await press("Tab", " ", "ArrowDown", "ArrowDown", "Escape")
    await settled()
    await expect.poll(steps).toEqual(["Look", "Wash", "Set", "Ride", "Write"])
  })

  test("with the mouse", async () => {
    await show(<Sortable_List />)
    await drag(document.querySelector("[data-slot=sortable-item-handle]")!, [0, 80])
    await expect.poll(steps).toEqual(["Wash", "Set", "Look", "Ride", "Write"])
  })
})

test("a page in the sidebar shows the pages below it without opening itself", async () => {
  await show(<Sidebar_Pages />)
  const row = (name: string) => page.getByRole("button", { name, exact: true })
  const toggle = row("Pages in Handbook")
  const seen = (name: string) =>
    getComputedStyle(row(name).element().querySelector("[data-slot=sidebar-menu-icon]")!).opacity
  await expect.element(toggle).toHaveAttribute("aria-expanded", "true")
  // The icon of a row makes room for its own arrow only, not while the pointer is on a row inside it.
  await userEvent.hover(row("The first ten minutes"))
  await settled()
  expect([seen("Handbook"), seen("Brakes")]).toEqual(["1", "1"])
  await userEvent.hover(row("Handbook"))
  await settled()
  expect([seen("Handbook"), seen("Brakes")]).toEqual(["0", "1"])
  await userEvent.click(toggle)
  await expect.element(row("Brakes")).not.toBeInTheDocument()
  await expect.element(row("Handbook")).not.toHaveAttribute("aria-current")
  await press("Enter")
  await expect.element(row("Brakes")).toHaveAttribute("aria-current", "page")
})

describe.each(["ltr", "rtl"] as const)("a row people put in order, %s", (dir) => {
  const states = () => texts("[data-slot=sortable-item]")
  const [on, sign] = dir === "rtl" ? ["ArrowLeft", -1] : ["ArrowRight", 1]
  const row = (
    <div dir={dir}>
      <Sortable_Row />
    </div>
  )

  test("with the keyboard", async () => {
    await show(row)
    expect(states()).toEqual(["Waiting", "In progress", "Test ride", "Ready"])
    await press("Tab", " ", on, on, " ")
    await expect.poll(states).toEqual(["In progress", "Test ride", "Waiting", "Ready"])
    await focusIsOn("Reorder Waiting")
  })

  test("with the mouse", async () => {
    await show(row)
    await drag(document.querySelector("[data-slot=sortable-item-handle]")!, [sign * 130, 0])
    await expect.poll(states).toEqual(["In progress", "Waiting", "Test ride", "Ready"])
  })
})

test("columns are hidden with the eye, and the first one stays", async () => {
  await show(<ViewMenu_Display />)
  const shown = page.getByRole("group", { name: "Shown" })
  const hidden = page.getByRole("group", { name: "Hidden" })
  await expect.element(page.getByRole("button", { name: "Hide Order" })).toBeDisabled()
  await userEvent.click(page.getByRole("button", { name: "Hide Customer" }))
  await expect.element(hidden).toMatchTextContent(/Customer/)
  await userEvent.click(page.getByRole("button", { name: "Hide all" }))
  await expect.element(shown).toMatchTextContent(/Order/)
  await expect.element(shown).not.toMatchTextContent(/Due/)
  await userEvent.click(page.getByRole("button", { name: "Show all" }))
  await expect.element(shown).toMatchTextContent(/Place/)
})

describe("saved views", () => {
  const open = () => page.getByRole("tab", { selected: true })
  const rename = async () => {
    await userEvent.click(open())
    await userEvent.click(page.getByRole("menuitem", { name: "Rename view" }))
    await expect.element(page.getByRole("textbox", { name: /name/i })).toHaveFocus()
  }

  test("the open one has a menu. Enter saves a new name, Escape keeps the old one", async () => {
    await show(<ViewMenu_Tabs />)
    await rename()
    await userEvent.keyboard("{ControlOrMeta>}a{/ControlOrMeta}Open orders{Enter}")
    await expect.element(open()).toMatchTextContent(/Open orders/)
    await focusIsOn(/^Open orders/)
    await rename()
    await userEvent.keyboard("Something else{Escape}")
    await expect.element(open()).toMatchTextContent(/Open orders/)
  })

  test("the panel for a new name has room around the field, and between the field and its label", async () => {
    await show(<ViewMenu_Tabs />)
    await rename()
    await settled()
    const [panel, label, field] = ["popover-content", "label", "input-group"].map((slot) =>
      document.querySelector(`[data-slot=${slot}]`)!.getBoundingClientRect()
    )
    const around = [field.left - panel.left, panel.right - field.right, panel.bottom - field.bottom]
    expect(Math.round(panel.width)).toBe(240)
    expect([label.top - panel.top, ...around].map(Math.round)).toEqual([4, 4, 4, 4])
    expect(Math.round(field.top - label.bottom)).toBe(8)
  })

  test("the others are in a list with a search, and each has the same menu", async () => {
    await show(<ViewMenu_Tabs />)
    await userEvent.click(page.getByRole("button", { name: /more$/ }))
    const rows = () => texts("[data-slot=view-menu-row]").length
    await expect.poll(rows).toBe(7)
    await userEvent.fill(page.getByRole("searchbox", { name: "Search for a view" }), "school")
    await expect.poll(rows).toBe(1)
    await userEvent.click(page.getByRole("button", { name: "Options for Riverside School" }))
    await userEvent.click(page.getByRole("menuitem", { name: "Delete view" }))
    await expect.poll(rows).toBe(0)
  })

  test("the open one can be deleted, and the others stay where they were", async () => {
    await show(<ViewMenu_Tabs />)
    const tabs = () => texts("[role=tab]")
    await expect.poll(tabs).toHaveLength(3)
    const before = tabs()
    // The last one of all: its place in the list goes with it.
    await userEvent.click(page.getByRole("button", { name: /more$/ }))
    await userEvent.click(page.getByRole("button", { name: "Done this month", exact: true }))
    await expect.element(open()).toMatchTextContent(/Done this month/)
    await userEvent.click(open())
    await userEvent.click(page.getByRole("menuitem", { name: "Delete view" }))
    await expect.element(open()).toMatchTextContent(/^Open/)
    await expect.poll(tabs).toEqual(before)
  })
})

/** How many pixels the pill is off the open tab. */
const pillOff = () => {
  const [tab, pill] = ["[role=tab][aria-selected=true]", "[data-slot=tabs-indicator]"].map((one) =>
    document.querySelector(one)!.getBoundingClientRect()
  )
  return Math.max(Math.abs(pill.left - tab.left), Math.abs(pill.right - tab.right))
}

describe("the names of saved views", () => {
  const views = ["Open", "Due today", "Mine", "Cargo bikes"].map((label) => ({ value: label, label }))
  // With the arrow that opens the list and the plus. They are only seen under the pointer, but they always need room.
  const row = (props: Partial<ViewTabsProps>, width = "w-150") => (
    <div data-testid="box" className={width}>
      <ViewTabs
        views={views}
        value="Open"
        onValueChange={() => {}}
        onReorder={() => {}}
        onCreate={() => {}}
        {...props}
      />
    </div>
  )
  /** A panel that opens with a button. What is in it waits there, hidden, or is only added then. */
  function Panel({ waits = true, children }: { waits?: boolean; children: React.ReactNode }) {
    const [open, setOpen] = React.useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Show</Button>
        <div hidden={!open}>{(open || waits) && children}</div>
      </>
    )
  }
  const tabs = () => texts("[role=tab]")
  const cut = () =>
    [...document.querySelectorAll<HTMLElement>("[role=tab] .truncate")]
      .filter((name) => name.scrollWidth > name.clientWidth + 1)
      .map((name) => name.textContent)

  test.each([2, 3, 4])("all %i are complete while there is room, and the pill lies on the open one", async (count) => {
    await show(row({ views: views.slice(0, count) }))
    await expect.poll(tabs).toHaveLength(count)
    await expect.poll(cut).toEqual([])
    await settled()
    expect(pillOff()).toBeLessThan(0.5)
  })

  test.each(["ltr", "rtl"])("without room they move into the list, and the row comes to rest, %s", async (dir) => {
    await show(row({ dir }))
    const box = page.getByTestId("box").element() as HTMLElement
    // How many different rows the next drawings show. One that cannot decide folds and unfolds without end.
    const different = async () => {
      const seen = new Set<string>()
      for (let i = 0; i < 4; i++) {
        await new Promise((done) => requestAnimationFrame(done))
        seen.add(tabs().join())
      }
      return seen.size
    }
    for (let width = 400; width >= 130; width -= 15) {
      box.style.width = `${width}px`
      await settled()
      await expect.poll(different, { message: `${width}px` }).toBe(1)
      if (tabs().length > 1) expect(cut(), `${width}px`).toEqual([])
    }
    expect(tabs()).toEqual(["Open"])
  })

  test.each([
    ["was hidden and has room", true, "w-150", ["Open", "Due today", "Mine", "Cargo bikes"]],
    ["was hidden and has no room", true, "w-60", ["Open", "Cargo bikes"]],
    ["is new and has no room", false, "w-60", ["Open", "Cargo bikes"]],
  ])("stand still from the first moment, when the row %s", async (_, waits, width, names) => {
    await show(<Panel waits={waits}>{row({ value: "Cargo bikes" }, width)}</Panel>)
    await settled()
    const button = page.getByRole("button", { name: "Show" }).element() as HTMLElement
    button.click()
    // In every drawing, because a name that is cut and a pill that slides are right again within a quarter of a second.
    for (let i = 1; i <= 10; i++) {
      await new Promise((done) => requestAnimationFrame(() => setTimeout(done)))
      expect([tabs(), cut()], `drawing ${i}`).toEqual([names, []])
      expect(pillOff(), `drawing ${i}`).toBeLessThan(0.5)
    }
  })

  test("show up next to a table that is measured, too, and the browser has no mistake to report", async () => {
    const mistake = vi.fn()
    await show(
      <Panel>
        <DataTable_Empty />
        {row({})}
      </Panel>
    )
    await settled()
    window.addEventListener("error", mistake)
    await userEvent.click(page.getByRole("button", { name: "Show" }))
    await expect.poll(tabs).toHaveLength(4)
    await settled()
    window.removeEventListener("error", mistake)
    expect(mistake).not.toHaveBeenCalled()
  })

  test("get the room they need when one is changed or moved", async () => {
    function Changing() {
      const [now, setNow] = React.useState(views)
      return (
        <>
          {row({ views: now, max: 2 })}
          <Button onClick={() => setNow(([first, ...rest]) => [first, ...rest.reverse()])}>Move</Button>
          <Button
            onClick={() =>
              setNow(([first, second, ...rest]) => [first, { ...second, label: "Due before Friday" }, ...rest])
            }
          >
            Rename
          </Button>
        </>
      )
    }
    await show(<Changing />)
    await expect.poll(tabs).toEqual(["Open", "Due today"])
    // The row looks a second time right after it has been drawn, and that would hide what it does not notice later.
    await settled()
    await userEvent.click(page.getByRole("button", { name: "Move" }))
    await expect.poll(tabs).toEqual(["Open", "Cargo bikes"])
    await expect.poll(cut).toEqual([])
    await userEvent.click(page.getByRole("button", { name: "Rename" }))
    await expect.poll(tabs).toEqual(["Open", "Due before Friday"])
    await expect.poll(cut).toEqual([])
  })
})

test.each(["ltr", "rtl"])("the pill stays on its tab while the row gets shorter, %s", async (dir) => {
  function Shorter() {
    const [names, setNames] = React.useState(["Open", "Due today", "Mine", "Cargo bikes", "Late"])
    return (
      <div dir={dir} data-testid="box" className="w-150">
        <Tabs value="Due today">
          <TabsList>
            {names.map((name) => (
              <TabsTrigger key={name} value={name}>
                {name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <Button onClick={() => setNames(names.slice(0, -1))}>Shorter</Button>
      </div>
    )
  }
  await show(<Shorter />)
  const tabs = () => texts("[role=tab]")
  await expect.poll(tabs).toHaveLength(5)
  await settled()
  // In every drawing, because it would slide away and back within a quarter of a second.
  const stays = async () => {
    for (let i = 0; i < 10; i++) {
      await new Promise((done) => requestAnimationFrame(done))
      expect(pillOff(), `drawing ${i + 1}`).toBeLessThan(0.5)
    }
  }
  const button = page.getByRole("button", { name: "Shorter" }).element() as HTMLElement
  button.click()
  await stays()
  expect(tabs()).toEqual(["Open", "Due today", "Mine", "Cargo bikes"])
  const box = page.getByTestId("box").element() as HTMLElement
  box.style.width = "230px"
  await stays()
  await expect.poll(tabs).toEqual(["Open", "Due today"])
})

test("a press does not move a button away from where it was placed", async () => {
  const onClick = vi.fn()
  await show(
    <div style={{ position: "relative", height: 120 }}>
      <Button className="absolute top-1/2 -translate-y-1/2" onClick={onClick}>
        Next
      </Button>
    </div>
  )
  const button = page.getByRole("button", { name: "Next" }).element()
  const before = button.getBoundingClientRect().top
  const moved: number[] = []
  const look = () => {
    if (!button.matches(":active")) return
    moved.push(button.getBoundingClientRect().top - before)
    requestAnimationFrame(look)
  }
  button.addEventListener("pointerdown", () => requestAnimationFrame(look))
  await userEvent.click(button, { delay: 300 })
  expect(Math.round(Math.max(...moved))).toBe(1)
  expect(Math.round(Math.min(...moved))).toBe(0)
  expect(onClick).toHaveBeenCalledOnce()
})
