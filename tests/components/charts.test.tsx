import { expect, test } from "vitest"
import { page, userEvent } from "vitest/browser"

import { ChartBars, ChartScatter } from "@/components/ui/charts"

import { show } from "../support/browser"

const cells = () =>
  [...document.querySelectorAll("figure table tr")].map((row) => [...row.children].map((c) => c.textContent))

test("a chart writes a number the same way on the axis, in the tooltip and for screen readers", async () => {
  await show(
    <ChartBars
      className="w-100"
      data={[
        { month: "May", work: 8 },
        { month: "June", work: 12 },
      ]}
      x="month"
      xLabel="Month"
      series={[{ key: "work", label: "Repairs", color: "indigo" }]}
      format={(value) => `€${value}k`}
      label="Billed repairs per month"
    />
  )
  expect(cells()).toEqual([
    ["Month", "Repairs"],
    ["May", "€8k"],
    ["June", "€12k"],
  ])
  await expect.poll(() => document.querySelector(".recharts-surface")?.textContent).toMatch(/€12k/)
  await userEvent.hover(page.elementLocator(document.querySelectorAll(".recharts-bar-rectangle")[1]))
  await expect.poll(() => document.querySelector(".recharts-tooltip-wrapper")?.textContent).toBe("JuneRepairs€12k")
})

test("a dot says what it belongs to", async () => {
  await show(
    <ChartScatter
      className="w-100"
      groups={[
        { key: "city", label: "City bikes", color: "indigo", points: [{ x: 1.5, y: 80 }] },
        { key: "cargo", label: "Cargo bikes", color: "pink", points: [{ x: 3, y: 240, label: "Order 2218" }] },
      ]}
      label="Hours and price"
      xLabel="Hours"
      yLabel="Price"
      xFormat={(value) => `${value} h`}
      yFormat={(value) => `€${value}`}
    />
  )
  expect(cells()).toEqual([
    ["Group", "Hours", "Price"],
    ["City bikes", "1.5 h", "€80"],
    ["Order 2218", "3 h", "€240"],
  ])
  await expect.poll(() => document.querySelectorAll(".recharts-scatter-symbol").length).toBe(2)
  await userEvent.hover(page.elementLocator(document.querySelectorAll(".recharts-scatter-symbol")[1]))
  await expect
    .poll(() => document.querySelector(".recharts-tooltip-wrapper")?.textContent)
    .toBe("Order 2218Hours3 hPrice€240")
})
