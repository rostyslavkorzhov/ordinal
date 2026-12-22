import * as React from "react"
import { afterEach, describe, expect, test } from "vitest"
import { page, userEvent } from "vitest/browser"

import { SiteCompare } from "@/components/site/compare"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Inspector, InspectorRow } from "@/components/ui/inspector"
import { Sheet, SheetBody, SheetContent, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { AppShell_Aside } from "@/gallery/demos/patterns"
import { Dialog_Form, AlertDialog_Delete } from "@/gallery/demos/overlays"
import { Grip_Edge } from "@/gallery/demos/layout"
import { Tree_Files } from "@/gallery/demos/navigation"
import { Inspector_Drill } from "@/gallery/demos/records"

import { drag, focusIsOn, press, settled, show } from "../support/browser"

afterEach(() => page.viewport(1280, 900))

describe("the edge of a panel", () => {
  const grip = page.getByRole("separator", { name: "Width of the list" })
  const width = () => Number(grip.element().getAttribute("aria-valuenow"))

  test("follows the arrow keys, Home and End, and goes back with a double click", async () => {
    await show(<Grip_Edge />)
    await press("Tab")
    await expect.element(grip).toHaveFocus()
    await press("ArrowRight")
    await expect.poll(width).toBe(236)
    await press("ArrowLeft", "ArrowLeft")
    await expect.poll(width).toBe(204)
    await press("End")
    await expect.poll(width).toBe(360)
    await press("Home")
    await expect.poll(width).toBe(140)
    await userEvent.dblClick(grip)
    await expect.poll(width).toBe(220)
  })

  test("follows the pointer and stops at its limits", async () => {
    await show(<Grip_Edge />)
    await drag(grip.element(), [60, 0])
    await expect.poll(width).toBe(280)
    await drag(grip.element(), [400, 0])
    await expect.poll(width).toBe(360)
  })
})

describe("a record beside the list", () => {
  const record = page.getByRole("complementary")
  const edge = page.getByRole("separator", { name: "Width of the side page" })
  const width = () => Math.round(record.element().getBoundingClientRect().width)

  test("Escape closes it and the focus goes back to the row", async () => {
    await show(<AppShell_Aside />)
    const row = page.getByRole("button", { name: "Hydraulic brake bleed, front and rear" })
    await userEvent.click(row)
    await expect.element(page.getByRole("complementary", { name: "WO-1040" })).toBeVisible()
    await expect.element(row).toHaveAttribute("aria-current", "true")
    page.getByRole("button", { name: "Close the order" }).element().focus()
    await press("Escape")
    await settled()
    await expect.element(record).not.toBeInTheDocument()
    await focusIsOn("Hydraulic brake bleed, front and rear")
  })

  test("its edge moves with the keyboard and the pointer", async () => {
    await show(<AppShell_Aside />)
    const before = width()
    edge.element().focus()
    await press("ArrowLeft")
    await settled()
    await expect.poll(width).toBe(before + 16)
    await drag(edge.element(), [-60, 0])
    await settled()
    await expect.poll(width).toBe(before + 76)
  })

  test("the sidebar folds before the page gets too narrow", async () => {
    await page.viewport(900, 800)
    await show(<AppShell_Aside />)
    const sidebar = () => Math.round(document.querySelector("[data-slot=sidebar]")!.getBoundingClientRect().width)
    const open = sidebar()
    edge.element().focus()
    await press("End")
    await settled()
    await expect.poll(sidebar).toBeLessThan(open)
  })
})

test("before and after are compared with the arrow keys", async () => {
  await show(<SiteCompare before={<div />} after={<div />} beforeLabel="Day" afterLabel="Night" />)
  const slider = page.getByRole("slider", { name: "Day or Night" })
  const value = () => slider.element().getAttribute("aria-valuenow") ?? (slider.element() as HTMLInputElement).value
  await press("Tab", "ArrowRight")
  await expect.poll(value).not.toBe("50")
  await press("Home")
  await expect.poll(value).toBe("0")
  await press("End")
  await expect.poll(value).toBe("100")
})

describe("a dialog", () => {
  test("keeps the focus inside, closes with Escape and gives the focus back", async () => {
    await show(<Dialog_Form />)
    await press("Tab", "Enter")
    await settled()
    const dialog = page.getByRole("dialog")
    await expect.element(dialog).toHaveAccessibleName()
    for (let step = 0; step < 8; step++) {
      await press("Tab")
      expect(dialog.element().contains(document.activeElement)).toBe(true)
    }
    await press("Escape")
    await settled()
    await expect.element(dialog).not.toBeInTheDocument()
    expect(document.activeElement?.tagName).toBe("BUTTON")
  })

  test("sends its form with Enter", async () => {
    await show(<Dialog_Form />)
    await press("Tab", "Enter")
    await settled()
    await userEvent.fill(page.getByRole("textbox", { name: "Name" }), "Halden Couriers")
    await press("Enter")
    await settled()
    await expect.element(page.getByRole("dialog")).not.toBeInTheDocument()
  })

  test("a question does not close by accident", async () => {
    await show(<AlertDialog_Delete />)
    await press("Tab", "Enter")
    await settled()
    const question = page.getByRole("alertdialog")
    await expect.element(question).toBeVisible()
    document.elementFromPoint(5, 5)!.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }))
    ;(document.elementFromPoint(5, 5) as HTMLElement).click()
    await settled()
    await expect.element(question).toBeVisible()
    await userEvent.click(page.getByRole("button", { name: /Cancel|Keep/ }))
    await settled()
    await expect.element(question).not.toBeInTheDocument()
  })
})

describe("a form around the parts keeps their distances", () => {
  const fields = (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="name">Name</FieldLabel>
        <Input id="name" />
      </Field>
    </FieldGroup>
  )
  const send = <Button type="submit">Save</Button>
  type Wrap = React.ElementType<{ children: React.ReactNode }>
  const surfaces: Record<string, (Wrap: Wrap) => React.ReactNode> = {
    dialog: (Wrap) => (
      <Dialog open>
        <DialogContent>
          <Wrap>
            <DialogHeader>
              <DialogTitle>New customer</DialogTitle>
            </DialogHeader>
            {fields}
            <DialogFooter>{send}</DialogFooter>
          </Wrap>
        </DialogContent>
      </Dialog>
    ),
    sheet: (Wrap) => (
      <Sheet open>
        <SheetContent>
          <Wrap>
            <SheetHeader>
              <SheetTitle>New customer</SheetTitle>
            </SheetHeader>
            <SheetBody>{fields}</SheetBody>
            <SheetFooter>{send}</SheetFooter>
          </Wrap>
        </SheetContent>
      </Sheet>
    ),
    card: (Wrap) => (
      <Card>
        <Wrap>
          <CardHeader>
            <CardTitle>New customer</CardTitle>
          </CardHeader>
          <CardContent>{fields}</CardContent>
          <CardFooter>{send}</CardFooter>
        </Wrap>
      </Card>
    ),
  }
  const places = () =>
    [...document.querySelectorAll("header, footer, [data-slot$=header], [data-slot$=footer], input, button")].map(
      (one) => {
        const { x, y, width, height } = one.getBoundingClientRect()
        return [one.getAttribute("data-slot"), x, y, width, height]
      }
    )

  test.each(Object.keys(surfaces))("%s", async (name) => {
    const bare = await show(surfaces[name](React.Fragment))
    await settled()
    const expected = places()
    expect(expected.length).toBeGreaterThan(3)
    await bare.unmount()
    await show(surfaces[name]("form"))
    await settled()
    expect(document.querySelector("form")).not.toBeNull()
    expect(places()).toEqual(expected)
  })
})

test("a settings panel opens a level deeper, and leads back to its row with nothing lost", async () => {
  await show(<Inspector_Drill />)
  const title = page.getByRole("textbox", { name: "Title" })
  await userEvent.fill(title, "Small service")
  await userEvent.click(page.getByRole("button", { name: "Reminder One day before, by email" }))
  const panel = page.getByRole("group", { name: "Reminder" })
  await expect.element(panel).toBeVisible()
  expect(document.getElementById("drill-title")!.checkVisibility()).toBe(false)
  await focusIsOn("Back to the order")
  await press("Escape")
  await expect.element(panel).not.toBeInTheDocument()
  await expect.element(title).toHaveValue("Small service")
  await focusIsOn("One day before, by email")
})

test.each([
  [undefined, 84],
  ["7rem", 112],
])("the labels of an inspector stand in a column that can be set from outside, %s", async (width, pixels) => {
  await show(
    <div className="w-80" style={{ "--inspector-label": width } as React.CSSProperties}>
      <Inspector>
        <InspectorRow label="Colour of the frame">Blue</InspectorRow>
      </Inspector>
    </div>
  )
  const row = document.querySelector("[data-slot=inspector-row]")!
  expect(getComputedStyle(row).gridTemplateColumns).toMatch(new RegExp(`^${pixels}px `))
})

test("a tree opens, closes and moves with the arrow keys", async () => {
  await show(<Tree_Files />)
  const item = () => document.activeElement as HTMLElement
  await press("Tab")
  expect(item().getAttribute("role")).toBe("treeitem")
  // It starts on the chosen file, two levels down.
  while (!item().hasAttribute("aria-expanded")) await press("ArrowLeft")
  const first = item()
  if (first.getAttribute("aria-expanded") !== "true") await press("ArrowRight")
  expect(first.getAttribute("aria-expanded")).toBe("true")
  await press("ArrowRight")
  expect(item()).not.toBe(first)
  expect(Number(item().getAttribute("aria-level"))).toBe(Number(first.getAttribute("aria-level")) + 1)
  await press("ArrowLeft")
  expect(item()).toBe(first)
  await press("ArrowLeft")
  await expect.poll(() => first.getAttribute("aria-expanded")).toBe("false")
})
