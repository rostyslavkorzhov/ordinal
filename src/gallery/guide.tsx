import { Longform } from "@/components/ui/typography"
import { AgentCard } from "@/gallery/agents"
import { Code } from "@/gallery/code"
import { Install } from "@/gallery/install"
import type { Guide as Entry } from "@/gallery/source"

/** Code as it is, apart from two kinds: the prompt for an agent, and a command that adds a package. */
function Block({ code, language }: { code: string; language?: string }) {
  if (language === "prompt") return <AgentCard />
  const [, packages] = /^npm install (.+)$/.exec(code) ?? []
  return packages ? <Install packages={packages} /> : <Code>{code}</Code>
}

/** A guide from docs/. scripts/guides.mjs has turned its text into HTML and left its code as it is. */
export function Guide({ pieces }: { pieces: Entry["pieces"] }) {
  return (
    // English, whatever the direction of the page.
    <div dir="ltr" className="flex w-full max-w-2xl min-w-0 flex-col gap-5">
      {pieces.map((piece, i) =>
        "code" in piece ? (
          <Block key={i} {...piece} />
        ) : (
          <Longform
            key={i}
            className="sm:[&_:is(p,li)_code]:whitespace-nowrap [&_td_code]:whitespace-nowrap"
            dangerouslySetInnerHTML={{ __html: piece.html }}
          />
        )
      )}
    </div>
  )
}
