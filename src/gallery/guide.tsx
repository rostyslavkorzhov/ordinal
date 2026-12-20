"use client"

import * as React from "react"

import { Segment, SegmentItem } from "@/components/ui/segment"
import { Step, Steps } from "@/components/ui/steps"
import { Longform } from "@/components/ui/typography"
import { AgentCard } from "@/gallery/agents"
import { Code } from "@/gallery/code"
import { Install } from "@/gallery/install"
import { results } from "@/gallery/results"
import type { Part, Piece } from "@/gallery/source"

/**
 * Code as it is, apart from three kinds: the prompt for an agent, a command that adds a package, and a component we have
 * here as well. That one stands above its code.
 */
function Block({ code, language }: { code: string; language?: string }) {
  if (language === "prompt") return <AgentCard />
  const [, packages] = /^npm install (.+)$/.exec(code) ?? []
  if (packages) return <Install packages={packages} />
  const Result = results[/^export function (\w+)/m.exec(code)?.[1] ?? ""]
  if (!Result) return <Code>{code}</Code>
  return (
    <div className="overflow-clip rounded-2xl border">
      <div className="centered border-b bg-subtle p-8 *:data-[slot=card]:w-full *:data-[slot=card]:max-w-72">
        <Result />
      </div>
      <Code className="rounded-none border-0">{code}</Code>
    </div>
  )
}

function Ways({ ways }: { ways: Part[] }) {
  const [chosen, setChosen] = React.useState(ways[0].id)
  return (
    <div className="vstack gap-4">
      <Segment aria-label="Which one fits" value={chosen} onValueChange={setChosen} className="self-start">
        {ways.map(({ id, title }) => (
          <SegmentItem key={id} value={id}>
            {title}
          </SegmentItem>
        ))}
      </Segment>
      <Pieces pieces={ways.find(({ id }) => id === chosen)!.pieces} />
    </div>
  )
}

/** They are instructions, so none of them is the one somebody is at. */
function Numbered({ steps }: { steps: Part[] }) {
  return (
    <Steps current={0} orientation="vertical" className="[--steps-gap:2.5rem]">
      {steps.map(({ id, title, pieces }) => (
        <Step
          key={id}
          className="gap-4 *:data-[slot=step-content]:pe-0"
          title={
            <h3 id={id} className="scroll-mt-4 text-base font-semibold text-foreground">
              {title}
            </h3>
          }
        >
          <div className="vstack gap-4 pt-3">
            <Pieces pieces={pieces} />
          </div>
        </Step>
      ))}
    </Steps>
  )
}

function Pieces({ pieces }: { pieces: Piece[] }) {
  return pieces.map((piece, i) =>
    "code" in piece ? (
      <Block key={i} {...piece} />
    ) : "steps" in piece ? (
      <Numbered key={i} steps={piece.steps} />
    ) : "ways" in piece ? (
      <Ways key={i} ways={piece.ways} />
    ) : (
      <Longform
        key={i}
        // A new section starts with more air than the next paragraph.
        className="not-first:has-[>h2:first-child]:mt-8 sm:[&_:is(p,li)_code]:whitespace-nowrap [&_td_code]:whitespace-nowrap"
        dangerouslySetInnerHTML={{ __html: piece.html }}
      />
    )
  )
}

/** A guide from docs/. scripts/guides.mjs has turned its text into HTML and left its code as it is. */
export function Guide({ pieces }: { pieces: Piece[] }) {
  return (
    // English, whatever the direction of the page.
    <div dir="ltr" className="flex w-full max-w-2xl min-w-0 flex-col gap-5">
      <Pieces pieces={pieces} />
    </div>
  )
}
