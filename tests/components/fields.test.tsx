import * as React from "react"
import { Tick02Icon } from "@hugeicons/core-free-icons"
import { describe, expect, test, vi } from "vitest"
import { page, userEvent } from "vitest/browser"

import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { DropArea } from "@/components/ui/drop-area"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Icon } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { NumberField } from "@/components/ui/number-field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Segment, SegmentItem } from "@/components/ui/segment"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { TimePicker } from "@/components/ui/time-picker"
import { UnitInput } from "@/components/ui/unit-input"
import { Filter_Conditions } from "@/gallery/demos/data"
import { Combobox_All, Combobox_Labels, Combobox_Sizes } from "@/gallery/demos/details"
import { Combobox_Multiple, InputOtp_Code } from "@/gallery/demos/forms"
import { ColorPicker_Free, Select_Extras, UnitInput_Length } from "@/gallery/demos/pickers"

import { focusIsOn, press, settled, show, texts } from "../support/browser"

describe("a field ties its texts to the control", () => {
  const controls: Record<string, React.ReactNode> = {
    Input: <Input id="it" />,
    Textarea: <Textarea id="it" />,
    NumberField: <NumberField id="it" />,
    TimePicker: <TimePicker id="it" value="" onValueChange={() => {}} />,
    Switch: <Switch id="it" />,
    Select: (
      <Select items={{ a: "A" }}>
        <SelectTrigger id="it">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="a">A</SelectItem>
        </SelectContent>
      </Select>
    ),
    Combobox: (
      <Combobox items={["A"]}>
        <ComboboxInput id="it" />
        <ComboboxContent>
          <ComboboxList>{(name: string) => <ComboboxItem value={name}>{name}</ComboboxItem>}</ComboboxList>
        </ComboboxContent>
      </Combobox>
    ),
  }

  test.each(Object.keys(controls))("%s", async (name) => {
    const field = (error?: string) => (
      <Field invalid={Boolean(error)}>
        <FieldLabel htmlFor="it">Phone</FieldLabel>
        {controls[name]}
        {error ? <FieldError>{error}</FieldError> : <FieldDescription>Only for this order</FieldDescription>}
      </Field>
    )
    const screen = await show(field())
    const control = page.getByLabelText("Phone", { exact: true }).first()
    await expect.element(control).toHaveAccessibleDescription("Only for this order")
    await screen.rerender(field("Add the area code"))
    await expect.element(control).toHaveAccessibleDescription("Add the area code")
  })

  test("a group of choices", async () => {
    await show(
      <Field>
        <FieldLabel id="label">Pick-up</FieldLabel>
        <RadioGroup aria-labelledby="label" defaultValue="shop">
          <RadioGroupItem value="shop" aria-label="Shop" />
          <RadioGroupItem value="home" aria-label="Home" />
        </RadioGroup>
        <FieldDescription>Home costs extra</FieldDescription>
      </Field>
    )
    await expect.element(page.getByRole("radiogroup")).toHaveAccessibleDescription("Home costs extra")
    await press("Tab", "ArrowDown")
    await expect.element(page.getByRole("radio", { name: "Home" })).toBeChecked()
  })
})

test("a number steps with the arrow keys, in large and small steps too, and stops at its limits", async () => {
  await show(<NumberField aria-label="Hours" defaultValue={5} min={0} max={20} step={1} />)
  const value = () => page.getByRole("textbox", { name: "Hours" }).element().getAttribute("value")
  await press("Tab")
  await press("ArrowUp")
  await expect.poll(value).toBe("6")
  await press("Shift+ArrowUp")
  await expect.poll(value).toBe("16")
  await press("ArrowDown", "End", "ArrowUp")
  await expect.poll(value).toBe("20")
  await press("Home")
  await expect.poll(value).toBe("0")
})

test("a unit converts the number", async () => {
  await show(<UnitInput_Length />)
  const length = page.getByLabelText("Length of the cable", { exact: true })
  await expect.element(length).toHaveValue("1250")
  await userEvent.click(page.getByRole("button", { name: "Unit: mm" }))
  await userEvent.click(page.getByRole("menuitemradio", { name: "cm" }))
  await expect.element(length).toHaveValue("125")
})

describe("a number with a unit", () => {
  function Weight(props: Partial<React.ComponentProps<typeof UnitInput>>) {
    const [value, setValue] = React.useState<number | null>(7)
    const [unit, setUnit] = React.useState("g")
    const [wrong, setWrong] = React.useState(false)
    return (
      <>
        <UnitInput
          aria-label="Weight"
          value={value}
          onValueChange={setValue}
          unit={unit}
          onUnitChange={setUnit}
          units={[{ value: "g" }, { value: "kg" }]}
          onInvalidChange={setWrong}
          {...props}
        />
        <output>{`${value} ${unit}${wrong ? ", wrong" : ""}`}</output>
      </>
    )
  }
  const field = page.getByRole("textbox", { name: "Weight" })
  const result = () => document.querySelector("output")!.textContent

  test.each([
    ["en", "1,250", "1250 g"],
    ["en", "1,250.50", "1250.5 g"],
    ["en", "1250.5", "1250.5 g"],
    ["en", "12 kg", "12 kg"],
    ["en", "1,250.5KG", "1250.5 kg"],
    ["en", "1,25,000", "7 g, wrong"],
    ["en-IN", "1,25,000", "125000 g"],
    ["de", "1.250,50", "1250.5 g"],
    ["de", "1,250 kg", "1.25 kg"],
    ["de-CH", "1'250.5", "1250.5 g"],
    ["fr", "1 250,5", "1250.5 g"],
    ["fr", "1.5", "1.5 g"],
    ["ar-EG", "١٬٢٥٠٫٥", "1250.5 g"],
  ])("in %s, typed as %s", async (locale, typed, expected) => {
    await show(<Weight locale={locale} />)
    await userEvent.fill(field, typed)
    await press("Tab")
    await expect.poll(result).toBe(expected)
  })

  test.each([
    ["en", "1,25"],
    ["en", "1,250,5"],
    ["en", "12 km"],
    ["de", "1.25"],
    ["fr", "1.250"],
  ])("in %s, %s is not certain. It stays and is marked until it can be read", async (locale, typed) => {
    await show(<Weight locale={locale} />)
    await userEvent.fill(field, typed)
    await press("Enter")
    await expect.poll(result).toBe("7 g, wrong")
    await expect.element(field).toHaveValue(typed)
    await expect.element(field).toHaveAttribute("aria-invalid", "true")
    await userEvent.fill(field, "12")
    await expect.element(field).not.toHaveAttribute("aria-invalid", "true")
    await press("Enter")
    await expect.poll(result).toBe("12 g")
  })

  test("a click on the unit goes to the number", async () => {
    await show(<Weight units={[{ value: "g" }]} />)
    await userEvent.click(page.getByText("g", { exact: true }))
    await focusIsOn("Weight")
  })

  test("a unit from the menu leaves the focus on the button of the menu", async () => {
    await show(<Weight />)
    await userEvent.click(page.getByRole("button", { name: "Unit: g" }))
    await userEvent.click(page.getByRole("menuitemradio", { name: "kg" }))
    await focusIsOn("Unit: kg")
  })

  test("a form gets the plain number, and nothing while it cannot be read", async () => {
    await show(
      <form>
        <Weight locale="de" name="weight" />
      </form>
    )
    const sent = () => new FormData(document.querySelector("form")!).get("weight")
    await userEvent.fill(field, "1.250,5")
    await press("Tab")
    await expect.poll(sent).toBe("1250.5")
    await userEvent.fill(field, "1.25")
    await press("Tab")
    await expect.poll(sent).toBeNull()
  })
})

describe("a time", () => {
  function Time(props: Partial<React.ComponentProps<typeof TimePicker>>) {
    const [value, setValue] = React.useState("09:30")
    const [wrong, setWrong] = React.useState(false)
    return (
      <>
        <TimePicker aria-label="Start" value={value} onValueChange={setValue} onInvalidChange={setWrong} {...props} />
        <output>{`${value}${wrong ? ", wrong" : ""}`}</output>
      </>
    )
  }
  const field = page.getByRole("textbox", { name: "Start" })
  const result = () => document.querySelector("output")!.textContent

  test.each([
    ["8", "08:00"],
    ["8.30", "08:30"],
    ["8h30", "08:30"],
    ["8 pm", "20:00"],
    ["12 am", "00:00"],
  ])("typed as %s", async (typed, expected) => {
    await show(<Time />)
    await userEvent.fill(field, typed)
    await press("Tab")
    await expect.poll(result).toBe(expected)
  })

  test.each(["25:00", "abc", "9:5"])("%s cannot be read. It stays and is marked until it can be", async (typed) => {
    await show(<Time />)
    await userEvent.fill(field, typed)
    await press("Enter")
    await expect.poll(result).toBe("09:30, wrong")
    await expect.element(field).toHaveValue(typed)
    await expect.element(field).toHaveAttribute("aria-invalid", "true")
    await userEvent.fill(field, "10")
    await expect.element(field).not.toHaveAttribute("aria-invalid", "true")
    await press("Enter")
    await expect.poll(result).toBe("10:00")
  })

  test("the mark goes when the field is emptied", async () => {
    await show(<Time />)
    await userEvent.fill(field, "abc")
    await press("Tab")
    await expect.poll(result).toBe("09:30, wrong")
    await userEvent.fill(field, "")
    await expect.poll(result).toBe("09:30")
    await press("Tab")
    await expect.poll(result).toBe("")
  })

  test.each(["7:59", "18:01"])("%s is outside of the opening hours and is marked, too", async (typed) => {
    await show(<Time min="08:00" max="18:00" />)
    await userEvent.fill(field, typed)
    await press("Tab")
    await expect.poll(result).toBe("09:30, wrong")
    await expect.element(field).toHaveValue(typed)
    await userEvent.fill(field, "18:00")
    await press("Tab")
    await expect.poll(result).toBe("18:00")
  })

  test("an end before its start is taken over as soon as the start moves", async () => {
    function Both() {
      const [start, setStart] = React.useState("08:30")
      return (
        <>
          <TimePicker aria-label="Start" value={start} onValueChange={setStart} />
          <Time aria-label="End" min={start} />
        </>
      )
    }
    await show(<Both />)
    const end = page.getByRole("textbox", { name: "End" })
    await userEvent.fill(end, "8:00")
    await press("Tab")
    await expect.poll(result).toBe("09:30, wrong")
    await userEvent.fill(field, "7:00")
    await press("Tab")
    await expect.poll(result).toBe("08:00")
    await expect.element(end).toHaveValue("08:00")
    await expect.element(end).not.toHaveAttribute("aria-invalid", "true")
  })

  test("a time from the list takes the place of what cannot be read", async () => {
    await show(<Time />)
    await userEvent.fill(field, "abc")
    await press("ArrowDown")
    await focusIsOn("09:30")
    await expect.poll(result).toBe("09:30, wrong")
    await press("ArrowDown", "Enter")
    await expect.poll(result).toBe("10:00")
    await expect.element(field).toHaveValue("10:00")
  })

  describe("in columns", () => {
    const minutes = () => texts("[role=listbox][aria-label=Minute] [role=option]")

    test("offers nothing outside of the limits", async () => {
      await show(<Time appearance="columns" step={15} min="08:30" max="18:00" />)
      await userEvent.click(field)
      await press("ArrowDown")
      await focusIsOn("09")
      expect(minutes()).toEqual(["00", "15", "30", "45"])
      await press("End", "Enter")
      await expect.poll(result).toBe("18:00")
      expect(minutes()).toEqual(["00"])
      await press("Home", "Enter")
      await expect.poll(result).toBe("08:30")
      expect(minutes()).toEqual(["30", "45"])
    })

    test("opens at the first hour there is, with the minutes of this hour", async () => {
      await show(<Time appearance="columns" min="10:00" />)
      await userEvent.fill(field, "")
      await press("ArrowDown")
      await focusIsOn("10")
      await press("Tab")
      await focusIsOn("00")
      await press("ArrowDown", "Enter")
      await expect.poll(result).toBe("10:30")
    })

    test("leads to the minutes with the Tab key, also from a time between two steps", async () => {
      await show(<Time appearance="columns" step={15} />)
      await userEvent.fill(field, "9:07")
      await press("ArrowDown")
      await focusIsOn("09")
      await press("Tab")
      await focusIsOn("00")
      await press("ArrowDown", "Enter")
      await expect.poll(result).toBe("09:15")
    })
  })

  test("one that is only there to read cannot be picked either", async () => {
    await show(<Time readOnly />)
    await expect.element(page.getByRole("button", { name: "Show times" })).toBeDisabled()
    await userEvent.click(field)
    await press("ArrowDown")
    await settled()
    await expect.element(page.getByRole("listbox")).not.toBeInTheDocument()
    expect(result()).toBe("09:30")
  })

  test("a form gets the plain time, and nothing while it cannot be read", async () => {
    const onSubmit = vi.fn()
    await show(
      <form
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit()
        }}
      >
        <Time name="start" hourCycle={12} />
      </form>
    )
    const sent = () => new FormData(document.querySelector("form")!).get("start")
    await userEvent.fill(field, "25:00")
    await press("Enter")
    await expect.poll(sent).toBeNull()
    expect(onSubmit).not.toHaveBeenCalled()
    await userEvent.fill(field, "2:05 pm")
    await press("Enter")
    await expect.poll(sent).toBe("14:05")
    await expect.element(field).toHaveValue("2:05 PM")
    expect(onSubmit).toHaveBeenCalledOnce()
  })
})

describe.each(["light", "dark"])("a field with an addon, %s", (theme) => {
  /** The edge, and the ring around it. */
  const edge = (name: string) => {
    const field = page.getByRole("textbox", { name }).element()
    const { borderColor, boxShadow } = getComputedStyle(field.closest("[data-slot=input-group]") ?? field)
    return { borderColor, boxShadow }
  }

  test.each([
    ["right", false],
    ["wrong", true],
  ])("looks like a plain one when it is %s, with the cursor in it and without", async (_, wrong) => {
    await show(
      <div className={theme}>
        <Input aria-label="Plain" aria-invalid={wrong} />
        <InputGroup>
          <InputGroupAddon>€</InputGroupAddon>
          <InputGroupInput aria-label="Price" aria-invalid={wrong} />
        </InputGroup>
      </div>
    )
    const calm = edge("Price")
    expect(calm).toEqual(edge("Plain"))
    await press("Tab")
    await settled()
    const plain = edge("Plain")
    await press("Tab")
    await settled()
    expect(edge("Price")).toEqual(plain)
    expect(plain.boxShadow).not.toBe(calm.boxShadow)
    // The cursor turns the edge blue, unless it is red.
    expect(plain.borderColor === calm.borderColor).toBe(wrong)
  })
})

test("a click on an addon goes to the field, behind its text", async () => {
  await show(
    <InputGroup>
      <InputGroupInput aria-label="Price" defaultValue="248" />
      <InputGroupAddon align="inline-end">EUR</InputGroupAddon>
    </InputGroup>
  )
  const price = page.getByRole("textbox", { name: "Price" }).element() as HTMLInputElement
  // Where the cursor is on a page that comes ready from the server.
  price.setSelectionRange(0, 0)
  await userEvent.click(page.getByText("EUR"))
  await focusIsOn("Price")
  expect(price.selectionStart).toBe(3)
})

test("a colour changes by value and with the arrow keys", async () => {
  await show(<ColorPicker_Free />)
  const value = page.getByRole("textbox").first()
  await userEvent.fill(value, "#ff0000")
  await press("Enter")
  await expect.element(page.getByRole("button", { name: "#ff0000" })).toBeVisible()
  const area = page.getByRole("slider").first()
  area.element().focus()
  await press("ArrowDown", "ArrowDown")
  await expect.element(page.getByRole("button", { name: "#ff0000" })).not.toBeInTheDocument()
})

test("Backspace in an empty search removes the last choice", async () => {
  await show(<Combobox_Multiple />)
  const chips = () => texts("[data-slot=combobox-chip]")
  expect(chips()).toEqual(["Ines Moreau", "Jonas Lind"])
  await userEvent.click(page.getByRole("combobox", { name: "People" }))
  await press("Backspace")
  await expect.poll(chips).toEqual(["Ines Moreau"])
})

test("the strip above a list takes everything or nothing", async () => {
  await show(<Combobox_All />)
  const trigger = page.getByRole("combobox", { name: "Labels to show" })
  await userEvent.click(trigger)
  await settled()
  const count = page.getByRole("status").first()
  await userEvent.click(page.getByRole("button", { name: "All", exact: true }))
  await expect.element(count).toMatchTextContent("5 of 5")
  await expect.element(trigger).toMatchTextContent("All labels")
  await userEvent.click(page.getByRole("button", { name: "None" }))
  await expect.element(count).toMatchTextContent("0 of 5")
  await expect.element(page.getByRole("button", { name: "None" })).toBeDisabled()
  await expect.element(page.getByRole("listbox")).toBeVisible()
})

test.each(["light", "dark"])("a label stays readable while its row is highlighted, %s", async (look) => {
  document.documentElement.classList.toggle("dark", look === "dark")
  await show(<Combobox_Sizes />)
  await userEvent.click(page.getByRole("combobox", { name: "Labels, default" }))
  await settled()
  await userEvent.hover(page.getByRole("option", { name: "School" }))
  const tint = getComputedStyle(page.getByRole("option", { name: "School" }).element(), "::before")
  await expect.poll(() => tint.mixBlendMode).toBe(look === "dark" ? "lighten" : "multiply")
  document.documentElement.classList.remove("dark")
})

describe("a select that may be empty", () => {
  const shop = () => page.getByRole("combobox", { name: "Shop", exact: true })
  const cross = () => page.getByRole("button", { name: "Clear" })

  test("has a cross while something is chosen", async () => {
    await show(<Select_Extras />)
    await expect.element(shop()).toMatchTextContent("Mill Lane")
    await userEvent.click(cross())
    await expect.element(shop()).toMatchTextContent("Any shop")
    await focusIsOn(/^Shop/)
    await expect.element(cross()).not.toBeInTheDocument()
  })

  test.each(["Backspace", "Delete"])("empties with %s", async (key) => {
    await show(<Select_Extras />)
    await press("Tab")
    await focusIsOn(/^Shop/)
    await press(key)
    await expect.element(shop()).toMatchTextContent("Any shop")
    await focusIsOn(/^Shop/)
  })
})

test("a code can be pasted", async () => {
  await show(<InputOtp_Code />)
  const input = page.getByRole("textbox", { name: "Code" })
  await userEvent.click(input)
  await userEvent.keyboard("12a456")
  await expect.element(input).toHaveValue("12a456")
  expect(texts("[data-slot=input-otp-slot]")).toEqual(["1", "2", "a", "4", "5", "6"])
})

test("a segment is one stop for Tab, and an arrow key chooses", async () => {
  const onChange = vi.fn()
  await show(
    <Segment defaultValue="day" onValueChange={onChange} aria-label="Range">
      <SegmentItem value="day">Day</SegmentItem>
      <SegmentItem value="week">Week</SegmentItem>
      <SegmentItem value="month">Month</SegmentItem>
    </Segment>
  )
  await press("Tab")
  await focusIsOn("Day")
  await press("ArrowRight")
  await focusIsOn("Week")
  await expect.poll(() => onChange.mock.lastCall?.[0]).toBe("week")
  await press("ArrowLeft", "ArrowLeft")
  await focusIsOn("Month")
})

describe("a choice in a segment", () => {
  const box = (name: string) => page.getByRole("radio", { name }).element().getBoundingClientRect()

  test.each(["xs", "sm", "default", "lg", "xl"] as const)("has room for an icon and a bare word, %s", async (size) => {
    await show(
      <Segment size={size} defaultValue="good" aria-label="How it went">
        <SegmentItem value="good">
          <Icon icon={Tick02Icon} /> Good
        </SegmentItem>
        <SegmentItem value="only" aria-label="Only an icon">
          <Icon icon={Tick02Icon} />
        </SegmentItem>
      </Segment>
    )
    const item = page.getByRole("radio", { name: "Good" }).element()
    const word = item.querySelector("bdi")!
    expect(parseFloat(getComputedStyle(item).paddingInlineStart)).toBeGreaterThan(0)
    expect(word.scrollWidth).toBeLessThanOrEqual(word.clientWidth + 1)
    expect(box("Good").width).toBeGreaterThan(box("Good").height * 2)
    expect(box("Only an icon").width).toBeCloseTo(box("Only an icon").height, 0)
  })
})

describe("the raised part of a segment", () => {
  const raised = () => document.querySelector<HTMLElement>("[data-slot=segment-thumb]")!
  /** How many pixels it is off the choice that is on. */
  const off = () => {
    const item = document.querySelector("[data-slot=segment-item][data-checked]")!.getBoundingClientRect()
    const thumb = raised().getBoundingClientRect()
    return Math.max(Math.abs(thumb.left - item.left), Math.abs(thumb.right - item.right))
  }
  /** In every drawing, because it would slide there or away and back within a quarter of a second. */
  const staysOn = async () => {
    for (let i = 0; i < 10; i++) {
      await new Promise((done) => requestAnimationFrame(done))
      expect(off(), `drawing ${i + 1}`).toBeLessThan(1)
    }
  }

  test.each(["ltr", "rtl"])("stays where it is while another choice gets a longer word, %s", async (dir) => {
    function Longer() {
      const [last, setLast] = React.useState("Calendar")
      return (
        <div dir={dir}>
          <Segment defaultValue="list" aria-label="Show as">
            <SegmentItem value="list">List</SegmentItem>
            <SegmentItem value="board">Board</SegmentItem>
            <SegmentItem value="calendar">{last}</SegmentItem>
          </Segment>
          <button onClick={() => setLast("Calendar of the week")}>Longer</button>
        </div>
      )
    }
    await show(<Longer />)
    await settled()
    const button = page.getByRole("button", { name: "Longer" }).element() as HTMLElement
    button.click()
    await staysOn()
    await expect.element(page.getByRole("radio", { name: "Calendar of the week" })).toBeVisible()
  })

  test("is on its choice at once when a hidden panel shows up again", async () => {
    await show(
      <div data-testid="panel">
        <Segment defaultValue="calendar" aria-label="Show as">
          <SegmentItem value="list">List</SegmentItem>
          <SegmentItem value="board">Board</SegmentItem>
          <SegmentItem value="calendar">Calendar</SegmentItem>
        </Segment>
      </div>
    )
    const panel = page.getByTestId("panel").element() as HTMLElement
    await settled()
    panel.hidden = true
    await settled()
    panel.hidden = false
    await staysOn()
  })

  test("is there, too, when a project has a ref of its own on the segment", async () => {
    const ref = React.createRef<HTMLDivElement>()
    await show(
      <Segment ref={ref} defaultValue="week" aria-label="Range">
        <SegmentItem value="day">Day</SegmentItem>
        <SegmentItem value="week">Week</SegmentItem>
      </Segment>
    )
    expect(ref.current).toBe(page.getByRole("radiogroup").element())
    expect(getComputedStyle(raised()).opacity).toBe("1")
    expect(off()).toBeLessThan(1)
  })
})

test.each([
  ["xs", 24],
  ["sm", 28],
  ["default", 32],
  ["lg", 36],
] as const)("the arrow and the cross of a combobox stay inside the field, %s", async (size, height) => {
  await show(
    <Combobox items={["Stand 1", "Stand 2"]}>
      <ComboboxInput size={size} aria-label="Stand" showClear />
      <ComboboxContent>
        <ComboboxList>
          {(one: string) => (
            <ComboboxItem key={one} value={one}>
              {one}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
  const field = document.querySelector("[data-slot=input-group]")!
  const fits = (name: string) => {
    const [outer, inner] = [field, page.getByRole("button", { name }).element()].map((one) =>
      one.getBoundingClientRect()
    )
    expect(outer.height).toBe(height)
    expect(inner.top - outer.top).toBeGreaterThanOrEqual(4)
    expect(outer.bottom - inner.bottom).toBeGreaterThanOrEqual(4)
  }
  fits("Open list")
  await userEvent.fill(page.getByRole("combobox", { name: "Stand" }), "Stand 2")
  await userEvent.click(page.getByRole("option", { name: "Stand 2" }))
  await settled()
  fits("Clear")
})

test("a slider moves in steps, and in larger ones with Shift", async () => {
  await show(<Slider aria-label="Volume" defaultValue={50} min={0} max={100} step={1} />)
  const slider = page.getByRole("slider", { name: "Volume" })
  const value = () => slider.element().getAttribute("aria-valuenow") ?? (slider.element() as HTMLInputElement).value
  await press("Tab", "ArrowRight")
  await expect.poll(value).toBe("51")
  await press("Shift+ArrowRight")
  await expect.poll(value).toBe("61")
  await press("End")
  await expect.poll(value).toBe("100")
})

describe("a drop area", () => {
  const file = (name: string, type: string) => new File(["x"], name, { type })

  test("takes the files it was asked for", async () => {
    const onFiles = vi.fn()
    await show(
      <DropArea accept="image/*,.pdf" onFiles={onFiles}>
        Drop files here
      </DropArea>
    )
    const area = document.querySelector("[data-slot=drop-area]")!
    const data = new DataTransfer()
    data.items.add(file("scratch.jpg", "image/jpeg"))
    data.items.add(file("offer.pdf", "application/pdf"))
    data.items.add(file("virus.exe", "application/octet-stream"))
    const send = (type: string) =>
      area.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer: data }))
    send("dragenter")
    send("dragover")
    await expect.poll(() => area.hasAttribute("data-over") || area.outerHTML.includes("data-drag")).toBe(true)
    send("drop")
    await expect
      .poll(() => onFiles.mock.lastCall?.[0].map((one: File) => one.name))
      .toEqual(["scratch.jpg", "offer.pdf"])
  })

  test("opens the file picker when it is pressed", async () => {
    const onFiles = vi.fn()
    await show(<DropArea onFiles={onFiles}>Drop files here</DropArea>)
    await userEvent.upload(document.querySelector("input[type=file]")!, file("scratch.jpg", "image/jpeg"))
    await expect.poll(() => onFiles.mock.lastCall?.[0][0].name).toBe("scratch.jpg")
  })
})

test("a filter is changed in place, removed and added again", async () => {
  await show(<Filter_Conditions />)
  await userEvent.click(page.getByRole("button", { name: "In progress" }))
  await settled()
  await userEvent.click(page.getByRole("menuitemradio", { name: "Waiting" }))
  await settled()
  await expect.element(page.getByRole("button", { name: "Waiting" })).toBeVisible()
  await userEvent.click(page.getByRole("button", { name: /^Remove/ }).first())
  await expect.element(page.getByRole("button", { name: "Waiting" })).not.toBeInTheDocument()
  await userEvent.click(page.getByRole("button", { name: "Filter", exact: true }))
  await userEvent.click(page.getByRole("menuitem", { name: "Customer" }))
  await expect.element(page.getByRole("button", { name: "Choose" })).toBeVisible()
})

test("a list with boxes fills the box of every answer, and a row has its own button", async () => {
  await show(<Combobox_Labels />)
  await userEvent.click(page.getByRole("combobox", { name: "Labels" }))
  // A row with a button is a row of a grid, not an option of a list.
  const label = (name: string) => page.getByRole("gridcell", { name, exact: true })
  const box = (name: string) =>
    getComputedStyle(label(name).element().querySelector("[data-slot=combobox-item-checkbox]")!).backgroundColor
  await settled()
  expect(box("Warranty")).not.toBe(box("Urgent"))
  await userEvent.click(label("Urgent"))
  await settled()
  expect(box("Urgent")).toBe(box("Warranty"))
  // The button comes with the pointer and can be pressed without choosing the row.
  await userEvent.hover(label("School"))
  await userEvent.click(page.getByRole("button", { name: "Change School" }))
  await expect.element(label("School")).toHaveAttribute("aria-selected", "false")
})
