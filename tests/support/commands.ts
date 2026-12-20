import type {} from "@vitest/browser-playwright"
import type { BrowserCommand } from "vitest/node"

type Point = [x: number, y: number]

declare module "vitest/browser" {
  interface BrowserCommands {
    drag: (from: Point, to: Point) => Promise<void>
  }
}

/** Runs in Node: the real mouse goes down, moves in small steps and lets go. */
export const drag: BrowserCommand<[from: Point, to: Point]> = async ({ page, frame }, from, to) => {
  const box = await (await (await frame()).frameElement()).boundingBox()
  const [left, top] = [box?.x ?? 0, box?.y ?? 0]
  await page.mouse.move(left + from[0], top + from[1])
  await page.mouse.down()
  await page.mouse.move(left + to[0], top + to[1], { steps: 12 })
  await page.mouse.up()
}
