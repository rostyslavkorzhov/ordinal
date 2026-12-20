"use client"

import * as React from "react"

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
} from "@/components/ui/code-block"
import { Segment, SegmentItem } from "@/components/ui/segment"

const managers = { npm: "npm install", pnpm: "pnpm add", yarn: "yarn add", bun: "bun add" }
type Manager = keyof typeof managers

/** The command that brings a package, for the tool people use. */
export function Install({ packages, className }: { packages: string; className?: string }) {
  const [manager, setManager] = React.useState<Manager>("npm")
  const command = `${managers[manager]} ${packages}`
  return (
    <CodeBlock size="sm" dir="ltr" className={className}>
      <CodeBlockHeader>
        <Segment
          size="xs"
          aria-label="Package manager"
          value={manager}
          onValueChange={(next) => setManager(next as Manager)}
        >
          {Object.keys(managers).map((name) => (
            <SegmentItem key={name} value={name}>
              {name}
            </SegmentItem>
          ))}
        </Segment>
        <CodeBlockActions>
          <CodeBlockCopyButton value={command} label="Copy the command" />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>{command}</CodeBlockContent>
    </CodeBlock>
  )
}
