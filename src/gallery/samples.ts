// Reads the samples out of a demo file as text, for the website and for the files that scripts/build-docs.mjs writes. The
// doc comment above `Page_Demo` holds the title, a full stop and the description; the two halves of the name are the page
// and the sample.

/** The files with the samples. A page can have samples in several of them, and shows them in this order. */
export const sampleFiles = [
  "foundations",
  "materials",
  "actions",
  "labels",
  "forms",
  "pickers",
  "overlays",
  "navigation",
  "layout",
  "data",
  "records",
  "charts",
  "planning",
  "feedback",
  "patterns",
  "tiles",
  "screens",
  "widgets",
  "examples",
  "assistant",
  "writing",
  "website",
  "site",
  "details",
  "parts",
  "options",
]

/** What the npm package is called. A test compares it with package.json. */
export const packageName = "ordinalui"

/** Here a button is in `@/components/ui/button`. Who has installed the package finds it in `ordinalui/button`. */
const asInstalled = (code: string) => code.replace(/"@\/(?:components\/(?:ui\/)?)?([^"]+)"/g, `"${packageName}/$1"`)

export const kebab = (name: string) => name.replace(/(?<=[a-z])(?=[A-Z])/g, "-").toLowerCase()
export const sentence = (name: string) => (name[0].toUpperCase() + name.slice(1)).replaceAll("-", " ")

/** Pages whose component file has another name. */
const elsewhere: Record<string, string> = {
  Icons: "icon",
  SiteBento: "site/features",
  SiteQuotes: "site/features",
}

/** The first page of the documentation. It is at /docs itself. */
const firstPage = "Install"

/** Where a page is: `Button` at /docs/button, `SiteHero` at /docs/site/hero. Its text has `.md` at the end. */
export const addressOf = (page: string) =>
  page === firstPage ? "/docs" : `/docs/${page.startsWith("Site") ? `site/${kebab(page.slice(4))}` : kebab(page)}`

/** The component file a page is about: a path inside src/components, without `ui/` and the ending. */
export const fileOf = (page: string) =>
  elsewhere[page] ?? (page.startsWith("Site") ? `site/${kebab(page.slice(4))}` : kebab(page))

export interface Sample {
  page: string
  /** The name of the function, `Page_Demo`. */
  name: string
  id: string
  title: string
  text: string
  /** Everything the sample needs, ready to paste into a file. */
  code: string
}

const statements = /^(?=(?:export|const|function|type|interface|import)\b|\/\*\*)/m
const declared = /^(?:export )?(?:const|function|type|interface) (?:(\w+)|[[{]([^\]}]+)[\]}])/

/** The names a statement declares. `const [a, b] = list` declares two. */
const namesOf = (statement: string) => {
  const [, one, several] = statement.match(declared) ?? []
  return one ? [one] : (several ?? "").split(",").map((name) => name.trim())
}

/** The code inside the braces of a template. */
const filled = (template: string) => [...template.matchAll(/\$\{([^}]*)\}/g)].map(([, code]) => `(${code})`).join(" ")

/** Only code: without comments, quoted text and the words between two tags. A type such as `Record<A, B>` is no tag. */
const codeOf = (text: string) =>
  text
    .replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, "")
    .replace(/"[^"\n]*"/g, '""')
    .replace(/`[^`]*`/g, filled)
    .replace(/(?<!=)>(?![^<>{}]*\n\s*(?:const|return)\b)[^<>{}]*(?=[<{])/g, ">")
    .replace(/\}[^<>{}=()[\]\n]*(?=[<{])/g, "}")

/** Whether code refers to a name. A key, a prop or a field that happens to be called the same does not count. */
const uses = (code: string, name: string) =>
  new RegExp(`(?<![\\w$-])(?<!(?<!\\.\\.)\\.)${name}(?![\\w$-]|:|=[^=>])`).test(code)

/** Leaves out what is not used: of an import, and of `const [a, b] = list`. Null when nothing is left. */
function trim(statement: string, used: (name: string) => boolean) {
  const [, start, all, list, from] = statement.match(/^(import(?: type)?) (\* as \w+|\{([^}]*)\}) from (".*")/) ?? []
  if (from && !list) return used(all.slice(5)) ? `${start} ${all} from ${from}` : null
  if (from) {
    const names = list
      .split(",")
      .map((name) => name.trim())
      .filter((name) => name && used(name.replace(/^type |.* as /g, "")))
    if (!names.length) return null
    const short = `${start} { ${names.join(", ")} } from ${from}`
    return short.length > 100 ? `${start} {\n${names.map((name) => `  ${name},`).join("\n")}\n} from ${from}` : short
  }
  return statement.replace(/^const \[([^\]]+)\](?= = \w+$)/, (_, names: string) => {
    const kept = names.split(",").map((name) => (used(name.trim()) ? name.trim() : ""))
    while (kept.length && !kept.at(-1)) kept.pop()
    return `const [${kept.join(", ")}]`
  })
}

const params = String.raw`(?:async )?(?:\w+|\((?:[^()]|\([^()]*\))*\))`
const handedOver = new RegExp(`[{:]\\s*${params}(?:: [\\w.<>[\\]]+)? =>`)
const ownFunction = new RegExp(
  String.raw`\bfunction ([a-z]\w*)\(|\bconst ([a-z]\w*) = ${params}(?:: [\w.<>[\]]+)? =>`,
  "g"
)

/**
 * Hooks, and functions that are handed to a component, only work in the browser. Next.js wants to be told.
 * A date that a server makes can be another day for the reader.
 */
const isForBrowser = (code: string) =>
  /\buse[A-Z]\w*[<(]|\bnew Date\(/.test(code) ||
  handedOver.test(code) ||
  [...code.matchAll(ownFunction)].some(([, a, b]) => new RegExp(`(?:=\\{|: )${a ?? b}\\b(?!\\()`).test(code))

// `Card_Section` would otherwise be called like the part it shows.
const asComponent = (code: string) =>
  code.replace(/\b([A-Z]\w*)_([A-Z]\w*)\b/g, (_, page, name) => `${page === "Examples" ? "" : page}${name}Example`)

/** The file a sample goes into when another sample needs it. */
export const fileName = (name: string) => kebab(asComponent(name))

export function samplesIn(text: string): Sample[] {
  const parts = text.split(statements).map((part) => part.trim())
  const imports = parts
    .filter((part) => part.startsWith("import") && !part.includes("/gallery/demos/"))
    .map(asInstalled)
  const helpers = new Map(
    parts
      .filter((part) => /^(const|function|type|interface)\b/.test(part))
      .flatMap((part) => namesOf(part).map((name) => [name, part]))
  )
  return parts.flatMap((part, i) => {
    const name = part.match(/^export function ((\w+)_(\w+))\(/)
    if (!name) return []
    const [, full, page, short] = name
    const comment = parts[i - 1].startsWith("/**") ? parts[i - 1].replace(/^\/\*\*|\s*\*\/$|\n \*/g, "").trim() : ""
    const [, title, description] = comment.match(/^(.+?)[.?]( .*)?$/) ?? []
    const seen = new Set<string>()
    const needed: string[] = []
    const collect = (code: string) => {
      for (const [helper, body] of helpers) {
        if (seen.has(body) || !uses(codeOf(code), helper)) continue
        seen.add(body)
        collect(body)
        needed.push(body)
      }
    }
    collect(part)
    const bare = codeOf([...needed, part].join("\n\n"))
    const used = (name: string) => uses(bare, name)
    const others = [...new Set(bare.match(/\b[A-Z]\w*_[A-Z]\w*\b/g))].filter((other) => other !== full)
    const head = [
      ...imports.map((line) => trim(line, used)),
      ...others.map(
        (other) =>
          `import { ${other} } from "./${fileName(other)}" // a sample on the page "${sentence(kebab(other.split("_")[0]))}"`
      ),
    ].filter(Boolean)
    // The chart library has no word of its own on where it runs.
    const client = isForBrowser(bare) || head.some((line) => line!.endsWith(`from "recharts"`))
    const body = [
      ...needed.map((helper) => trim(helper, (name) => bare.split(new RegExp(`\\b${name}\\b`)).length > 2)),
      part,
    ]
    return [
      {
        page,
        name: full,
        id: short,
        title: title ?? sentence(kebab(short)),
        text: description?.trim() ?? "",
        code: asComponent([client && `"use client"`, head.join("\n"), ...body].filter(Boolean).join("\n\n")),
      },
    ]
  })
}
