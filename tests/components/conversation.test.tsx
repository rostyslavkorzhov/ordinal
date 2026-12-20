import * as React from "react"
import { flushSync } from "react-dom"
import { describe, expect, test, vi } from "vitest"
import { page } from "vitest/browser"

import { Button } from "@/components/ui/button"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScroller,
  useMessageScrollerVisible,
} from "@/components/ui/message-scroller"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"

import { focusIsOn, press, settled, show, texts, wait } from "../support/browser"

describe("questionnaire", () => {
  const sent = vi.fn()
  const Repair = (props: React.ComponentProps<typeof Questionnaire>) => (
    <Questionnaire
      onSubmit={(event) => {
        event.preventDefault()
        sent([...new FormData(event.currentTarget)].map(([name, value]) => `${name}=${String(value)}`))
      }}
      {...props}
    >
      <QuestionnaireProgress />
      <QuestionnaireItem name="problem" required>
        <QuestionnaireTitle>What is wrong?</QuestionnaireTitle>
        <QuestionnaireInput aria-label="Problem" />
        <QuestionnaireError>Write a few words.</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="extras" multiple>
        <QuestionnaireTitle>Anything else?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="wash">Wash it</QuestionnaireChoice>
          <QuestionnaireChoice value="lights">Check the lights</QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireItem name="day" required>
        <QuestionnaireTitle>Which day?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="mon">Monday</QuestionnaireChoice>
          <QuestionnaireChoice value="tue">Tuesday</QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )
  const question = () => texts("legend").join()
  const buttons = () => texts("[data-slot=questionnaire-actions] button")

  test("goes through with the keyboard and sends every answer", async () => {
    await show(<Repair />)
    expect(question()).toBe("What is wrong?")
    expect(buttons()).toEqual(["Next"])
    expect(document.activeElement).toBe(document.body)

    await page.getByLabelText("Problem").click()
    await press("Enter")
    await expect.element(page.getByRole("alert")).toHaveTextContent("Write a few words.")
    await focusIsOn("Problem")
    expect(question()).toBe("What is wrong?")

    await press("s", "q", "u", "e", "a", "k", "Enter")
    expect(question()).toBe("Anything else?")
    expect(texts("[role=status]")).toEqual(["Question 2 of 3"])
    expect(buttons()).toEqual(["Previous", "Skip", "Next"])
    expect(document.activeElement).toHaveAttribute("name", "extras")

    await press("ArrowDown", "Space", "Tab", "Space", "Enter")
    expect(question()).toBe("Which day?")
    expect(buttons()).toEqual(["Previous", "Submit"])
    await press("Enter")
    expect(sent).not.toHaveBeenCalled()
    await press("ArrowDown", "Enter")
    expect(sent).toHaveBeenCalledExactlyOnceWith(["problem=squeak", "extras=wash", "extras=lights", "day=tue"])
  })

  test("skipping empties the question and it can be answered later", async () => {
    const status = vi.fn()
    await show(
      <Questionnaire>
        <QuestionnaireItem name="extras" onStatusChange={status}>
          <QuestionnaireTitle>Anything else?</QuestionnaireTitle>
          <QuestionnaireChoice value="wash" defaultChecked>
            Wash it
          </QuestionnaireChoice>
        </QuestionnaireItem>
        <QuestionnaireItem name="day">
          <QuestionnaireTitle>Which day?</QuestionnaireTitle>
        </QuestionnaireItem>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
      </Questionnaire>
    )
    const form = () => [...new FormData(document.querySelector("form")!).keys()]
    expect(form()).toEqual(["extras"])
    await page.getByRole("button", { name: "Skip" }).click()
    expect(question()).toBe("Which day?")
    expect(form()).toEqual([])
    await page.getByRole("button", { name: "Previous" }).click()
    await page.getByRole("radio").click({ force: true })
    expect(form()).toEqual(["extras"])
    expect(status.mock.calls.flat()).toEqual(["answered", "skipped", "answered"])
  })

  test("a letter picks a choice, and an outside state decides where it is", async () => {
    const moved = vi.fn()
    const screen = await show(<Repair item="day" shortcuts="letters" onItemChange={moved} />)
    expect(question()).toBe("Which day?")
    document.querySelector<HTMLElement>("fieldset[name=day]")!.focus()
    await press("b")
    await expect.element(page.getByRole("radio", { name: "Tuesday" })).toBeChecked()
    await page.getByRole("button", { name: "Previous" }).click()
    expect(moved).toHaveBeenCalledExactlyOnceWith("extras")
    expect(question()).toBe("Which day?")
    await screen.unmount()
  })

  test("a form that is reset starts again", async () => {
    await show(
      <div>
        <Repair defaultItem="extras" id="form" />
        <button type="reset" form="form">
          Start again
        </button>
      </div>
    )
    await page.getByRole("checkbox", { name: "Wash it" }).click({ force: true })
    await page.getByRole("button", { name: "Start again" }).click()
    await expect.poll(question).toBe("What is wrong?")
    expect([...document.querySelectorAll("input:checked")]).toEqual([])
  })
})

describe("message scroller", () => {
  type Line = { id: string; mine?: boolean; height?: number }
  const lines = (from: number, to: number): Line[] =>
    Array.from({ length: to - from }, (_, i) => ({ id: `m${from + i}` }))

  function Seen() {
    const { scrollToMessage } = useMessageScroller()
    return (
      <div>
        <output>{useMessageScrollerVisible().join(" ")}</output>
        <Button onClick={() => scrollToMessage("m5", { behavior: "instant" })}>Show 5</Button>
      </div>
    )
  }
  const Chat = ({
    messages,
    ...props
  }: { messages: Line[] } & React.ComponentProps<typeof MessageScrollerProvider>) => (
    <MessageScrollerProvider {...props}>
      <div style={{ height: 300, width: 300 }}>
        <MessageScroller>
          <MessageScrollerViewport>
            <MessageScrollerContent className="gap-0">
              {messages.map(({ id, mine, height = 50 }) => (
                <MessageScrollerItem key={id} messageId={id} scrollAnchor={mine}>
                  <div style={{ height }}>{id}</div>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </div>
      <Seen />
    </MessageScrollerProvider>
  )
  /** Shows a conversation and returns what changes its messages. */
  async function open(first: Line[], props?: React.ComponentProps<typeof MessageScrollerProvider>) {
    let set!: (messages: Line[]) => void
    function Live() {
      const [messages, setMessages] = React.useState(first)
      React.useEffect(() => void (set = setMessages), [])
      return <Chat messages={messages} {...props} />
    }
    await show(<Live />)
    return (messages: Line[]) => flushSync(() => set(messages))
  }
  const box = () => document.querySelector<HTMLElement>("[data-slot=message-scroller-viewport]")!
  const left = () => Math.round(box().scrollHeight - box().clientHeight - box().scrollTop)
  const top = (id: string) =>
    Math.round(
      document.querySelector(`[data-message=${id}]`)!.getBoundingClientRect().top - box().getBoundingClientRect().top
    )
  const scroll = async (to: number) => {
    box().dispatchEvent(new WheelEvent("wheel"))
    box().scrollTop = to
    await wait(80)
  }

  test("opens at the end and stays there while a message grows", async () => {
    const change = await open(lines(0, 20))
    await expect.poll(left).toBe(0)
    change([...lines(0, 20), { id: "new", height: 80 }])
    await expect.poll(left).toBe(0)
    change([...lines(0, 20), { id: "new", height: 400 }])
    await expect.poll(left).toBe(0)
    expect(top("new")).toBeLessThan(0)
  })

  test("does not follow if it is told not to", async () => {
    const change = await open([...lines(0, 20), { id: "new", height: 80 }], { follow: false })
    await settled()
    await expect.poll(left).toBe(0)
    const place = top("new")
    change([...lines(0, 20), { id: "new", height: 400 }])
    await wait(80)
    expect(top("new")).toBe(place)
  })

  test("leaves a reader alone who scrolled up, until the button brings them back", async () => {
    const change = await open(lines(0, 20))
    await scroll(200)
    await settled()
    const place = top("m4")
    change(lines(0, 24))
    await wait(80)
    expect(top("m4")).toBe(place)
    const button = page.getByRole("button", { name: "Scroll to end" })
    await button.click()
    await expect.poll(left).toBe(0)
    expect(document.activeElement).toBe(box())
    await expect.poll(() => button.element()).toHaveAttribute("inert")
    change(lines(0, 26))
    await expect.poll(left).toBe(0)
  })

  test("a question goes to the top and stays there while the answer grows", async () => {
    const before = lines(0, 20)
    const ask = { id: "ask", mine: true }
    const change = await open(before)
    change([...before, ask])
    await expect.poll(() => top("ask")).toBe(64)
    for (const height of [40, 180, 900]) {
      change([...before, ask, { id: "answer", height }])
      await wait(80)
      await settled()
      expect(top("ask")).toBe(64)
    }
    await expect.element(page.getByRole("button", { name: "Scroll to end" })).toBeVisible()
  })

  test.each([0, 120])("older messages above do not move what is being read, from %ipx", async (from) => {
    const change = await open(lines(20, 40), { defaultPosition: "start" })
    await scroll(from)
    await settled()
    const place = top("m24")
    change(lines(0, 40))
    await wait(120)
    await settled()
    expect(Math.abs(top("m24") - place)).toBeLessThanOrEqual(1)
  })

  test("opens at the last question", async () => {
    await show(
      <Chat
        defaultPosition="anchor"
        messages={[...lines(0, 10), { id: "ask", mine: true }, { id: "answer", height: 600 }]}
      />
    )
    await expect.poll(() => top("ask")).toBe(64)
  })

  test("knows what is in view and goes to a message", async () => {
    await show(<Chat messages={lines(0, 20)} defaultPosition="start" peek={0} />)
    await settled()
    await expect.poll(() => texts("output")).toEqual(["m0 m1 m2 m3 m4 m5"])
    await page.getByRole("button", { name: "Show 5" }).click()
    await expect.poll(() => texts("output")).toEqual(["m5 m6 m7 m8 m9 m10"])
  })
})
