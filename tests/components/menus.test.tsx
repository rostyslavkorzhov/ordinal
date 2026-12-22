import { afterEach, describe, expect, test, vi } from "vitest"
import { page, userEvent } from "vitest/browser"

import { Command, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Combobox_Labels, ContextMenu_Choices, Popover_Views } from "@/gallery/demos/details"
import { DropdownMenu_LongPress, DropdownMenu_Phone } from "@/gallery/demos/options"
import { Command_Palette } from "@/gallery/demos/overlays"
import { ActionBarButton } from "@/components/ui/action-bar"
import { FileName } from "@/components/ui/attachment"
import { Chip, ChipLabel, ChipTile } from "@/components/ui/chip"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Tooltip, TooltipContent, TooltipTrigger, TruncatedText } from "@/components/ui/tooltip"

import { focusIsOn, press, settled, show, texts, wait } from "../support/browser"

const item = (name: string | RegExp) => page.getByRole("menuitem", { name })

test("a menu opens with the down arrow, finds by letter, and gives the focus back", async () => {
  const onOpen = vi.fn()
  await show(
    <DropdownMenu>
      <DropdownMenuTrigger>Order</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={onOpen}>Open</DropdownMenuItem>
        <DropdownMenuItem disabled>Print</DropdownMenuItem>
        <DropdownMenuItem>Archive</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
  await press("Tab", "ArrowDown")
  await focusIsOn("Open")
  await press("a")
  await focusIsOn("Archive")
  await press("Home", "Enter")
  expect(onOpen).toHaveBeenCalledOnce()
  await expect.element(item("Open")).not.toBeInTheDocument()
  await focusIsOn("Order")
})

describe("a button with a second meaning", () => {
  const send = page.getByRole("button", { name: "Send" })
  const result = () => document.body.innerText.replace("Send", "").trim()

  test("a press sends and opens nothing", async () => {
    await show(<DropdownMenu_LongPress />)
    await userEvent.click(send)
    await expect.poll(result).toBe("Sent now")
    await wait(700)
    await expect.element(item(/Tomorrow/)).not.toBeInTheDocument()
  })

  test("holding it opens the menu and sends nothing", async () => {
    await show(<DropdownMenu_LongPress />)
    await userEvent.click(send, { delay: 700 })
    await expect.element(item(/Tomorrow/)).toBeVisible()
    expect(result()).not.toContain("Sent now")
    await userEvent.click(item(/Monday/))
    await expect.poll(result).toBe("Leaves on Monday at 8:00")
  })

  test("so does the down arrow", async () => {
    await show(<DropdownMenu_LongPress />)
    await press("Tab", "ArrowDown")
    await focusIsOn(/Tomorrow/)
    await press("Escape")
    await focusIsOn("Send")
  })
})

test("a right click opens a menu, and a submenu opens and closes with the arrow keys", async () => {
  await show(<ContextMenu_Choices />)
  await userEvent.click(document.querySelector("[data-slot=context-menu-trigger]")!, { button: "right" })
  await settled()
  const open = () => document.querySelectorAll("[role=menu]").length
  const sub = page.getByRole("menuitem", { name: "Stage" })
  await userEvent.hover(sub)
  await press("ArrowRight")
  await expect.poll(open).toBe(2)
  await press("ArrowLeft")
  await expect.poll(open).toBe(1)
  await press("Escape")
  await expect.poll(open).toBe(0)
})

test("a tip shows for the keyboard too, and Escape hides it", async () => {
  await show(
    <Tooltip>
      <TooltipTrigger aria-label="Copy">c</TooltipTrigger>
      <TooltipContent>Copy the number</TooltipContent>
    </Tooltip>
  )
  await press("Tab")
  await expect.element(page.getByText("Copy the number")).toBeVisible()
  await press("Escape")
  await expect.element(page.getByText("Copy the number")).not.toBeInTheDocument()
})

describe("words without room", () => {
  const tip = () => document.querySelector("[data-slot=tooltip-content]")?.textContent
  const long = "Hydraulic brake bleed, front and rear"

  test("show in full under the pointer, but only where something is cut off", async () => {
    await show(
      <div style={{ width: 160 }}>
        <TruncatedText>Wheel truing</TruncatedText>
        <TruncatedText>{long}</TruncatedText>
      </div>
    )
    await userEvent.hover(page.getByText("Wheel truing"))
    await wait(500)
    expect(tip()).toBeUndefined()
    await userEvent.hover(page.getByText(long))
    await expect.poll(tip).toBe(long)
  })

  test("a button that hides its label has a tip instead, for the keyboard too", async () => {
    const bar = (width: number) => (
      <div className="@container" style={{ width }}>
        <ActionBarButton icon="a">Assign</ActionBarButton>
      </div>
    )
    const screen = await show(bar(800))
    await press("Tab")
    await wait(500)
    expect(tip()).toBeUndefined()
    await press("Tab")
    await screen.rerender(bar(300))
    await press("Tab")
    await expect.poll(tip).toBe("Assign")
  })

  test("a compact chip shows its picture and keeps its words for screen readers", async () => {
    await show(
      <Chip compact data-testid="chip">
        <ChipTile>H</ChipTile>
        <ChipLabel>Halden Couriers</ChipLabel>
      </Chip>
    )
    const chip = page.getByTestId("chip")
    expect(chip.element().getBoundingClientRect().width).toBeLessThan(30)
    expect(getComputedStyle(page.getByText("Halden Couriers").element()).clipPath).toBe("inset(50%)")
    await userEvent.hover(chip)
    await expect.poll(tip).toBe("Halden Couriers")
  })

  test("a file keeps its ending", async () => {
    const name = "Rear wheel, measured after the second truing.pdf"
    const file = (width: number) => (
      <div style={{ width }}>
        <FileName>{name}</FileName>
      </div>
    )
    const screen = await show(file(600))
    const seen = () => document.querySelector("[data-slot=file-name] > [aria-hidden]")!.textContent
    await expect.poll(seen).toBe(name)
    await screen.rerender(file(140))
    await expect.poll(seen).toMatch(/^Rear w.*\S…\.pdf$/)
    // What people copy and screen readers hear is the whole name.
    expect(texts("[data-slot=file-name]")[0]).toContain(name)
    await userEvent.hover(page.getByText(name))
    await expect.poll(tip).toBe(name)
  })

  test("a file keeps its ending in a dialog, too, which is still growing when it opens", async () => {
    await show(
      <Dialog open>
        <DialogContent>
          <DialogTitle>Files</DialogTitle>
          {[140, 180, 220].map((width) => (
            <div key={width} style={{ width }}>
              <FileName>Rear wheel, measured after the second truing.pdf</FileName>
            </div>
          ))}
        </DialogContent>
      </Dialog>
    )
    await settled()
    const names = [...document.querySelectorAll("[data-slot=file-name-short]")]
    expect(names.map((name) => name.textContent!.slice(-5))).toEqual(["….pdf", "….pdf", "….pdf"])
    expect(names.map((name) => name.scrollWidth - name.clientWidth)).toEqual([0, 0, 0])
  })
})

test("a popover can hold several views, and the focus follows", async () => {
  await show(<Popover_Views />)
  await press("Tab", "Enter")
  await settled()
  await userEvent.click(page.getByRole("button", { name: /Mechanic/ }))
  await settled()
  // It lands on the person who is chosen.
  await focusIsOn("Tomasz Reid")
  await expect.element(page.getByRole("dialog", { name: "Mechanic" })).toBeVisible()
  // What lies under the second view cannot be reached.
  await expect.element(page.getByRole("button", { name: /This week/ })).not.toBeInTheDocument()
  await press("ArrowLeft")
  await settled()
  await focusIsOn(/Mechanic/)
  await press("Escape")
  await focusIsOn("Tomasz Reid")
})

describe("on a phone", () => {
  afterEach(() => page.viewport(1280, 900))

  test("a menu comes from the bottom edge and goes into a submenu and back", async () => {
    await page.viewport(375, 700)
    await show(<DropdownMenu_Phone />)
    await userEvent.click(page.getByRole("button", { name: "Order WO-1042" }))
    await settled()
    const { left, bottom, width } = page.getByRole("menu").element().getBoundingClientRect()
    expect([left, Math.round(width)]).toEqual([0, 375])
    expect(Math.round(bottom)).toBeGreaterThanOrEqual(690)
    await userEvent.click(item("Hand over to"))
    await settled()
    await userEvent.click(item("Ines Moreau"))
    await settled()
    await expect.poll(() => document.querySelectorAll("[role=menu]").length).toBe(0)
  })
})

test("the command list narrows while you type, and Enter takes the first", async () => {
  await show(<Command_Palette />)
  const input = page.getByRole("combobox").first()
  const options = () => document.querySelectorAll("[role=option]").length
  const all = options()
  await userEvent.fill(input, "inv")
  await expect.poll(options).toBeLessThan(all)
  await expect.element(page.getByRole("option").first()).toHaveAttribute("aria-selected", "true")
  await userEvent.fill(input, "qqqq")
  await expect.poll(options).toBe(0)
})

describe("a row of a searchable list with a button of its own", () => {
  test("in a combobox, Tab goes to the button of the highlighted row", async () => {
    await show(<Combobox_Labels />)
    const trigger = page.getByRole("combobox", { name: "Labels" })
    await userEvent.click(trigger)
    await settled()
    await press("ArrowDown", "ArrowDown")
    const row = document.querySelector("[data-slot=combobox-item][data-highlighted]")!.textContent
    const before = trigger.element().textContent
    await press("Tab", "Enter")
    await focusIsOn(`Change ${row}`)
    expect(trigger.element().textContent).toBe(before)
    await press("Escape")
    await focusIsOn("Labels")
  })

  test("in the palette, also outside a group and while somebody searches", async () => {
    const onSelect = vi.fn()
    const onRemove = vi.fn()
    await show(
      <Command>
        <CommandInput aria-label="Search" />
        <CommandList>
          <CommandItem onSelect={onSelect} action={<button onClick={onRemove}>Remove Alder</button>}>
            Alder
          </CommandItem>
          <CommandItem onSelect={onSelect}>Birch</CommandItem>
        </CommandList>
      </Command>
    )
    const search = page.getByRole("combobox")
    await userEvent.click(search)
    await press("ArrowDown", "ArrowUp", "Tab")
    await focusIsOn("Remove Alder")
    await press("Enter")
    await userEvent.click(page.getByRole("button", { name: "Remove Alder" }))
    expect(onRemove).toHaveBeenCalledTimes(2)
    expect(onSelect).not.toHaveBeenCalled()
    await userEvent.fill(search, "bi")
    await expect.poll(() => texts("[role=row]")).toEqual(["Birch"])
    expect(document.querySelectorAll("button").length).toBe(0)
    await press("Enter")
    expect(onSelect).toHaveBeenCalledOnce()
  })
})
