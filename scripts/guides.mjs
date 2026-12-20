// The guides in docs/. They are written by hand, apart from the table of contrast values, and shown in three places: in
// the repository, in the documentation, and next to the component files for tools that read text.
import { readFileSync } from "node:fs"
import { Marked } from "marked"

import { addressOf, kebab } from "../src/gallery/samples.ts"
import { belowRecommended } from "./contrast.mjs"

const names = ["install", "nextjs", "principles", "tokens", "accessibility", "writing", "right-to-left"]
/** The page in the documentation: `right-to-left` is `RightToLeft`. */
const pageOf = (name) => name.replace(/(?:^|-)([a-z])/g, (_, letter) => letter.toUpperCase())

const table = (rows) => rows.map((row) => `| ${row.join(" | ")} |`).join("\n")
const contrast = () =>
  table([
    ["What", "Token", "Light", "Dark", "Recommended"],
    ["---", "---", "---", "---", "---"],
    ...belowRecommended().map(([what, token, ...values]) => [what, `\`${token}\``, ...values]),
  ])
const marks = /(<!-- contrast -->)[\s\S]*(<!-- \/contrast -->)/

/** What the address of a heading ends with. */
const idOf = (page, text) =>
  `${page}-${kebab(text)
    .replace(/[^a-z]+/g, "-")
    .replace(/^-|-$/g, "")}`

/** The text of a guide with its table brought up to date. */
const textOf = (name) =>
  readFileSync(`docs/${name}.md`, "utf8").replace(marks, (_, start, end) => `${start}\n\n${contrast()}\n\n${end}`)

/**
 * A guide as pieces: text becomes HTML, and code stays code, so that the documentation can offer to copy it. Headings with
 * a number in front are steps. Headings of the fourth level are ways to do the same thing, and people choose one.
 */
function piecesOf(name, text) {
  const page = pageOf(name)
  const headings = []
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth, text }) {
        const id = idOf(page, text)
        if (depth === 2) headings.push({ id, title: text })
        return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`
      },
      // A wide table scrolls by itself on a phone. The frame can take the focus, so that the arrow keys scroll it, too.
      table(token) {
        const row = (cells, tag) =>
          `<tr>${cells.map((cell) => `<${tag}>${this.parser.parseInline(cell.tokens)}</${tag}>`).join("")}</tr>`
        return `<div class="longform-scroll" role="group" aria-label="Table" tabindex="0"><table><thead>${row(token.header, "th")}</thead><tbody>${token.rows.map((cells) => row(cells, "td")).join("")}</tbody></table></div>\n`
      },
      link({ href, tokens }) {
        const guide = /^([a-z-]+)\.md$/.exec(href)?.[1]
        return `<a href="${guide ? addressOf(pageOf(guide)) : href}">${this.parser.parseInline(tokens)}</a>`
      },
    },
  })
  const pieces = []
  /** What is being filled: the guide itself, then a step in it, then a way in that. */
  const open = [{ depth: 0, pieces }]
  let run = []
  const flush = () => {
    if (run.length) open.at(-1).pieces.push({ html: marked.parser(Object.assign(run, { links: {} })).trim() })
    run = []
  }
  for (const token of marked.lexer(text.replace(/<!--.*?-->\n*/g, ""))) {
    if (token.type === "space") continue
    if (token.type === "code") {
      flush()
      open.at(-1).pieces.push({ code: token.text, language: token.lang })
      continue
    }
    if (token.type === "heading") {
      flush()
      while (open.at(-1).depth >= token.depth) open.pop()
      const kind = token.depth === 4 ? "ways" : /^\d+\. /.test(token.text) ? "steps" : undefined
      if (kind) {
        const around = open.at(-1).pieces
        if (!around.at(-1)?.[kind]) around.push({ [kind]: [] })
        const part = { id: idOf(page, token.text), title: token.text.replace(/^\d+\. /, ""), pieces: [] }
        around.at(-1)[kind].push(part)
        open.push({ depth: token.depth, pieces: part.pieces })
        continue
      }
    }
    run.push(token)
  }
  flush()
  return { pieces, headings }
}

export const guides = () =>
  names.map((name) => {
    const text = textOf(name)
    const [, title, lead, body] = /^# (.+)\n\n((?:.+\n)+)([\s\S]*)$/.exec(text)
    return { name, text, id: pageOf(name), title, lead: lead.replace(/\s+/g, " ").trim(), ...piecesOf(name, body) }
  })
