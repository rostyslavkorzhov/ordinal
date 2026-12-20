import { afterEach, expect, test } from "vitest"
import { page, userEvent } from "vitest/browser"

import { Button } from "@/components/ui/button"
import { Pagination, PaginationLink } from "@/components/ui/pagination"

import { complaints, press, show } from "../support/browser"

afterEach(() => {
  history.replaceState(null, "", location.pathname + location.search)
})

test("a button that leads somewhere is a link", async () => {
  let pressed = 0
  await show(
    <Button render={<a href="#orders" />} onClick={() => pressed++}>
      Orders
    </Button>
  )
  const link = page.getByRole("link", { name: "Orders" })
  await expect.element(link).not.toHaveAttribute("role")
  link.element().focus()
  // Space belongs to the page. Enter follows the link.
  const space = new KeyboardEvent("keydown", { key: " ", bubbles: true, cancelable: true })
  link.element().dispatchEvent(space)
  expect(space.defaultPrevented).toBe(false)
  await press(" ")
  expect([pressed, location.hash]).toEqual([0, ""])
  await press("Enter")
  expect([pressed, location.hash]).toEqual([1, "#orders"])
  expect(complaints()).toEqual([])
})

test("a link that leads nowhere for now says so and does nothing", async () => {
  await show(
    <Button disabled render={<a href="#orders" />}>
      Orders
    </Button>
  )
  const link = page.getByRole("link", { name: "Orders" })
  await expect.element(link).toHaveAttribute("aria-disabled", "true")
  await userEvent.click(link, { force: true })
  expect(location.hash).toBe("")
})

test("the link of a router counts, too", async () => {
  const RouterLink = ({ to, ...props }: React.ComponentProps<"a"> & { to: string }) => <a href={`#${to}`} {...props} />
  await show(<Button render={<RouterLink to="parts" />}>Parts</Button>)
  await page.getByRole("link", { name: "Parts" }).click()
  expect(location.hash).toBe("#parts")
  expect(complaints()).toEqual([])
})

test("page numbers are links", async () => {
  await show(
    <Pagination>
      <PaginationLink href="#1" current>
        1
      </PaginationLink>
      <PaginationLink href="#2">2</PaginationLink>
    </Pagination>
  )
  await expect.element(page.getByRole("link", { name: "1" })).toHaveAttribute("aria-current", "page")
  await page.getByRole("link", { name: "2" }).click()
  expect(location.hash).toBe("#2")
  expect(complaints()).toEqual([])
})
