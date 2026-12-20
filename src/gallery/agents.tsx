"use client"

import * as React from "react"
import { ArrowUpRight01Icon, Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Sentence } from "@/gallery/sentence"
import { useCopy } from "@/hooks/use-copy"
import { cn } from "@/lib/utils"

/**
 * What people give to an agent. The package brings its own documentation, so this stays short and is still right in the
 * next version. docs/install.md and the README hold the same words, and a test compares them.
 */
export const prompt =
  "Set up the Ordinal design system in this project. Install the npm package `ordinalui`, then read `node_modules/ordinalui/dist/llms.txt` and follow it. Build the interface with its components from now on. When it works, show me a page with a button."

/** The apps that can start with a prompt from a link. They fill it in, and people send it themselves. */
const apps: { name: string; link: (text: string) => string }[] = [
  { name: "Claude Code", link: (text) => `claude://code/new?q=${text}` },
  { name: "Codex", link: (text) => `codex://new?prompt=${text}` },
  // Called Cursor until the end of 2026.
  { name: "Grok Build", link: (text) => `https://cursor.com/link/prompt?text=${text}` },
  {
    name: "Copilot",
    link: (text) =>
      `https://github.com/copilot/app/launch?open=${encodeURIComponent(`ghapp://session/new?prompt=${text}`)}`,
  },
]

/** The prompt, a button that copies it, and the apps that can take it over. They run on a computer, not on a phone. */
export function AgentCard({ className, ...props }: React.ComponentProps<"div">) {
  const [copied, copy] = useCopy()
  const [opened, setOpened] = React.useState<string>()
  return (
    <div
      data-slot="agent-card"
      className={cn("vstack gap-4 rounded-2xl border ground-card p-4 text-start", className)}
      {...props}
    >
      <p className="text-sm/6 text-pretty [&_code]:wrap-anywhere">
        <Sentence>{prompt}</Sentence>
      </p>
      <div className="vstack gap-2">
        <div className="-ms-px hstack flex-wrap gap-1">
          <Button
            size="sm"
            className="sm:me-1"
            onClick={() => {
              setOpened(undefined)
              void copy(prompt)
            }}
          >
            <Icon data-icon="inline-start" icon={copied ? Tick02Icon : Copy01Icon} />
            Copy prompt
          </Button>
          {apps.map(({ name, link }) => {
            const href = link(encodeURIComponent(prompt))
            return (
              <Button
                key={name}
                variant="ghost"
                size="sm"
                className="max-sm:hidden"
                onClick={() => {
                  setOpened(name)
                  void copy(prompt)
                }}
                render={<a href={href} {...(href.startsWith("https:") && { target: "_blank", rel: "noreferrer" })} />}
              >
                {name}
                <Icon flip data-icon="inline-end" icon={ArrowUpRight01Icon} className="text-muted-foreground" />
              </Button>
            )
          })}
        </div>
        <p role="status" className="small-print text-pretty">
          {opened ? (
            `The prompt is copied, too. If ${opened} does not open, paste it there.`
          ) : copied ? (
            "Copied. Paste it into the agent of your project."
          ) : (
            <>
              <span className="max-sm:hidden">
                Copy it, or open it in an app. You choose the project there and send it yourself.
              </span>
              <span className="sm:hidden">Copy it and send it to the agent of your project.</span>
            </>
          )}
        </p>
      </div>
    </div>
  )
}
