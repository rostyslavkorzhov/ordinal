// Reads the props of every component from its TypeScript source, so the documentation can never fall behind the code,
// and joins them with guide.md, about.json and the samples. `npm run docs` writes src/gallery/docs.json for the gallery,
// and public/docs/*.md with public/llms.txt for people and tools that read text. The guides in docs/ go the same way.
// `--check` only says what is out of date.
import { existsSync, readdirSync, readFileSync } from "node:fs"
import path from "node:path"
import ts from "typescript"

import { fileOf, packageName, sampleFiles, samplesIn } from "../src/gallery/samples.ts"
import { color } from "../tokens/source.mjs"
import { guides } from "./guides.mjs"
import { finish, tidy, write, writeFormatted } from "./write.mjs"

/** Props that mean the same wherever they appear. A sentence at the prop itself comes first. */
const common = {
  align: "Which edge of the trigger it lines up with.",
  alignOffset: "Moves it along that edge, in pixels.",
  captionLayout: "The month as a title or as menus.",
  color: "One of the 18 hues.",
  defaultOpen: "Whether it starts open.",
  defaultValue: "The value it starts with, when the part keeps it by itself.",
  inset: "Keeps room at the start, so that it lines up with items that have an icon.",
  labels: "The words inside, for other languages.",
  locale: 'The language of dates and numbers, such as `"de"`.',
  modal: "Whether the page behind it can be used while it is open.",
  presentation: "`responsive` is a drawer on phones.",
  side: "The side it opens on. It changes sides when there is no room.",
  sideOffset: "The distance to the trigger, in pixels.",
}

const root = process.cwd()
const { config } = ts.readConfigFile("tsconfig.app.json", ts.sys.readFile)
const { options, fileNames } = ts.parseJsonConfigFileContent(config, ts.sys, root)
const program = ts.createProgram(fileNames, { ...options, noEmit: true })
const checker = program.getTypeChecker()

const mine = (file) => file.fileName.startsWith(`${root}/src/`)
const line = (text) => text.replace(/\s+/g, " ").trim()
const comment = (symbol) => line(ts.displayPartsToString(symbol.getDocumentationComment(checker)))
const resolved = (symbol) => (symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol)

/** The function behind an exported component, also when it is wrapped in `memo` or kept in a const. */
function functionOf(symbol) {
  for (const declaration of symbol.declarations ?? []) {
    if (ts.isFunctionDeclaration(declaration)) return declaration
    if (ts.isVariableDeclaration(declaration) && declaration.initializer) {
      let found = declaration.initializer
      while (ts.isCallExpression(found) && found.arguments[0]) found = found.arguments[0]
      if (ts.isArrowFunction(found) || ts.isFunctionExpression(found)) return found
    }
  }
}

/** The props a part reads by name: in its parameter, and where it looks into the rest with `const { … } = props`. */
function readByName(fn) {
  const { name } = fn.parameters[0] ?? {}
  const rest = name && (ts.isIdentifier(name) ? name : name.elements.find((element) => element.dotDotDotToken)?.name)
  const inside = (fn.body?.statements ?? [])
    .filter(ts.isVariableStatement)
    .flatMap((statement) => statement.declarationList.declarations)
    .filter((entry) => rest && entry.initializer?.getText() === rest.getText())
  return [name, ...inside.map((entry) => entry.name)]
    .filter((pattern) => pattern && ts.isObjectBindingPattern(pattern))
    .flatMap((pattern) => pattern.elements)
}

/** The defaults a part sets itself. */
function defaultsOf(fn) {
  return Object.fromEntries(
    readByName(fn)
      .filter((element) => element.initializer)
      .map((element) => [(element.propertyName ?? element.name).getText(), line(element.initializer.getText())])
  )
}

/** The names in an object, and the sentence above each of them. */
const entriesOf = (object) =>
  object.properties.map((entry) => ({
    name: entry.name.text ?? entry.name.getText(),
    text: ts
      .getJSDocCommentsAndTags(entry)
      .map((doc) => (typeof doc.comment === "string" ? line(doc.comment) : ""))
      .join(" ")
      .trim(),
  }))
const sentencesOf = (options) =>
  options
    .filter((option) => option.text)
    .map((option) => `\`${option.name}\`: ${option.text}`)
    .join(" ")

/** The options of a variant. */
function variantOf(declaration) {
  if (!ts.isPropertyAssignment(declaration) || !ts.isObjectLiteralExpression(declaration.initializer)) return
  const options = entriesOf(declaration.initializer)
  const call = ts.findAncestor(declaration, ts.isCallExpression)
  const defaults = call?.arguments[1]?.properties?.find((entry) => entry.name?.getText() === "defaultVariants")
  const chosen = defaults?.initializer.properties?.find(
    (entry) => (entry.name.text ?? entry.name.getText()) === (declaration.name.text ?? declaration.name.getText())
  )
  const boolean = options.every((option) => option.name === "true" || option.name === "false")
  return {
    type: boolean ? "boolean" : options.map((option) => JSON.stringify(option.name)).join(" | "),
    default: chosen && line(chosen.initializer.getText()),
    text: sentencesOf(options),
  }
}

/** What an object says about its names, for a prop with the type `keyof typeof looks`. */
function saidAbout(type) {
  if (!type || !ts.isTypeOperatorNode(type) || !ts.isTypeQueryNode(type.type)) return
  let object = checker.getSymbolAtLocation(type.type.exprName)?.valueDeclaration?.initializer
  while (object && ts.isAsExpression(object)) object = object.expression
  return object && ts.isObjectLiteralExpression(object) ? sentencesOf(entriesOf(object)) : undefined
}

const full = ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope
const literals = (type) => {
  const members = (type.isUnion() ? type.types : [type]).filter((member) => !(member.flags & ts.TypeFlags.Undefined))
  if (!members.length || !members.every((member) => member.isStringLiteral() || member.isNumberLiteral())) return
  return members.map((member) => JSON.stringify(member.value))
}

/** The options behind a type, in the order they are written: `"a" | "b"`, `keyof typeof looks`, or a name for either. */
function optionsOf(node) {
  if (ts.isTypeReferenceNode(node) && !node.typeArguments) {
    const symbol = checker.getSymbolAtLocation(node.typeName)
    const declaration = symbol && resolved(symbol).declarations?.[0]
    return declaration && ts.isTypeAliasDeclaration(declaration) ? optionsOf(declaration.type) : undefined
  }
  if (ts.isTypeOperatorNode(node) && ts.isTypeQueryNode(node.type))
    return checker.getPropertiesOfType(checker.getTypeAtLocation(node.type)).map((entry) => JSON.stringify(entry.name))
  if (ts.isUnionTypeNode(node) && node.types.every((type) => ts.isLiteralTypeNode(type)))
    return node.types.map((type) => type.getText())
}

/** Names of types declared in the components, so that the documentation can spell them out once per file. */
function typesIn(node, found) {
  if (ts.isTypeReferenceNode(node) && ts.isIdentifier(node.typeName)) {
    const symbol = checker.getSymbolAtLocation(node.typeName)
    const declaration = symbol && resolved(symbol).declarations?.[0]
    if (
      declaration &&
      mine(declaration.getSourceFile()) &&
      (ts.isTypeAliasDeclaration(declaration) || ts.isInterfaceDeclaration(declaration)) &&
      !found.has(node.typeName.text)
    ) {
      const name = node.typeName.text
      const file = declaration.getSourceFile().fileName
      if (file.includes("/src/components/") && !name.endsWith("Props") && !optionsOf(node)) {
        const body = ts.isTypeAliasDeclaration(declaration) ? declaration.type : declaration
        const options = literals(checker.getTypeAtLocation(body))
        found.set(
          name,
          ts.isTypeLiteralNode(body) || ts.isInterfaceDeclaration(body)
            ? {
                name:
                  name + (declaration.typeParameters ? `<${declaration.typeParameters.map((p) => p.name.text)}>` : ""),
                fields: body.members.filter(ts.isPropertySignature).map((member) => ({
                  name: member.name.getText(),
                  type: line(member.type.getText()),
                  required: !member.questionToken || undefined,
                  text: comment(checker.getSymbolAtLocation(member.name)),
                })),
              }
            : { name, type: options ? options.join(" | ") : line(body.getText()) }
        )
        typesIn(body, found)
      }
    }
  }
  ts.forEachChild(node, (child) => typesIn(child, found))
}

/** The real name of something a file imports under a name of its own. */
const importedAs = (file, name) => file.text.match(new RegExp(`\\b(\\w+) as ${name}\\b`))?.[1] ?? name

/** How the type of a prop is written down. */
function typeOf(prop, declaration, at) {
  const type = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(prop, at))
  if (!declaration.type) return line(checker.typeToString(type, undefined, full))
  const text = line(declaration.type.getText())
    .replace(/^\| /, "")
    .replace(/\bBase\b/g, importedAs(declaration.getSourceFile(), "Base"))
  if (prop.name === "labels")
    return `Partial<{ ${type
      .getProperties()
      .map((entry) => entry.name)
      .join(", ")} }>`
  const options = optionsOf(declaration.type)
  // Long lists, such as the 18 hues, keep their name.
  if (options && options.length <= 12) return options.join(" | ")
  if (/\["/.test(text)) return literals(type)?.join(" | ") ?? text
  return text
}

/**
 * A part of another package, by the name it has there: `Base.Root` is Base UI Popover.Root where the file says
 * `import { Popover as Base } from "@base-ui/react/popover"`.
 */
function partOfOthers(name) {
  const [, ...rest] = name.getText().split(".")
  let start = name
  while (!ts.isIdentifier(start)) start = start.left ?? start.expression
  const entry = checker.getSymbolAtLocation(start)?.declarations?.[0]
  const from = entry && ts.findAncestor(entry, ts.isImportDeclaration)?.moduleSpecifier.text
  if (!from || from === "react" || from.startsWith("@/") || !ts.isImportSpecifier(entry)) return
  const own = [(entry.propertyName ?? entry.name).text, ...rest].join(".").replace(/\.?Props$/, "")
  return from.startsWith("@base-ui/react/") ? `Base UI ${own}` : own
}

/** What a part takes besides its own props: the element or the Base UI part it stands for. */
function basesIn(node, found = new Set(), seen = new Set(), from = new Set()) {
  if (!node || seen.has(node)) return { names: found, files: from }
  seen.add(node)
  const basesOf = (node) => basesIn(node, found, seen, from)
  if (ts.isIntersectionTypeNode(node)) node.types.forEach((type) => basesOf(type))
  else if (ts.isParenthesizedTypeNode(node)) basesOf(node.type)
  else if (ts.isTypeReferenceNode(node) || ts.isExpressionWithTypeArguments(node)) {
    const name = (node.typeName ?? node.expression).getText()
    const [first] = node.typeArguments ?? []
    const other = partOfOthers(node.typeName ?? node.expression)
    if ((name.endsWith("ComponentProps") || name === "PartProps") && first) {
      if (ts.isLiteralTypeNode(first)) found.add(`<${first.literal.text}>`)
      else if (ts.isTypeQueryNode(first)) {
        found.add(partOfOthers(first.exprName) ?? first.exprName.getText())
        for (const entry of resolved(checker.getSymbolAtLocation(first.exprName)).declarations ?? [])
          from.add(entry.getSourceFile())
      }
    } else if (["Omit", "Pick", "Partial"].includes(name)) {
      if (name !== "Pick") basesOf(first)
    } else if (name === "VariantProps") return { names: found, files: from }
    else if (other) found.add(other)
    else {
      const symbol = checker.getSymbolAtLocation(node.typeName ?? node.expression)
      for (const declaration of symbol ? (resolved(symbol).declarations ?? []) : []) {
        if (!mine(declaration.getSourceFile())) continue
        if (name.endsWith("Props") && declaration.getSourceFile() !== node.getSourceFile()) {
          found.add(name.replace(/Props$/, ""))
          from.add(declaration.getSourceFile())
        }
        if (ts.isTypeAliasDeclaration(declaration)) basesOf(declaration.type)
        if (ts.isInterfaceDeclaration(declaration))
          declaration.heritageClauses?.forEach((clause) => clause.types.forEach((type) => basesOf(type)))
      }
    }
  }
  return { names: found, files: from }
}

/** A component of this system stands for the element inside it. */
const takenFrom = (names) => {
  const own = names.filter((name) => !name.startsWith("<") && !name.startsWith("Base UI"))
  const base = names.filter((name) => name.startsWith("Base UI"))
  return own.length ? own : base.length ? base : names
}

function propsOf(fn, bases, types) {
  const parameter = fn.parameters[0]
  if (!parameter) return []
  const here = fn.getSourceFile()
  const defaults = defaultsOf(fn)
  const named = readByName(fn).map((element) => (element.propertyName ?? element.name).getText())
  const type = checker.getTypeAtLocation(parameter)
  return checker
    .getPropertiesOfType(type)
    .filter((prop) => prop.name !== "children" && prop.name !== "className" && prop.name !== "ref")
    .flatMap((prop) => {
      const declaration = prop.declarations?.find((entry) => mine(entry.getSourceFile()))
      const own = defaults[prop.name]
      // What a part only passes on is documented with the part it passes it to. A new default is worth a line.
      const passedOn = !declaration || (bases.has(declaration.getSourceFile()) && declaration.getSourceFile() !== here)
      // So is what a part gives to another element than the rest, such as the side a popup opens on.
      if (passedOn && !own && !(named.includes(prop.name) && common[prop.name])) return []
      const variant = declaration && variantOf(declaration)
      const type = declaration
        ? (variant?.type ?? typeOf(prop, declaration, parameter))
        : line(
            checker.typeToString(
              checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(prop, parameter)),
              undefined,
              full
            )
          )
      if (declaration?.type && !passedOn) typesIn(declaration.type, types)
      return [
        {
          name: prop.name,
          type,
          default: own ?? variant?.default,
          required: (declaration && !(prop.flags & ts.SymbolFlags.Optional)) || undefined,
          text:
            (passedOn && common[prop.name]) ||
            [comment(prop), variant?.text ?? saidAbout(declaration?.type)].filter(Boolean).join(" ") ||
            common[prop.name] ||
            "",
        },
      ]
    })
}

/** guide.md: what to do with a component, what to leave, its keys, and what it needs for screen readers. */
function readGuide(text) {
  const sections = Object.fromEntries(
    text
      .replace(/<!--[\s\S]*?-->/, "")
      .split(/^## /m)
      .slice(1)
      .map((part) => [part.slice(0, part.indexOf("\n")).trim(), part.split("\n").slice(1).filter(Boolean)])
  )
  const read = (id) => {
    const guide = { do: [], avoid: [], keys: [], access: [] }
    for (const entry of sections[id] ?? []) {
      const key = /^- Key (.+?): (.+)$/.exec(entry)
      const [, kind, said] = /^- (Do|Avoid|Keys|Access): (.+)$/.exec(entry) ?? []
      if (key)
        guide.keys.push([
          [...key[1].matchAll(/`([^`]+)`|\b(to|and an arrow)\b/g)].map((part) => part[1] ?? part[2]),
          key[2],
        ])
      else if (kind === "Keys") {
        if (!sections[`keys/${said}`])
          throw new Error(`guide.md: "${id}" takes the keys of "${said}", which are not there`)
        guide.keys.push(...read(`keys/${said}`).keys)
      } else if (kind) guide[kind.toLowerCase()].push(said)
      else throw new Error(`guide.md: cannot read this line of "${id}": ${entry}`)
    }
    return guide
  }
  return { ids: Object.keys(sections).filter((id) => !id.startsWith("keys/")), read }
}

const colourNames = new Set(Object.values(color).flatMap((group) => group.map(([name]) => name)))
const shared = program.getSourceFile(path.join(root, "src/lib/styles.ts"))

const styleSheet = (name) => readFileSync(`src/styles/${name}.css`, "utf8")
/** Our own classes and what they are made of. */
const ownClasses = [
  ["longform", styleSheet("longform")],
  ...["base", "effects", "page"].flatMap((name) =>
    [...styleSheet(name).matchAll(/@utility ([a-z-]+?)(?:-\*)? \{\n([\s\S]*?)\n\}/g)].map(([, own, body]) => [
      own,
      body,
    ])
  ),
]
/** Names that only pass on a colour, such as `--surface-hover`, which a coloured surface can change. */
const aliases = [
  ...styleSheet("tokens").matchAll(/^ {2}--([a-z-]+): var\(--([a-z0-9-]+)\);/gm),
  // The ring of a field that is wrong, or right.
  ...styleSheet("base").matchAll(/--((?:wrong|right)-[a-z]+): (?:--alpha\()?var\(--([a-z0-9-]+)\)/g),
].filter(([, name, target]) => !colourNames.has(name) && colourNames.has(target))

/** The colour tokens a component paints with, also through our own classes and the rules in lib/styles.ts. */
function coloursOf(source) {
  const found = new Set()
  const read = (text) => {
    for (const [, name] of text.matchAll(/(?:^|[\s"'`:!&\]])[a-z]+(?:-[a-z]+)?-\(?(?:--)?([a-z][a-z0-9-]*)/g))
      found.add(name)
    for (const [, name] of text.matchAll(
      /(?:bg|text|border(?:-[a-z])?|ring|fill|stroke|from|via|to|outline|shadow|divide|caret|decoration)-([a-z][a-z0-9-]*)/g
    ))
      found.add(name)
    for (const [, name] of text.matchAll(/--(?:color-)?([a-z][a-z0-9-]*)/g)) found.add(name)
  }
  read(source.text)
  const rules = new Map(
    shared.statements
      .filter(ts.isVariableStatement)
      .flatMap((statement) => statement.declarationList.declarations)
      .map((declaration) => [declaration.name.getText(), declaration.initializer.getText()])
  )
  const follow = (text, seen = new Set()) => {
    for (const [name, rule] of rules)
      if (!seen.has(name) && new RegExp(`\\b${name}\\b`).test(text)) {
        seen.add(name)
        read(rule)
        follow(rule, seen)
      }
  }
  if (source.text.includes('from "@/lib/styles"')) follow(source.text)
  const sheet = `src/styles/${path.basename(source.fileName, ".tsx")}.css`
  if (existsSync(sheet)) read(readFileSync(sheet, "utf8"))
  const classes = new Set(source.text.split(/[\s"'`:!]+/).map((name) => name.replace(/-(?:\d.*|\[.*)$/, "")))
  for (const [name, body] of ownClasses) if (classes.has(name)) read(body)
  for (const [, name, target] of aliases) if (found.has(name)) found.add(target)
  return [...colourNames].filter((name) => found.has(name))
}

const guide = readGuide(readFileSync("src/gallery/guide.md", "utf8"))
const documented = {}
const types = {}
const colours = {}
for (const folder of ["ui", "site"])
  for (const name of readdirSync(`src/components/${folder}`).sort()) {
    const source = program.getSourceFile(path.join(root, `src/components/${folder}/${name}`))
    const id = `${folder === "site" ? "site/" : ""}${name.replace(".tsx", "")}`
    const named = new Map()
    documented[id] = checker
      .getExportsOfModule(checker.getSymbolAtLocation(source))
      .map((entry) => ({ name: entry.name, symbol: resolved(entry) }))
      .filter((entry) => /^[A-Z]/.test(entry.name))
      .flatMap(({ name, symbol }) => {
        const fn = functionOf(symbol)
        if (!fn) return []
        const bases = basesIn(fn.parameters[0]?.type)
        return [
          {
            name,
            at: fn.getStart(),
            text: comment(symbol),
            takes: takenFrom([...bases.names]),
            props: propsOf(fn, bases.files, named),
          },
        ]
      })
      .sort((a, b) => a.at - b.at)
      .map(({ at: _, ...part }) => part)
    types[id] = [...named.values()]
    colours[id] = coloursOf(source)
  }

for (const id of guide.ids) if (!documented[id]) throw new Error(`guide.md: there is no component "${id}"`)
const docs = Object.fromEntries(
  Object.entries(documented).map(([id, parts]) => [
    id,
    { ...guide.read(id), colours: colours[id], parts, types: types[id] },
  ])
)
write("src/gallery/docs.json", JSON.stringify(docs) + "\n")

// The same as text. Links between the pages are relative, so the folder can lie anywhere.
const about = JSON.parse(readFileSync("src/gallery/about.json", "utf8"))
const sentence = (text) => text[0].toUpperCase() + text.slice(1).replaceAll("-", " ")
const titleOf = (id) => about[id].title ?? sentence(id.replace("site/", "website "))
const cell = (text) => text.replaceAll("|", "\\|")
const list = (title, entries) =>
  entries.length ? [`## ${title}`, entries.map((entry) => `- ${entry}`).join("\n")] : []
const rows = (head, entries) =>
  [head, head.map(() => "---"), ...entries].map((row) => `| ${row.map(cell).join(" | ")} |`).join("\n")

const samples = sampleFiles.flatMap((file) => samplesIn(readFileSync(`src/gallery/demos/${file}.tsx`, "utf8")))

/** The line that brings the parts into a file. */
function importOf(id, names) {
  const from = `from "${packageName}/${id}"`
  const line = `import { ${names.join(", ")} } ${from}`
  return line.length > 100 ? `import {\n${names.map((name) => `  ${name},`).join("\n")}\n} ${from}` : line
}

function page(id, { do: dos, avoid, keys, access, parts, types }) {
  const own = parts.filter((part) => part.props.length)
  const takes = (part) =>
    part.takes.length ? ` Takes everything ${part.takes.map((name) => `\`${name}\``).join(" and ")} takes.` : ""
  return (
    [
      `# ${titleOf(id)}`,
      about[id].text,
      `\`\`\`tsx\n${importOf(
        id,
        parts.map((part) => part.name)
      )}\n\`\`\``,
      ...list("Do", dos),
      ...list("Avoid", avoid),
      ...(keys.length
        ? [
            "## Keyboard",
            rows(
              ["Keys", "What they do"],
              keys.map(([names, text]) => [
                names.map((key) => (/^(to|and an arrow)$/.test(key) ? key : `\`${key}\``)).join(" "),
                text,
              ])
            ),
          ]
        : []),
      ...list("Accessibility", access),
      "## Parts",
      parts
        .map((part) => `- \`${part.name}\`: ${part.text}${takes(part)}`.replace(":  ", ": ").replace(/: $/, ""))
        .join("\n"),
      ...own.flatMap((part) => [
        `### ${part.name}`,
        rows(
          ["Prop", "Type", "Default", ""],
          part.props.map((prop) => [
            `\`${prop.name}\`${prop.required ? " (required)" : ""}`,
            `\`${prop.type}\``,
            prop.default ? `\`${prop.default}\`` : "",
            prop.text,
          ])
        ),
      ]),
      ...(types.length ? ["## Types"] : []),
      ...types.flatMap((type) =>
        type.fields
          ? [
              `### ${type.name}`,
              rows(
                ["Field", "Type", ""],
                type.fields.map((field) => [
                  `\`${field.name}\`${field.required ? " (required)" : ""}`,
                  `\`${field.type}\``,
                  field.text,
                ])
              ),
            ]
          : [`\`${type.name}\` is \`${type.type}\`.`]
      ),
      "## Samples",
      ...samples
        .filter((sample) => fileOf(sample.page) === id)
        .flatMap((sample) => [`### ${sample.title}`, sample.text, `\`\`\`tsx\n${sample.code}\n\`\`\``]),
    ].join("\n\n") + "\n"
  )
}
for (const [id, entry] of Object.entries(docs)) write(`public/docs/${id}.md`, page(id, entry))

const written = guides()
for (const { name, text } of written) {
  await writeFormatted(`docs/${name}.md`, text)
  write(`public/docs/${name}.md`, text)
}
write(
  "src/gallery/guides.json",
  JSON.stringify(written.map(({ id, title, lead, pieces, headings }) => ({ id, title, lead, pieces, headings }))) + "\n"
)
tidy("public/docs")

const entries = (site) =>
  Object.keys(docs)
    .filter((id) => id.startsWith("site/") === site)
    .map((id) => `- [${titleOf(id)}](docs/${id}.md): ${about[id].text}`)
    .join("\n")
write(
  "public/llms.txt",
  `${readFileSync("src/gallery/llms.md", "utf8").trim().replace("{{components}}", Object.keys(docs).length)}

## Guides

${written.map(({ name, title, lead }) => `- [${title}](docs/${name}.md): ${lead}`).join("\n")}

## Components

${entries(false)}

## Website

${entries(true)}
`
)

const parts = Object.values(documented).flat()
finish(
  "docs",
  `${Object.keys(documented).length} files, ${parts.length} parts, ${parts.flatMap((part) => part.props).length} props`
)
