import * as React from "react"
import { describe, expect, inject, test } from "vitest"
import { page, userEvent } from "vitest/browser"

import { ActionBar, ActionBarLayer, ActionBarSelection } from "@/components/ui/action-bar"
import { DataTable } from "@/components/ui/data-table"
import { Page, PageBody } from "@/components/ui/page"
import { DataTable_Groups, DataTable_Records } from "@/gallery/demos/data"
import { DataTable_Compact, DataTable_Editing, DataTable_Narrow, DataTable_Nested } from "@/gallery/demos/records"

import { focusIsOn, press, show, texts } from "../support/browser"

const cell = (name: string) => page.getByRole("gridcell", { name, exact: true }).first()
/** A click at the end of a cell. In the middle there can be a pill, and that one opens its list. */
const clickOn = (name: string) => {
  const { width, height } = cell(name).element().getBoundingClientRect()
  return userEvent.click(cell(name), {
    position: { x: inject("dir") === "rtl" ? 6 : width - 6, y: height / 2 },
  })
}
const row = (name: string) => page.getByRole("row", { name: new RegExp(name) })
/** The names of the rows. They are in the first column after the checkboxes. */
const rows = () => texts("[data-slot=data-table-row] > :nth-child(2)")
const chosen = () => document.querySelectorAll("[role=row][aria-selected=true]").length

describe("with the keyboard", () => {
  test("the cells are one stop for Tab, and the arrow keys move between them", async () => {
    await show(<DataTable_Records />)
    await clickOn("Mara Ellison")
    expect(document.querySelectorAll("[role=gridcell][tabindex='0']")).toHaveLength(1)
    await press("ArrowDown")
    await focusIsOn("Riverside School")
    await press("ArrowRight")
    await focusIsOn("Tomasz Reid")
    await press("End")
    await focusIsOn("€72")
    await press("Home", "ArrowRight", "ArrowRight", "ArrowUp", "ArrowUp")
    await focusIsOn("Halden Couriers")
    expect(document.querySelectorAll("[role=gridcell][tabindex='0']")).toHaveLength(1)
  })

  test("Space selects, Shift extends, ⌘A takes all, Escape lets go", async () => {
    await show(<DataTable_Records />)
    expect(chosen()).toBe(1)
    await clickOn("Riverside School")
    await press(" ")
    await expect.poll(chosen).toBe(2)
    await press("Shift+ArrowDown", "Shift+ArrowDown")
    await expect.poll(chosen).toBe(4)
    await press("ControlOrMeta+a")
    await expect.poll(chosen).toBeGreaterThan(8)
    await press("Escape")
    await expect.poll(chosen).toBe(0)
  })

  test("Enter edits a cell, Enter saves, Escape drops the change", async () => {
    await show(<DataTable_Records />)
    const field = page.getByRole("textbox", { name: "Order" })
    await clickOn("Mara Ellison")
    await press("ArrowLeft", "Enter")
    await expect.element(field).toHaveFocus()
    await userEvent.fill(field, "Two new tyres")
    await press("Enter")
    await focusIsOn(/^Two new tyres/)
    await press("Enter")
    await userEvent.fill(field, "Nothing")
    await press("Escape")
    await focusIsOn(/^Two new tyres/)
  })

  test("Enter opens the list of a pill, and after a choice the arrow keys go on from the cell", async () => {
    await show(<DataTable_Records />)
    await clickOn("Riverside School")
    await press("ArrowRight", "Enter")
    await expect.element(page.getByRole("option", { name: "Tomasz Reid" })).toHaveFocus()
    await press("ArrowDown", "Enter")
    await focusIsOn("Amara Okafor")
    await expect.element(page.getByRole("listbox")).not.toBeInTheDocument()
    await press("ArrowLeft")
    await focusIsOn("Riverside School")
  })

  test("copies what is in the cell, or the rows that are selected", async () => {
    await show(<DataTable_Records />)
    await clickOn("Riverside School")
    await press("Escape", "ControlOrMeta+c")
    await expect.poll(() => navigator.clipboard.readText()).toBe("Riverside School")
    await press(" ", "ControlOrMeta+c")
    await expect
      .poll(() => navigator.clipboard.readText())
      .toBe("Hydraulic brake bleed, front and rear\tRiverside School\tTomasz Reid\tTest ride\tToday\t€72")
  })
})

test("a heading sorts, says in which direction, and gives up after the third click", async () => {
  await show(<DataTable_Records />)
  const heading = page.getByRole("columnheader", { name: "Customer" })
  const before = rows()
  await expect.element(heading).toHaveAttribute("aria-sort", "none")
  await userEvent.click(heading)
  await expect.element(heading).toHaveAttribute("aria-sort", "ascending")
  const ascending = rows()
  expect(ascending).not.toEqual(before)
  await userEvent.click(heading)
  await expect.element(heading).toHaveAttribute("aria-sort", "descending")
  expect(rows()).not.toEqual(ascending)
  await userEvent.click(heading)
  await expect.poll(rows).toEqual(before)
})

test("a group folds and says so", async () => {
  await show(<DataTable_Groups />)
  const group = page.getByRole("gridcell", { name: /^Waiting/ })
  const before = rows().length
  await expect.element(group).toHaveAttribute("aria-expanded", "true")
  await userEvent.click(group)
  await expect.element(group).toHaveAttribute("aria-expanded", "false")
  await expect.poll(() => rows().length).toBe(before - 2)
  await press("Enter")
  await expect.element(group).toHaveAttribute("aria-expanded", "true")
})

test("rows inside rows open and close with the arrow keys", async () => {
  await show(<DataTable_Nested />)
  await expect.element(row("Wheel, rear")).toHaveAttribute("aria-level", "2")
  await clickOn("Yard")
  await press("ArrowLeft", "ArrowLeft")
  await expect.element(row("City bike")).toHaveAttribute("aria-expanded", "false")
  await expect.element(row("Wheel, rear")).not.toBeInTheDocument()
  await press("ArrowRight")
  await expect.element(row("Wheel, rear")).toBeVisible()
})

describe("a table people work in", () => {
  const order = () => rows().map((name) => name.split(" ")[0])

  test("Alt with an arrow key moves a row and keeps the focus on it", async () => {
    await show(<DataTable_Editing />)
    expect(order()).toEqual(["Full", "Replace", "Hydraulic", "Wheel", "Battery"])
    await clickOn("Mara Ellison")
    await press("Alt+ArrowDown")
    await expect.poll(order).toEqual(["Full", "Hydraulic", "Replace", "Wheel", "Battery"])
    await focusIsOn("Mara Ellison")
  })

  test("Alt with an arrow key changes the width of the column", async () => {
    await show(<DataTable_Editing />)
    const width = () => Math.round(cell("Mara Ellison").element().getBoundingClientRect().width)
    const before = width()
    await clickOn("Mara Ellison")
    await press("Alt+ArrowRight", "Alt+ArrowRight", "Alt+ArrowLeft")
    await expect.poll(width).toBe(before + 16)
  })

  test("the last line adds a row", async () => {
    await show(<DataTable_Editing />)
    await userEvent.click(page.getByRole("gridcell", { name: "New entry" }))
    await expect.poll(order).toContain("New")
  })

  test("a right click opens the menu of the row", async () => {
    await show(<DataTable_Editing />)
    await userEvent.click(cell("Mara Ellison"), { button: "right" })
    await userEvent.click(page.getByRole("menuitem", { name: "Delete" }))
    await expect.poll(order).toEqual(["Full", "Hydraulic", "Wheel", "Battery"])
  })
})

test("rows stand 1px apart, and the open record says so", async () => {
  await show(<DataTable_Compact />)
  const boxes = [...document.querySelectorAll("[data-slot=data-table-row]")].map((one) => one.getBoundingClientRect())
  expect(new Set(boxes.map((box) => box.height))).toEqual(new Set([32]))
  expect(boxes.slice(1).every((box, i) => box.top - boxes[i].bottom === 1)).toBe(true)
  await expect.element(row("Hydraulic")).toHaveAttribute("aria-current", "true")
  await userEvent.dblClick(cell("Child seat fitting"))
  await expect.element(row("Child seat")).toHaveAttribute("aria-current", "true")
  await expect.element(row("Hydraulic")).not.toHaveAttribute("aria-current")
})

test("says which columns have no room", async () => {
  await show(<DataTable_Narrow />)
  await expect.element(page.getByText("Not shown at this width: Customer, Mechanic, Stage")).toBeVisible()
})

/** A page with a fixed height, and a bar that opens over its end as soon as a row is ticked. */
function Orders() {
  const [selected, setSelected] = React.useState(new Set<string>())
  return (
    <div className="flex h-100 w-80">
      <Page>
        <PageBody layout="bounded">
          <DataTable
            label="Orders"
            rows={Array.from({ length: 40 }, (_, i) => i + 1)}
            rowId={String}
            columns={[
              { id: "order", header: "Order", cell: (order) => `Order ${order}`, footer: "40 orders" },
              { id: "due", header: "Due", from: 900, cell: () => "Today" },
            ]}
            selected={selected}
            onSelectedChange={setSelected}
          />
        </PageBody>
        <ActionBarLayer>
          <ActionBar open={selected.size > 0} label="Selected orders">
            <ActionBarSelection count={selected.size} onClear={() => setSelected(new Set())} />
          </ActionBar>
        </ActionBarLayer>
      </Page>
    </div>
  )
}

test("a bar over the end of the page covers neither the sums nor the row that was just ticked", async () => {
  await show(<Orders />)
  const bottom = (selector: string) => document.querySelector(selector)!.getBoundingClientRect().bottom
  const top = (selector: string) => document.querySelector(selector)!.getBoundingClientRect().top
  const body = bottom("[data-slot=page-body]")
  expect(bottom("[data-slot=data-table-omitted]")).toBeLessThanOrEqual(body)

  // The lowest row that is there as a whole.
  const sums = top("[data-slot=data-table-footer]")
  const lowest = [...document.querySelectorAll("[data-slot=data-table-row]")].findLast(
    (one) => one.getBoundingClientRect().bottom <= sums
  )!
  await userEvent.click(lowest.querySelector("[role=gridcell]")!)
  await expect.element(page.getByRole("toolbar", { name: "Selected orders" })).toBeVisible()

  const bar = top("[data-slot=action-bar]")
  await expect.poll(() => bottom("[data-slot=data-table-omitted]")).toBeLessThan(bar)
  expect(bottom("[data-slot=data-table-footer]")).toBeLessThanOrEqual(top("[data-slot=data-table-omitted]"))
  await expect
    .poll(() => document.activeElement!.getBoundingClientRect().bottom)
    .toBeLessThanOrEqual(top("[data-slot=data-table-footer]"))

  await press("ControlOrMeta+End")
  await focusIsOn("Order 40")
  expect(document.activeElement!.getBoundingClientRect().bottom).toBeLessThanOrEqual(
    top("[data-slot=data-table-footer]")
  )
})
