import { readdirSync } from "node:fs"
import { join } from "node:path"
import ts from "typescript"
import { expect, test } from "vitest"

import { packageName } from "../../src/gallery/samples.ts"
import { copied, read, samples } from "../support/files.ts"

test("every sample has a title and says what it shows", () => {
  expect(samples.length).toBeGreaterThan(300)
  expect(samples.filter(({ title, text }) => !title || !text.endsWith(".")).map(({ name }) => name)).toEqual([])
  const names = samples.map(({ name }) => name)
  expect(names.filter((name, i) => names.indexOf(name) !== i)).toEqual([])
})

// Safari and a server shorten September differently. React then throws the page of the server away and starts again.
test("no sample lets the browser shorten the name of a month", () => {
  const files = ["src/components/samples", "src/gallery/demos", "src/landing"].flatMap((folder) =>
    readdirSync(folder).map((file) => `${folder}/${file}`)
  )
  expect(files.length).toBeGreaterThan(20)
  expect(files.filter((file) => /month: "short"/.test(read(file)))).toEqual([])
})

// What the samples and the guides offer to copy has to work in a file of its own.
test("copied code compiles", () => {
  const root = process.cwd()
  const { config } = ts.readConfigFile("tsconfig.app.json", ts.sys.readFile)
  const { options } = ts.parseJsonConfigFileContent(config, ts.sys, root)
  // Copied code asks the package for its parts. Here they come from src/.
  for (const [name, [file]] of Object.entries({
    "*": ["ui/*"],
    "site/*": ["site/*"],
    "samples/*": ["samples/*"],
    "theme-provider": ["theme-provider"],
    "direction-provider": ["direction-provider"],
    "lib/*": ["../lib/*"],
    "hooks/*": ["../hooks/*"],
  }))
    options.paths![`${packageName}/${name}`] = [`./src/components/${file}`]
  const guides = readdirSync("docs").flatMap((file) =>
    [...read(`docs/${file}`).matchAll(/```tsx\n([\s\S]*?)```/g)]
      .filter(([, code]) => code.startsWith("import"))
      .map(([, code], i): [string, string] => [`src/copied/${file}-${i}.tsx`, code])
  )
  const all = [...samples.map((sample): [string, string] => [copied(sample), sample.code]), ...guides]
  const files = new Map(all.map(([file, code]) => [join(root, file), code]))
  const host = ts.createCompilerHost(options)
  const { directoryExists, fileExists, readFile, getSourceFile } = host
  host.directoryExists = (folder) => folder === join(root, "src/copied") || directoryExists!(folder)
  host.fileExists = (file) => files.has(file) || fileExists(file)
  host.readFile = (file) => files.get(file) ?? readFile(file)
  host.getSourceFile = (file, version, ...rest) =>
    files.has(file)
      ? ts.createSourceFile(file, files.get(file)!, version, true, ts.ScriptKind.TSX)
      : getSourceFile(file, version, ...rest)
  const program = ts.createProgram([...files.keys()], options, host)
  const found = [...files.keys()].flatMap((file) => {
    const source = program.getSourceFile(file)!
    return [...program.getSyntacticDiagnostics(source), ...program.getSemanticDiagnostics(source)].map(
      (problem) => `${file.slice(root.length + 12)}: ${ts.flattenDiagnosticMessageText(problem.messageText, " ")}`
    )
  })
  expect(files.size).toBeGreaterThan(300)
  expect(found).toEqual([])
}, 120_000)
