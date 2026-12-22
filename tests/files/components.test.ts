import ts from "typescript"
import { describe, expect, test } from "vitest"

import { unknownClasses } from "../../scripts/check-classes.mjs"
import { unseen } from "../../scripts/coverage.mjs"
import { components, json, read } from "../support/files.ts"

test("every class name means something", async () => {
  expect(await unknownClasses()).toEqual([])
})

test("every part is shown in a sample", () => {
  expect(unseen()).toEqual([])
})

describe("every component is documented", () => {
  const ids = components.map(({ id }) => id).sort()
  test("what it is, in about.json", () => {
    expect(Object.keys(json("src/gallery/about.json")).sort()).toEqual(ids)
  })
  test("how to use it, in guide.md", () => {
    const sections = [...read("src/gallery/guide.md").matchAll(/^## (.+)$/gm)].map(([, name]) => name)
    expect(sections.filter((name) => !name.startsWith("keys/")).sort()).toEqual(ids)
  })
})

// The line tells frameworks with server components that a file belongs to the browser. `usePart` and `useRender` only put
// props together, a server can do that, too.
test("whoever uses a hook says so in the first line", () => {
  const hook = /\b(?:React\.)?use(?!Render\b|Part\b)[A-Z]\w*[<(]|\bReact\.(?:use|createContext)[<(]/
  const silent = components.filter(({ text }) => hook.test(text) && !text.startsWith('"use client"\n'))
  expect(silent.map(({ file }) => file)).toEqual([])
})

// `{...props}` after a `ref` takes its place: as soon as a project asks for the element, the part has lost it. Then
// something stops working, or the page goes blank. So the part takes the `ref` out and passes on what it has itself.
test("a part that needs its own element shares it with a project", () => {
  const lost = components.flatMap(({ file, text }) => {
    const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
    const found: string[] = []
    const visit = (node: ts.Node) => {
      if (ts.isJsxAttributes(node) && node.properties.some((one) => one.name?.getText() === "ref")) {
        const part = ts.findAncestor(node, ts.isFunctionDeclaration)
        const props = part?.parameters[0]
        const given: readonly ts.BindingElement[] =
          props && ts.isObjectBindingPattern(props.name) ? props.name.elements : []
        const rest = given.find((one) => one.dotDotDotToken)?.name.getText()
        const spread = node.properties.some((one) => ts.isJsxSpreadAttribute(one) && one.expression.getText() === rest)
        const taken = given.some((one) => (one.propertyName ?? one.name).getText() === "ref")
        // Its type can say that there is no `ref` to give.
        if (spread && !taken && !props?.type?.getText().includes('"ref"')) found.push(`${file}: ${part?.name?.text}`)
      }
      ts.forEachChild(node, visit)
    }
    visit(source)
    return found
  })
  expect(lost).toEqual([])
})

/** Places where a shade of the palette is right, and why. */
const shades: Record<string, string> = {
  "site/hero": "text and veil on a picture, which is the same in both themes",
}
test("colours come from tokens", () => {
  const shade =
    /(?:bg|text|border|ring|fill|stroke|from|to|via|outline|shadow|divide)-(?:neutral|gray|slate|zinc|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d+/
  const found = components.filter(({ text }) => shade.test(text)).map(({ id }) => id)
  expect(found.sort()).toEqual(Object.keys(shades).sort())
})

/**
 * What differs between the themes is a token with two values. A `dark:` class beats every state of the same part, so that
 * a pressed button in the dark looks like one that is not. These set something that has no state, and why.
 */
const themed: Record<string, string> = {
  effort: "how strong the sparks are, which is a number and no colour",
  input: "how the light of a word that dissolves mixes with the ground",
}
test("a component does not know which theme it is in", () => {
  const found = components.filter(({ text }) => /(?<![\w-])dark:/.test(text)).map(({ id }) => id)
  expect(found.sort()).toEqual(Object.keys(themed).sort())
  expect(read("src/lib/styles.ts")).not.toMatch(/(?<![\w-])dark:/)
})

/** Classes for one side that are right in both directions, and why. */
const sides: Record<string, [classes: string[], why: string]> = {
  "code-block": [
    ["right-[calc(var(--pad)-4px)]", "before:-right-[calc(var(--pad)-4px)]", "before:-left-6"],
    "code runs from left to right in every language",
  ],
  empty: [["-ml-[calc(var(--tile-size)/2)]"], "half of its own width, to stand in the middle"],
  "input-otp": [["border-l-0", "first:border-l", "first:rounded-l-lg", "last:rounded-r-lg"], "digits never turn"],
  resizable: [["aria-[orientation=horizontal]:after:left-0"], "the whole width"],
  "scroll-area": [["left-1", "right-1"], "the side is named by the app"],
  segment: [["left-0"], "the place is measured from the left"],
  "site/hero": [["left-0", "right-0"], "both edges fade, each to its side"],
  sheet: [
    ["left-0", "right-0", "border-l", "border-r", "left-4", "right-4", "left-(--gap)", "right-(--gap)"],
    "the side is named by the app",
  ],
  sidebar: [["left-0", "right-0", "border-l", "border-r"], "the side is named by the app"],
  tabs: [["left-0"], "the place is measured from the left"],
}
test("the layout turns around", () => {
  const side = /^-?(?:m[lr]|p[lr]|left|right|border-[lr]|rounded-(?:[lr]|[tb][lr])|text-(?:left|right))(?:-|$)/
  const found = components.flatMap(({ id, file, text }) =>
    [...text.matchAll(/"((?:[^"\\\n]|\\.)*)"|`([^`]*)`/g)]
      .flatMap(([, plain, template]) => (plain ?? template).split(/\s+/))
      .filter((name) => side.test(name.split(/:(?![^[]*\])/).at(-1)!))
      // Named by a side or a direction, or in the middle.
      .filter((name) => !/side=|swipe-direction=|rtl:|ltr:|left-1\/2$/.test(name))
      .filter((name) => !/^(?:left|right|text-left|text-right)$/.test(name))
      .filter((name) => !sides[id]?.[0].includes(name))
      .map((name) => `${file}: ${name}`)
  )
  expect(found).toEqual([])
})

test("icons that point somewhere turn around", () => {
  // A chevron that opens something turns with its parent.
  const parents = /rtl:rotate-180[^<>]*>\s*$/
  const found = components.flatMap(({ file, text }) =>
    [...text.matchAll(/<Icon\b[^>]*icon=\{(\w*(?:Left|Right)\d*Icon)\}[^>]*>/g)]
      .filter(({ 0: tag, index }) => !/\bflip\b|rtl:/.test(tag) && !parents.test(text.slice(0, index)))
      .map(([, icon]) => `${file}: ${icon}`)
  )
  expect(found).toEqual([])
})

/** What an expression can come to, as far as it is written down: `open ? "Close" : label` can be "Close". */
function wordsIn(node: ts.Node): string {
  if (ts.isStringLiteralLike(node)) return node.text
  if (ts.isTemplateExpression(node))
    return [node.head, ...node.templateSpans.map((span) => span.literal)].map((part) => part.text).join(" ")
  if (ts.isParenthesizedExpression(node) || ts.isJsxExpression(node))
    return node.expression ? wordsIn(node.expression) : ""
  if (ts.isConditionalExpression(node)) return `${wordsIn(node.whenTrue)} ${wordsIn(node.whenFalse)}`
  if (ts.isBinaryExpression(node)) {
    const sign = node.operatorToken.kind
    // `children ?? "Next"` is only a suggestion.
    if (sign === ts.SyntaxKind.QuestionQuestionToken && ts.isIdentifier(node.left)) return ""
    if (sign === ts.SyntaxKind.AmpersandAmpersandToken) return wordsIn(node.right)
    if (
      sign === ts.SyntaxKind.PlusToken ||
      sign === ts.SyntaxKind.BarBarToken ||
      sign === ts.SyntaxKind.QuestionQuestionToken
    )
      return `${wordsIn(node.left)} ${wordsIn(node.right)}`
  }
  return ""
}

test("all words can be changed from outside, for another language or another tone", () => {
  const spoken = /^(?:aria-(?:label|description|roledescription|valuetext)|title|alt|placeholder|label)$/
  const fixed = components.flatMap(({ file, text }) => {
    const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
    const found: string[] = []
    const visit = (node: ts.Node) => {
      const attribute = ts.isJsxAttribute(node) && spoken.test(node.name.getText()) && node.initializer
      const inside = ts.isJsxExpression(node) && !ts.isJsxAttribute(node.parent)
      // `{...props}` after it means that whoever uses the part has the last word.
      const open =
        attribute && node.parent.properties.slice(node.parent.properties.indexOf(node)).some(ts.isJsxSpreadAttribute)
      const words = ts.isJsxText(node)
        ? node.text
        : attribute && !open
          ? wordsIn(attribute)
          : inside
            ? wordsIn(node)
            : ""
      if (/\p{L}{2}/u.test(words)) found.push(`${file}: ${words.trim()}`)
      ts.forEachChild(node, visit)
    }
    visit(source)
    return found
  })
  expect(fixed).toEqual([])
})

// Without a name the server takes its own language and the browser another one, and the page is drawn twice.
test("numbers and dates name their language", () => {
  const unnamed = components.filter(({ text }) =>
    /\.toLocale\w*\((?:\)|undefined)|Intl\.\w+\((?:\)|undefined)/.test(text)
  )
  expect(unnamed.map(({ file }) => file)).toEqual([])
  // These write their number themselves. A number field corrects itself in the browser.
  const silent = components.filter(
    ({ text }) => /@base-ui\/react\/(?:meter|progress|slider)"/.test(text) && !text.includes("locale={locale}")
  )
  expect(silent.map(({ file }) => file)).toEqual([])
})
