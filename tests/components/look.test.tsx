import { describe, expect, test } from "vitest"
import { page } from "vitest/browser"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Chip, ChipLabel } from "@/components/ui/chip"
import { ChoiceCard } from "@/components/ui/choice-card"
import { Combobox, ComboboxChips, ComboboxChipsInput, ComboboxInput } from "@/components/ui/combobox"
import { DataTable, type DataTableColumn } from "@/components/ui/data-table"
import { Input } from "@/components/ui/input"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { NumberField } from "@/components/ui/number-field"
import { PromptInput } from "@/components/ui/prompt-input"
import {
  Questionnaire,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { StageRing } from "@/components/ui/stage-ring"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import { TimePicker } from "@/components/ui/time-picker"
import { Toggle } from "@/components/ui/toggle"
import { Item_Variants } from "@/gallery/demos/data"
import { Alert_Kinds } from "@/gallery/demos/feedback"
import { Card_Anatomy } from "@/gallery/demos/layout"
import { EventCalendar_Year } from "@/gallery/demos/planning"
import { Item_Status } from "@/gallery/demos/records"

import { press, settled, show } from "../support/browser"

const ground = (element: Element) => getComputedStyle(element).backgroundColor
/** The ends are half circles. A squircle has a larger number for the same corner, so the number alone does not say it. */
const round = (element: HTMLElement) => {
  const style = getComputedStyle(element)
  const circle = /^(?:|round|superellipse\(1\))$/.test(style.getPropertyValue("corner-top-left-shape"))
  return circle && parseFloat(style.borderTopLeftRadius) >= element.offsetHeight / 2
}

test("the ring of a stage waits, runs and is done, and only speaks when it stands alone", async () => {
  const { container } = await show(
    <>
      <StageRing value={0} />
      <StageRing value={1} />
      <StageRing value={3} label="Ready" />
    </>
  )
  const rings = [...container.querySelectorAll("[data-slot=stage-ring]")]
  expect(rings.map((ring) => ring.getAttribute("data-state"))).toEqual(["waiting", "running", "done"])
  expect(rings.map((ring) => ring.getAttribute("aria-hidden"))).toEqual(["true", "true", null])
  await expect.element(page.getByRole("img", { name: "Ready" })).toBeVisible()
})

test("the edge of the focus lies at the part, with the glow around it, unless the part says otherwise", async () => {
  await show(
    <>
      <a href="#orders" className="focus-glow">
        Orders
      </a>
      <a href="#parts" className="focus-glow -outline-offset-1">
        Parts
      </a>
    </>
  )
  const edge = async () => {
    await press("Tab")
    const { outlineWidth, outlineOffset, boxShadow } = getComputedStyle(document.activeElement!)
    return [outlineWidth, outlineOffset, boxShadow.includes("0px 0px 0px 3px")]
  }
  expect(await edge()).toEqual(["1px", "0px", true])
  expect(await edge()).toEqual(["1px", "-1px", true])
})

test("a value that can be changed is a pill, a button is not", async () => {
  await show(
    <>
      <Chip>
        <ChipLabel>Halden Couriers</ChipLabel>
      </Chip>
      <Select defaultValue="Today">
        <SelectTrigger variant="pill" aria-label="Due">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Today">Today</SelectItem>
          <SelectItem value="Tomorrow">Tomorrow</SelectItem>
        </SelectContent>
      </Select>
      <Button>Save</Button>
    </>
  )
  const pill = page.getByRole("combobox", { name: "Due" }).element() as HTMLElement
  const chip = document.querySelector<HTMLElement>("[data-slot=chip]")!
  const button = page.getByRole("button", { name: "Save" }).element() as HTMLElement
  expect(round(pill)).toBe(true)
  expect(round(chip)).toBe(true)
  expect(round(button)).toBe(false)
  expect(pill.offsetHeight).toBe(chip.offsetHeight)
  await press("Tab", "Enter")
  await settled()
  await press("ArrowDown", "Enter")
  await expect.element(page.getByRole("combobox", { name: "Due" })).toHaveTextContent("Tomorrow")
})

describe.each(["light", "dark"])("fields that are switched off, %s", (theme) => {
  /** How much is left of it after everything around it. */
  const strength = (element: Element | null): number =>
    element && element !== document.body
      ? Number(getComputedStyle(element).opacity) * strength(element.parentElement)
      : 1
  const nothing = () => {}

  test("lie on the same grey and are pale once", async () => {
    const { container } = await show(
      <div className={theme}>
        <Input disabled aria-label="Input" defaultValue="Mara" />
        <Textarea disabled aria-label="Text" defaultValue="Mara" />
        <NumberField disabled aria-label="Number" defaultValue={4} />
        <NativeSelect disabled aria-label="Native">
          <NativeSelectOption>Mill Lane</NativeSelectOption>
        </NativeSelect>
        <Select disabled defaultValue="mill" items={{ mill: "Mill Lane" }}>
          <SelectTrigger aria-label="Select">
            <SelectValue />
          </SelectTrigger>
        </Select>
        <Combobox items={["Mill Lane"]}>
          <ComboboxInput disabled aria-label="Search" />
        </Combobox>
        <Combobox items={["Mill Lane"]} multiple disabled>
          <ComboboxChips>
            <ComboboxChipsInput aria-label="Chips" />
          </ComboboxChips>
        </Combobox>
        <TimePicker disabled aria-label="Time" value="09:30" onValueChange={nothing} />
        <InputOTP disabled maxLength={1} aria-label="Code" value="4" onChange={nothing}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
          </InputOTPGroup>
        </InputOTP>
        <PromptInput disabled label="Ask" value="Which?" onValueChange={nothing} onSubmit={nothing} />
      </div>
    )
    const fields = [
      "input",
      "textarea",
      "number-stepper",
      "native-select",
      "select-trigger",
      "input-group",
      "combobox-chips",
      "time-picker",
      "input-otp-slot",
      "prompt-input",
    ]
    const all = fields.flatMap((slot) => [...container.querySelectorAll(`[data-slot=${slot}]`)])
    expect(all).toHaveLength(fields.length)
    expect([...new Set(all.map(ground))]).toHaveLength(1)
    const inside = [
      ...container.querySelectorAll("button, svg, input:not([aria-hidden], [data-slot=input-otp]), textarea"),
    ]
    const twice = inside.filter((element) => element.checkVisibility() && strength(element) !== 0.5)
    expect(twice.map((element) => `${element.outerHTML.slice(0, 120)} ${strength(element)}`)).toEqual([])
  })
})

describe.each(["light", "dark"])("a state, %s", (theme) => {
  test("shows in the ground of the part", async () => {
    const { container } = await show(
      <div className={theme}>
        <Button variant="outline">Menu</Button>
        <Button variant="outline" aria-expanded="true">
          Menu
        </Button>
        <Toggle variant="outline">Bold</Toggle>
        <Toggle variant="outline" defaultPressed>
          Bold
        </Toggle>
        <ChoiceCard title="Wash it" control={<Checkbox />} />
        <ChoiceCard title="Wash it" control={<Checkbox defaultChecked />} />
        <Questionnaire>
          <QuestionnaireItem name="wishes" multiple>
            <QuestionnaireTitle>Anything else?</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="lights">Check the lights</QuestionnaireChoice>
              <QuestionnaireChoice value="wash" defaultChecked>
                Wash it
              </QuestionnaireChoice>
            </QuestionnaireChoices>
          </QuestionnaireItem>
        </Questionnaire>
      </div>
    )
    for (const slot of ["button", "toggle", "choice-card", "questionnaire-choice", "checkbox"]) {
      const [off, on] = container.querySelectorAll(`[data-slot=${slot}]`)
      expect(ground(on), slot).not.toBe(ground(off))
    }
  })
})

describe("a part that stays light on a dark page", () => {
  const sample = (
    <>
      <p data-testid="page" className="bg-background text-foreground">
        On the page
      </p>
      <div className="light">
        <p data-testid="paper" className="bg-background text-foreground dark:bg-popover">
          On paper
        </p>
        <span data-testid="label" className="hue-green bg-hue-soft text-hue-soft-foreground">
          Ready
        </span>
      </div>
    </>
  )
  const looks = () =>
    ["paper", "label"].map((id) => {
      const { backgroundColor, color } = getComputedStyle(page.getByTestId(id).element())
      return `${color} on ${backgroundColor}`
    })

  test("has the colours of a light page", async () => {
    await show(sample)
    const light = looks()
    document.documentElement.className = "dark"
    expect(looks()).toEqual(light)
    expect(ground(page.getByTestId("page").element())).not.toBe(ground(page.getByTestId("paper").element()))
  })
})

describe("an area with the other theme", () => {
  /** Every custom property of the stylesheets, as it is in an area of the page. */
  const values = (theme: string, area = "") => {
    document.documentElement.className = theme
    const element = document.body.appendChild(document.createElement("div"))
    element.className = area
    const style = getComputedStyle(element)
    const found: Record<string, string> = {}
    const read = (rules: CSSRuleList) => {
      for (const rule of rules) {
        if (rule instanceof CSSStyleRule)
          for (const name of rule.style) if (name.startsWith("--")) found[name] ??= style.getPropertyValue(name)
        if ("cssRules" in rule) read(rule.cssRules as CSSRuleList)
      }
    }
    for (const sheet of document.styleSheets) read(sheet.cssRules)
    element.remove()
    return found
  }

  // A value that is made from another is worked out where it is set. Set only on the page, it brings the colour of the page along.
  test.each([
    ["dark", "light"],
    ["light", "dark"],
  ])("%s on a %s page, has no value of the page", (theme, other) => {
    const own = values(theme)
    expect(Object.keys(own).length).toBeGreaterThan(300)
    expect(values(other, theme)).toEqual(own)
  })
})

describe("what belongs together is on one line", () => {
  /** The middle of the first line of words, or of the whole part if it is a picture or a button. */
  const middle = (element: Element | null, picture = false) => {
    const range = document.createRange()
    range.selectNodeContents(element!)
    const box = picture ? element!.getBoundingClientRect() : range.getClientRects()[0]
    return box.top + box.height / 2
  }
  /** Browsers round the height of a line of words, so half a pixel says nothing. */
  const together = (a: number, b: number) => expect(Math.abs(a - b)).toBeLessThan(1)

  test("the icon, the title and the button of an alert", async () => {
    await show(<Alert_Kinds />)
    for (const alert of document.querySelectorAll("[data-slot=alert]")) {
      const title = middle(alert.querySelector("[data-slot=alert-title]"))
      together(middle(alert.querySelector("[data-slot=alert-icon]"), true), title)
      const button = alert.querySelector("button")
      if (button) together(middle(button, true), title)
    }
  })

  test("the title of a card and its buttons, which do not make the header any taller", async () => {
    await show(<Card_Anatomy />)
    const title = document.querySelector("[data-slot=card-title]")!
    together(middle(document.querySelector("[data-slot=card-actions] button"), true), middle(title))
    expect(document.querySelector("[data-slot=card-actions]")!.clientHeight).toBe(title.clientHeight)
  })

  test.each([
    ["a tile", Item_Variants],
    ["a face", Item_Status],
  ])("%s in front of an item is in the middle of its two lines", async (_, Sample) => {
    await show(<Sample />)
    const item = document.querySelector("[data-slot=item]:has([data-slot=item-description])")!
    together(
      middle(item.querySelector("[data-slot=item-media]"), true),
      middle(item.querySelector("[data-slot=item-content]"), true)
    )
  })

  test("the days of a week, with entries and without", async () => {
    await show(<EventCalendar_Year />)
    const numbers = [...document.querySelectorAll("[data-slot=event-calendar] section button")]
      .filter((day) => / (21|24|27) September, /.test(day.textContent))
      .map((day) => middle(day.querySelector(":scope > [aria-hidden]")))
    expect(numbers).toHaveLength(3)
    for (const number of numbers) together(number, numbers[0])
  })
})

test("rows of a table stand 1px apart and are plain, without lines and without a ground", async () => {
  const { container } = await show(
    <Table>
      <TableBody>
        {["Chain", "Cassette", "Brake pads"].map((part) => (
          <TableRow key={part}>
            <TableCell>{part}</TableCell>
            <TableCell>1</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
  const rows = [...container.querySelectorAll("[data-slot=table-row]")].map((row) => row.getBoundingClientRect())
  expect(rows.slice(1).map((row, index) => Math.round(row.top - rows[index].bottom))).toEqual([1, 1])
  for (const cell of container.querySelectorAll("[data-slot=table-cell]")) {
    expect(getComputedStyle(cell).borderBottomWidth).toBe("0px")
    expect(getComputedStyle(cell).borderTopWidth).toBe("0px")
    expect(getComputedStyle(cell).backgroundColor).toBe("rgba(0, 0, 0, 0)")
  }
})

test("a pinned column lets go when it would cover the others", async () => {
  type Part = { id: string; name: string; place: string; stock: number }
  const columns: DataTableColumn<Part>[] = [
    { id: "name", header: "Part", width: 240, pinned: true, cell: ({ name }) => name },
    { id: "place", header: "Place", width: 200, cell: ({ place }) => place },
    { id: "stock", header: "In stock", width: 200, cell: ({ stock }) => stock },
  ]
  const rows = [{ id: "chain", name: "Chain, 11 speed", place: "Shelf A2", stock: 12 }]
  const table = (width: number) => (
    <div style={{ width, height: 200 }}>
      <DataTable label="Parts" columns={columns} rows={rows} rowId={({ id }) => id} />
    </div>
  )
  const first = () => document.querySelector("[role=gridcell][data-column=name]")!
  const screen = await show(table(600))
  await settled()
  expect(getComputedStyle(first()).position).toBe("sticky")
  await screen.unmount()
  await show(table(320))
  await settled()
  await expect.poll(() => getComputedStyle(first()).position).not.toBe("sticky")
})
