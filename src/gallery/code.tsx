import * as React from "react"

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockLine,
} from "@/components/ui/code-block"

// Comments, strings, tags, keywords. Enough to read a sample, and nothing to download.
const grammar =
  /(\/\*[^]*?\*\/|\/\/.*)|("(?:[^"\\\n]|\\.)*"|(?<!\w)'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|((?<=<\/?)[A-Za-z][\w.]*)|\b(import|from|export|function|const|let|return|if|else|type|interface|as|new|true|false|null|undefined|typeof|satisfies|for|of|in)\b/g
const colours = [
  "text-subtle-foreground",
  "hue-emerald text-hue-soft-foreground",
  "hue-blue text-hue-soft-foreground",
  "hue-violet text-hue-soft-foreground",
]

function paint(code: string) {
  const lines: React.ReactNode[][] = [[]]
  const add = (text: string, className?: string) =>
    text.split("\n").forEach((piece, i) => {
      if (i) lines.push([])
      const line = lines.at(-1)!
      if (piece)
        line.push(
          className ? (
            <span key={line.length} className={className}>
              {piece}
            </span>
          ) : (
            piece
          )
        )
    })
  let end = 0
  for (const match of code.matchAll(grammar)) {
    add(code.slice(end, match.index))
    add(match[0], colours[match.slice(1).findIndex((group) => group !== undefined)])
    end = match.index + match[0].length
  }
  add(code.slice(end))
  return lines
}

export function Code({ children, className }: { children: string; className?: string }) {
  const lines = React.useMemo(() => paint(children), [children])
  return (
    <CodeBlock size="sm" className={className}>
      <CodeBlockActions>
        <CodeBlockCopyButton value={children} />
      </CodeBlockActions>
      <CodeBlockContent className="max-h-128">
        {lines.map((line, i) => (
          <CodeBlockLine key={i}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}
