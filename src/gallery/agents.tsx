"use client"

import * as React from "react"
import { ArrowUpRight01Icon, Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { BrandMark, type BrandName } from "@/gallery/marks"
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
const apps: { name: string; mark: BrandName; link: (text: string) => string }[] = [
  { name: "Claude Code", mark: "claude", link: (text) => `claude://code/new?q=${text}` },
  { name: "Codex", mark: "openai", link: (text) => `codex://new?prompt=${text}` },
  // Called Cursor until the end of 2026. The sign stayed.
  { name: "Grok Build", mark: "cursor", link: (text) => `https://cursor.com/link/prompt?text=${text}` },
  {
    name: "Copilot",
    mark: "copilot",
    link: (text) =>
      `https://github.com/copilot/app/launch?open=${encodeURIComponent(`ghapp://session/new?prompt=${text}`)}`,
  },
]

const tile = "vstack items-center gap-2 rounded-xl pt-4 pb-3 text-xs font-medium whitespace-nowrap"

/**
 * The prompt with a button that copies it, and below it the apps that can take it over. They run on a computer. On a
 * phone their signs only say which ones it works with.
 */
export function AgentCard({ className, ...props }: React.ComponentProps<"div">) {
  const [copied, copy] = useCopy()
  const [opened, setOpened] = React.useState<string>()
  return (
    <div
      data-slot="agent-card"
      className={cn("vstack rounded-2xl border ground-card text-start", className)}
      {...props}
    >
      <div className="vstack gap-4 p-4 sm:p-5">
        <p className="text-sm/6 text-pretty [&_code]:wrap-anywhere">
          <Sentence>{prompt}</Sentence>
        </p>
        <div className="hstack gap-3">
          <Button
            size="sm"
            onClick={() => {
              setOpened(undefined)
              void copy(prompt)
            }}
          >
            <Icon data-icon="inline-start" icon={copied ? Tick02Icon : Copy01Icon} />
            Copy prompt
          </Button>
          <p role="status" className="take-rest small-print text-pretty">
            {opened
              ? `The prompt is copied, too. If ${opened} does not open, paste it there.`
              : copied
                ? "Copied. Paste it into the agent of your project."
                : "Then paste it into the agent of your project."}
          </p>
        </div>
      </div>
      <div className="border-t p-1.5">
        <p className="px-2.5 pt-2 small-print sm:px-3.5">
          <span className="max-sm:hidden">Or open it there. You choose the project and send it yourself.</span>
          <span className="sm:hidden">Works with these, and with every other agent.</span>
        </p>
        <ul className="mt-1.5 grid grid-cols-4">
          {apps.map(({ name, mark, link }) => {
            const href = link(encodeURIComponent(prompt))
            const inside = (
              <>
                <BrandMark name={mark} className="size-6" />
                {name}
              </>
            )
            return (
              <li key={name}>
                <a
                  href={href}
                  {...(href.startsWith("https:") && { target: "_blank", rel: "noreferrer" })}
                  onClick={() => {
                    setOpened(name)
                    void copy(prompt)
                  }}
                  className={cn(
                    tile,
                    "group/app relative focus-glow transition-colors duration-quick hover:bg-(--surface-hover) max-sm:hidden"
                  )}
                >
                  {inside}
                  <Icon
                    flip
                    icon={ArrowUpRight01Icon}
                    className="absolute end-2 top-2 size-3.5 text-muted-foreground opacity-0 transition-opacity duration-quick group-hover/app:opacity-100 group-focus-visible/app:opacity-100"
                  />
                </a>
                <span className={cn(tile, "sm:hidden")}>{inside}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
