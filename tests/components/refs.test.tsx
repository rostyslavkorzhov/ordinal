import * as React from "react"
import { describe, expect, test, vi } from "vitest"
import { page, userEvent } from "vitest/browser"

import { AppShellAside } from "@/components/ui/app-shell"
import { Calendar, CalendarDayButton } from "@/components/ui/calendar"
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { ClearableInput } from "@/components/ui/input"
import { InspectorDrillPanel } from "@/components/ui/inspector"
import { Board, KanbanCard, KanbanColumn, KanbanColumnContent } from "@/components/ui/kanban"
import { Popover, PopoverContent, PopoverSubview, PopoverTrigger } from "@/components/ui/popover"
import {
  Questionnaire,
  QuestionnaireDescription,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireProgress,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"
import { Sortable, SortableHandle, SortableItem } from "@/components/ui/sortable"
import { TruncatedText } from "@/components/ui/tooltip"
import { Tree } from "@/components/ui/tree"

import { focusIsOn, press, show, texts } from "../support/browser"

// These parts need their own element. A project may want the same one, to scroll to it or to measure it. Then both have
// it, and the part goes on as always. Tabs and segments are in the tests for rows and fields.
describe("a project has a ref of its own on", () => {
  let element: HTMLElement | null = null
  const ref = (one: HTMLElement | null) => {
    element = one
  }
  /** The name of the element the project was given. */
  const held = () => element?.dataset.slot

  test("a tree, and the arrow keys still move", async () => {
    const files = [
      { id: "manuals", label: "Manuals" },
      { id: "prices", label: "Price list 2026" },
    ]
    await show(<Tree ref={ref} label="Workshop" nodes={files} />)
    await press("Tab", "ArrowDown")
    await focusIsOn("Price list 2026")
    expect(held()).toBe("tree")
  })

  test("a list, and it can still be put in order", async () => {
    function Steps() {
      const [steps, setSteps] = React.useState(["Look", "Wash"])
      return (
        <Sortable ref={ref} items={steps} onReorder={setSteps} aria-label="Steps">
          {steps.map((step) => (
            <SortableItem key={step} value={step} label={step}>
              <SortableHandle />
              {step}
            </SortableItem>
          ))}
        </Sortable>
      )
    }
    await show(<Steps />)
    await press("Tab", " ", "ArrowDown", " ")
    await expect.poll(() => texts("[data-slot=sortable-item]")).toEqual(["Wash", "Look"])
    expect(held()).toBe("sortable")
  })

  test("a board, which stays the same one when its cards may be moved later", async () => {
    const onMove = vi.fn()
    function Plan() {
      const [open, setOpen] = React.useState(false)
      return (
        <>
          <button onClick={() => setOpen(true)}>Change the plan</button>
          <Board ref={ref} onMove={open ? onMove : undefined}>
            <KanbanColumn value="waiting" aria-label="Waiting">
              <KanbanColumnContent>
                <KanbanCard value="WO-1040" aria-label="Child seat fitting" />
              </KanbanColumnContent>
            </KanbanColumn>
            <KanbanColumn value="ready" aria-label="Ready">
              <KanbanColumnContent />
            </KanbanColumn>
          </Board>
        </>
      )
    }
    await show(<Plan />)
    const before = element
    expect(held()).toBe("board")
    await userEvent.click(page.getByRole("button", { name: "Change the plan" }))
    page.getByRole("group", { name: "Child seat fitting" }).element().focus()
    await press(" ", "ArrowRight", " ")
    expect(onMove).toHaveBeenCalledWith("WO-1040", expect.objectContaining({ column: "ready" }))
    expect(element).toBe(before)
  })

  test("a field with a cross, and the cursor is still in it once it is empty", async () => {
    function Customer() {
      const [name, setName] = React.useState("Halden Couriers")
      return <ClearableInput ref={ref} value={name} onValueChange={setName} aria-label="Customer" />
    }
    await show(<Customer />)
    await userEvent.click(page.getByRole("button", { name: "Clear" }))
    await expect.element(page.getByRole("textbox", { name: "Customer" })).toHaveValue("")
    await focusIsOn("Customer")
    expect(held()).toBe("input")
  })

  test("a long list of choices, and its edge still fades where it goes on", async () => {
    const stands = Array.from({ length: 40 }, (_, i) => `Stand ${i + 1}`)
    await show(
      <Combobox items={stands} defaultOpen>
        <ComboboxInput aria-label="Stand" />
        <ComboboxContent>
          <ComboboxList ref={ref}>
            {(one: string) => (
              <ComboboxItem key={one} value={one}>
                {one}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    )
    await expect.poll(() => element?.hasAttribute("data-overflow-y-end")).toBe(true)
    expect(held()).toBe("combobox-list")
  })

  test("the days of a calendar, and the arrow keys still go from one to the next", async () => {
    const Day = (props: React.ComponentProps<typeof CalendarDayButton>) => <CalendarDayButton {...props} ref={ref} />
    const day = new Date(2026, 8, 18)
    await show(<Calendar mode="single" selected={day} defaultMonth={day} components={{ DayButton: Day }} />)
    page.getByRole("button", { name: "Friday, September 18, 2026, selected" }).element().focus()
    await press("ArrowRight")
    await focusIsOn("Saturday, September 19, 2026")
    expect(held()).toBe("button")
  })

  test("a question and the text below it, and they are still counted and read out", async () => {
    const below = React.createRef<HTMLParagraphElement>()
    await show(
      <Questionnaire>
        <QuestionnaireProgress />
        <QuestionnaireItem ref={ref} name="bikes">
          <QuestionnaireTitle>How many bikes?</QuestionnaireTitle>
          <QuestionnaireDescription ref={below}>The spare ones count, too.</QuestionnaireDescription>
          <QuestionnaireInput aria-label="Bikes" />
        </QuestionnaireItem>
        <QuestionnaireItem name="day">
          <QuestionnaireTitle>Which day?</QuestionnaireTitle>
          <QuestionnaireInput aria-label="Day" />
        </QuestionnaireItem>
      </Questionnaire>
    )
    await expect.element(page.getByText("Question 1 of 2")).toBeVisible()
    await expect
      .element(page.getByRole("group", { name: "How many bikes?" }))
      .toHaveAccessibleDescription("The spare ones count, too.")
    expect(held()).toBe("questionnaire-item")
    expect(below.current?.dataset.slot).toBe("questionnaire-description")
  })

  test("a deeper level of the settings, and it still opens and leads back", async () => {
    function Settings() {
      const [open, setOpen] = React.useState(false)
      return (
        <div className="relative h-60">
          <button onClick={() => setOpen(true)}>Reminder</button>
          {open && <InspectorDrillPanel ref={ref} title="Reminder" onBack={() => setOpen(false)} />}
        </div>
      )
    }
    await show(<Settings />)
    await userEvent.click(page.getByRole("button", { name: "Reminder" }))
    await focusIsOn("Back")
    expect(held()).toBe("inspector-drill-panel")
    await press("Escape")
    await focusIsOn("Reminder")
  })

  test("a second view in a popover, and it still opens and leads back", async () => {
    function Order() {
      const [open, setOpen] = React.useState(false)
      return (
        <Popover defaultOpen>
          <PopoverTrigger>Order</PopoverTrigger>
          <PopoverContent aria-label="Order">
            <button onClick={() => setOpen(true)}>Mechanic</button>
            {open && (
              <PopoverSubview ref={ref} onBack={() => setOpen(false)}>
                <button>Tomasz Reid</button>
              </PopoverSubview>
            )}
          </PopoverContent>
        </Popover>
      )
    }
    await show(<Order />)
    await userEvent.click(page.getByRole("button", { name: "Mechanic" }))
    await focusIsOn("Tomasz Reid")
    expect(held()).toBe("popover-subview")
    await press("ArrowLeft")
    await focusIsOn("Mechanic")
  })

  test("a page at the side, and Escape still closes it", async () => {
    const onOpenChange = vi.fn()
    await show(
      <div className="flex h-60">
        <AppShellAside ref={ref} onOpenChange={onOpenChange} aria-label="WO-1040">
          <button>Print</button>
        </AppShellAside>
      </div>
    )
    page.getByRole("button", { name: "Print" }).element().focus()
    await press("Escape")
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(held()).toBe("app-shell-aside-surface")
  })

  test("a text without room, and the pointer still brings up all of it", async () => {
    const long = "Hydraulic brake bleed, front and rear"
    await show(
      <div className="w-40">
        <TruncatedText ref={ref}>{long}</TruncatedText>
      </div>
    )
    await userEvent.hover(page.getByText(long))
    await expect.poll(() => document.querySelector("[data-slot=tooltip-content]")?.textContent).toBe(long)
    expect(held()).toBe("truncated-text")
  })
})
