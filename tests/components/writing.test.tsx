import * as React from "react"
import { describe, expect, test, vi } from "vitest"
import { page, userEvent } from "vitest/browser"

import { CommentAnchor, useCommentHighlight } from "@/components/ui/comment"
import { PromptInput } from "@/components/ui/prompt-input"
import { TableOfContents } from "@/components/ui/table-of-contents"
import { Copyable_Values } from "@/gallery/demos/pickers"
import { Comment_Thread } from "@/gallery/demos/writing"

import { press, settled, show, texts } from "../support/browser"

describe("the message box", () => {
  function Box(props: Partial<React.ComponentProps<typeof PromptInput>>) {
    const [value, setValue] = React.useState("")
    return <PromptInput label="Message" value={value} onValueChange={setValue} onSubmit={() => {}} {...props} />
  }
  const field = page.getByRole("textbox", { name: "Message" })

  test("Enter sends, Shift and Enter starts a new line, nothing is sent while it is empty", async () => {
    const onSubmit = vi.fn()
    await show(<Box onSubmit={onSubmit} />)
    await userEvent.click(field)
    await press("Enter")
    expect(onSubmit).not.toHaveBeenCalled()
    await userEvent.keyboard("Which orders")
    await press("Shift+Enter")
    await userEvent.keyboard("are late?")
    await expect.element(field).toHaveValue("Which orders\nare late?")
    await press("Enter")
    expect(onSubmit).toHaveBeenCalledOnce()
  })

  test("the round button stops an answer", async () => {
    const onStop = vi.fn()
    await show(<Box status="streaming" onStop={onStop} />)
    await userEvent.click(page.getByRole("button", { name: /Stop/ }))
    expect(onStop).toHaveBeenCalledOnce()
  })

  test("takes files that are pasted", async () => {
    const onFiles = vi.fn()
    await show(<Box onFiles={onFiles} />)
    const data = new DataTransfer()
    data.items.add(new File(["x"], "scratch.jpg", { type: "image/jpeg" }))
    field.element().dispatchEvent(new ClipboardEvent("paste", { bubbles: true, cancelable: true, clipboardData: data }))
    await expect.poll(() => onFiles.mock.lastCall?.[0][0].name).toBe("scratch.jpg")
  })
})

test("a value is copied with one click and says so", async () => {
  await show(<Copyable_Values />)
  const button = page.getByRole("button").first()
  await userEvent.click(button)
  await expect.poll(() => navigator.clipboard.readText()).not.toBe("")
  await settled()
  await expect.poll(() => document.body.textContent).toMatch(/Copied/)
})

describe("the contents beside a text", () => {
  const entries = ["Work", "Price", "Time", "Parts", "End"].map((title) => ({ id: title.toLowerCase(), title }))
  function Text() {
    const box = React.useRef<HTMLDivElement>(null)
    return (
      <>
        <div ref={box} data-testid="text" className="h-100 overflow-y-auto">
          {entries.map(({ id, title }, index) => (
            <section key={id} style={{ height: index < 3 ? 500 : 150 }}>
              <h2 id={id}>{title}</h2>
            </section>
          ))}
        </div>
        <TableOfContents
          entries={entries}
          root={box}
          onNavigate={(id) => document.getElementById(id)?.scrollIntoView({ block: "start" })}
        />
      </>
    )
  }
  const marked = () => document.querySelector("[aria-current=location]")?.textContent
  const scrollTo = (top: number) => {
    const box = page.getByTestId("text").element()
    box.dispatchEvent(new WheelEvent("wheel", { bubbles: true }))
    box.scrollTop = top
  }

  test("marks what is being read, also after a jump and at the end", async () => {
    await show(<Text />)
    expect(marked()).toBe("Work")
    for (const [top, title] of [
      [1200, "Time"],
      [600, "Price"],
      [5000, "End"],
      [0, "Work"],
    ] as const) {
      scrollTo(top)
      await expect.poll(marked).toBe(title)
    }
  })

  test("keeps the mark on what was picked, until somebody scrolls", async () => {
    await show(<Text />)
    // The last two are short. Both stand somewhere on the last screen, and neither can come up to the top.
    await userEvent.click(page.getByRole("link", { name: "Parts" }))
    await settled()
    await settled()
    expect(marked()).toBe("Parts")
    scrollTo(0)
    await expect.poll(marked).toBe("Work")
  })
})

test("the words a thread is about break into lines, and Enter and Space open it", async () => {
  const onClick = vi.fn()
  await show(
    <p className="w-32 text-sm">
      Each one gets <CommentAnchor onClick={onClick}>new pads and a fresh chain</CommentAnchor>, and a test ride.
    </p>
  )
  const words = page.getByRole("button", { name: "new pads and a fresh chain" })
  expect(words.element().getClientRects().length).toBeGreaterThan(1)
  await press("Tab")
  await expect.element(words).toHaveFocus()
  await press("Enter", " ")
  expect(onClick).toHaveBeenCalledTimes(2)
})

test("a passage in a text of somebody else is coloured without touching it", async () => {
  const at = (from: number, to: number) => {
    const words = document.querySelector("#text")!.firstChild!
    const range = document.createRange()
    range.setStart(words, from)
    range.setEnd(words, to)
    return range
  }
  function Text() {
    const [ranges, setRanges] = React.useState<Range[]>([])
    React.useEffect(() => setRanges([at(0, 4), at(5, 9)]), [])
    useCommentHighlight(ranges, ranges[1])
    return <p id="text">Both pads are worn</p>
  }
  const view = await show(<Text />)
  const ground = (name: string) =>
    getComputedStyle(document.querySelector("#text")!, `::highlight(${name})`).backgroundColor
  await expect.poll(() => [...CSS.highlights.keys()]).toEqual(["comment-thread", "comment-thread-active"])
  expect(document.querySelector("#text")!.innerHTML).toBe("Both pads are worn")
  expect(ground("comment-thread")).not.toBe(ground("nothing"))
  expect(ground("comment-thread-active")).not.toBe(ground("comment-thread"))
  await view.unmount()
  expect(CSS.highlights.size).toBe(0)
})

test("an answer lands at the end of the thread", async () => {
  await show(<Comment_Thread />)
  const comments = () => texts("[data-slot=comment]").length
  const before = comments()
  await userEvent.fill(page.getByRole("textbox", { name: /Reply/ }), "I will do it tomorrow.")
  await press("Enter")
  await expect.poll(comments).toBe(before + 1)
  await expect.element(page.getByText("I will do it tomorrow.")).toBeVisible()
})
