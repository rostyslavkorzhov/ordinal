import * as React from "react"
import {
  BicycleIcon,
  Calendar03Icon,
  Copy01Icon,
  Delete02Icon,
  DragDropVerticalIcon,
  File01Icon,
  Invoice01Icon,
  PencilEdit02Icon,
  PlusSignIcon,
  Search01Icon,
} from "@hugeicons/core-free-icons"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Block, BlockHandle, BlockInsert, BlockTitle } from "@/components/ui/block"
import { Button } from "@/components/ui/button"
import { Response } from "@/components/ui/chain-of-thought"
import { Comment, CommentAnchor, CommentBlock, CommentComposer, CommentThread } from "@/components/ui/comment"
import { Icon } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Source, Sources } from "@/components/ui/sources"
import { Suggestion, Suggestions } from "@/components/ui/suggestion"
import { TableOfContents, type ContentsEntry } from "@/components/ui/table-of-contents"
import { Longform } from "@/components/ui/typography"
import { people, type Person } from "@/components/samples/data"

const [ines, tomasz, , jonas] = people

function Face({ person }: { person: Person }) {
  return (
    <Avatar size="sm" color={person.color}>
      <AvatarFallback>{person.initials}</AvatarFallback>
    </Avatar>
  )
}

/** Next to the text. The words it is about are marked, and the thread opens beside them. */
export function Comment_Thread() {
  const [open, setOpen] = React.useState(true)
  const [resolved, setResolved] = React.useState(false)
  const [replies, setReplies] = React.useState<string[]>([])
  return (
    <div className="grid w-full max-w-3xl grid-cols-[minmax(0,1fr)] items-start gap-8 md:grid-cols-[minmax(0,1fr)_20rem]">
      <Longform size="sm">
        <p>
          The school brings its bikes every autumn. Each one gets{" "}
          <CommentAnchor active={open} onClick={() => setOpen(!open)}>
            new pads and a fresh chain
          </CommentAnchor>
          , and a test ride before it goes back. Payment is due two weeks after the last bike.
        </p>
      </Longform>
      {open && (
        <CommentThread quote="new pads and a fresh chain" resolved={resolved} onResolvedChange={setResolved}>
          <Comment avatar={<Face person={ines} />} author={ines.name} time="09:12" dateTime="2026-09-17T09:12">
            Every bike? Last year half of the chains were still fine.
          </Comment>
          <Comment avatar={<Face person={tomasz} />} author={tomasz.name} time="09:40" dateTime="2026-09-17T09:40">
            We can measure them first. That takes a minute per bike.
          </Comment>
          {replies.map((reply, index) => (
            <Comment key={index} avatar={<Face person={jonas} />} author={jonas.name} time="now">
              {reply}
            </Comment>
          ))}
          {!resolved && <CommentComposer onSend={(text) => setReplies([...replies, text])} />}
        </CommentThread>
      )}
    </div>
  )
}

/** On a whole paragraph or picture. A mark above its corner with the number of comments. */
export function Comment_Blocks() {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="flex w-full max-w-xl flex-col gap-4 pt-2">
      <CommentBlock count={2} active={open} onOpen={() => setOpen(!open)}>
        <Longform size="sm">
          <p>Payment is due two weeks after the last bike went back. Reminders go out after another week.</p>
        </Longform>
      </CommentBlock>
      <Longform size="sm">
        <p>Either side can end the contract until 30 November, in writing.</p>
      </Longform>
    </div>
  )
}

/** Blocks of a document. Point at one to see its handle, its frame and the line that adds another. */
export function Block_Form() {
  const [selected, setSelected] = React.useState("bike")
  const [blocks, setBlocks] = React.useState(["bike", "problem", "date"])
  const questions: Record<string, { title: string; required?: boolean; field: React.ReactNode }> = {
    bike: {
      title: "Which bike is it?",
      required: true,
      field: <Input variant="subtle" aria-label="Which bike is it?" placeholder="Make, colour or frame number" />,
    },
    problem: {
      title: "What is wrong with it?",
      field: (
        <RadioGroup aria-label="What is wrong with it?">
          {["It makes a noise", "The brakes are weak", "Something else"].map((answer) => (
            <label key={answer} className="flex items-center gap-2 text-sm">
              <RadioGroupItem value={answer} /> {answer}
            </label>
          ))}
        </RadioGroup>
      ),
    },
    date: {
      title: "When do you need it back?",
      field: <Input variant="subtle" aria-label="When do you need it back?" type="date" />,
    },
    note: {
      title: "Anything else?",
      field: <Input variant="subtle" aria-label="Anything else?" placeholder="Your answer" />,
    },
  }
  return (
    <div className="flex w-full max-w-lg flex-col gap-1 ps-10">
      {blocks.map((id) => (
        <React.Fragment key={id}>
          <Block selected={selected === id} onClick={() => setSelected(id)}>
            <BlockHandle>
              <Button variant="muted" size="icon-xs" aria-label="Move this block">
                <Icon icon={DragDropVerticalIcon} />
              </Button>
            </BlockHandle>
            <div className="flex flex-col gap-2 py-1">
              <BlockTitle required={questions[id].required}>{questions[id].title}</BlockTitle>
              {questions[id].field}
            </div>
          </Block>
          {!blocks.includes("note") && (
            <BlockInsert onClick={() => setBlocks(blocks.flatMap((one) => (one === id ? [one, "note"] : [one])))} />
          )}
        </React.Fragment>
      ))}
      <Button className="mt-6 self-start">Send</Button>
    </div>
  )
}

const chapters: ContentsEntry[] = [
  { id: "toc-what", title: "What we do" },
  { id: "toc-price", title: "What it costs", level: 2 },
  { id: "toc-time", title: "How long it takes" },
  { id: "toc-end", title: "When it ends" },
]

/** Where am I in a long text. The grey ground follows while the text scrolls, and a click jumps there. */
export function TableOfContents_Contract() {
  const text = React.useRef<HTMLDivElement>(null)
  return (
    <div className="grid w-full max-w-3xl gap-8 md:grid-cols-[minmax(0,1fr)_12rem]">
      <div ref={text} tabIndex={0} role="region" aria-label="Contract" className="h-72 overflow-y-auto pe-4">
        <Longform size="sm">
          <h2 id="toc-what">What we do</h2>
          <p>
            We take in all bikes in the first week of October, check every point of the list and repair what we find.
          </p>
          <p>Work that costs more than €60 per bike waits until the school has agreed to it.</p>
          <h3 id="toc-price">What it costs</h3>
          <p>The check is €38 per bike. Parts are billed at the price of the list. The pick-up is free within 20 km.</p>
          <h2 id="toc-time">How long it takes</h2>
          <p>Two weeks for up to 20 bikes. If parts are missing, the rest goes back first.</p>
          <p>A bike that the school needs earlier can jump the line. Say so when we pick it up.</p>
          <h2 id="toc-end">When it ends</h2>
          <p>Either side can end the contract until 30 November, in writing. After that it runs for another year.</p>
          <p>Open orders are finished and billed in any case.</p>
        </Longform>
      </div>
      <TableOfContents
        entries={chapters}
        root={text}
        onNavigate={(id) => {
          const target = text.current?.querySelector<HTMLElement>(`#${id}`)
          if (target && text.current) text.current.scrollTo({ top: target.offsetTop - text.current.offsetTop })
        }}
      />
    </div>
  )
}

/** At the start of a document. A plain list of its chapters, indented by level. */
export function TableOfContents_Plain() {
  return (
    <div className="w-full max-w-md">
      <Longform size="sm">
        <h1>Autumn service for the school</h1>
        <TableOfContents
          variant="plain"
          entries={chapters}
          label="Chapters"
          onNavigate={(id) => document.getElementById(id)?.scrollIntoView({ block: "nearest" })}
        />
        <p>This contract covers all 24 bikes of the school and runs from October to March.</p>
      </Longform>
    </div>
  )
}

/** Next to a prompt. Small buttons that wrap. Long ones are cut at the width of the row. */
export function Suggestion_Row() {
  return (
    <Suggestions aria-label="Often asked">
      <Suggestion>What is due today?</Suggestion>
      <Suggestion>Which parts run out this week?</Suggestion>
      <Suggestion icon={<Icon icon={PencilEdit02Icon} />}>Write to Halden Couriers</Suggestion>
    </Suggestions>
  )
}

/** Under an answer. The arrow says that it goes on from here. An icon of your own takes its place. */
export function Suggestion_List() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Response>
        <p>Nine orders need an 11 speed chain, and three are left on the shelf.</p>
      </Response>
      <Suggestions layout="list" aria-label="What comes next">
        <Suggestion>Which of the nine are due first?</Suggestion>
        <Suggestion>Compare with the stock at Harbour Street</Suggestion>
        <Suggestion icon={<Icon icon={Invoice01Icon} />}>Order 12 chains from Nordwheel</Suggestion>
      </Suggestions>
    </div>
  )
}

/** On an empty page. An icon, what you get, and one line about it. */
export function Suggestion_Cards() {
  return (
    <Suggestions layout="cards" aria-label="Ways to start" className="w-full max-w-2xl">
      <Suggestion icon={<Icon icon={Search01Icon} />} description="Orders, parts and customers">
        Look something up
      </Suggestion>
      <Suggestion icon={<Icon icon={PencilEdit02Icon} />} description="In the language of the customer">
        Write a message
      </Suggestion>
      <Suggestion icon={<Icon icon={Calendar03Icon} />} description="For both shops">
        Plan next week
      </Suggestion>
    </Suggestions>
  )
}

/** Below an answer. The marks show what kinds there are, and the list opens while the pointer rests on them. */
export function Sources_Answer() {
  return (
    <div className="flex max-w-md flex-col gap-2">
      <Response>
        <p>The school has paid for the service until December. The kids’ bikes are part of the contract.</p>
      </Response>
      <div className="flex items-center gap-1.5">
        <Button variant="muted" size="icon-sm" aria-label="Copy the answer">
          <Icon icon={Copy01Icon} />
        </Button>
        <Sources title="3 sources">
          <Source icon={<Icon icon={File01Icon} />} title="School contract.pdf" meta="Page 4" href="#Sources" />
          <Source
            icon={<Icon icon={Invoice01Icon} />}
            color="violet"
            title="Invoice 2025-118"
            meta="€1,740"
            href="#Sources"
          />
          <Source
            icon={<Icon icon={BicycleIcon} />}
            color="teal"
            title="Order WO-1040"
            meta="Riverside School"
            href="#Sources"
          />
        </Sources>
      </div>
    </div>
  )
}

/** In place. `inline` folds the list out below the line, for text that is read next to its sources. */
export function Sources_Inline() {
  return (
    <Sources variant="inline" title="3 sources" defaultOpen className="max-w-md">
      <Source icon={<Icon icon={File01Icon} />} title="School contract.pdf" meta="Page 4" href="#Sources" />
      <Source icon={<Icon icon={Invoice01Icon} />} title="Invoice 2025-118" meta="€1,740" href="#Sources" />
      <Source icon={<Icon icon={BicycleIcon} />} title="Order WO-1040" meta="Riverside School" href="#Sources" />
    </Sources>
  )
}

/** Four sizes of text. Everything inside scales with it: headings, gaps, lists and code. */
export function Typography_LongformSizes() {
  return (
    <div className="grid w-full gap-8 md:grid-cols-3">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Longform key={size} size={size}>
          <h3>Before the test ride</h3>
          <p>
            Check the <strong>brakes</strong> first, then the <a href="#Typography">gears</a>.
          </p>
          <ul>
            <li>Pull both levers</li>
            <li>Shift through all gears</li>
          </ul>
        </Longform>
      ))}
    </div>
  )
}

/** Tools for a block. They float at its corner and only show while it has the focus. */
export function Block_Tools() {
  return (
    <Block selected className="ms-10 max-w-md">
      <BlockHandle align="center">
        <Button variant="muted" size="icon-xs" aria-label="Add a block">
          <Icon icon={PlusSignIcon} />
        </Button>
        <Button variant="muted" size="icon-xs" aria-label="Delete this block">
          <Icon icon={Delete02Icon} />
        </Button>
      </BlockHandle>
      <p className="py-1 text-sm">
        A paragraph that is selected. The buttons sit in the margin, so the text never moves.
      </p>
    </Block>
  )
}
