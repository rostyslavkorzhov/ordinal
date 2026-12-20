// Makes the npm package in dist/: one JavaScript file with its types for every source file, the stylesheets as they are
// for projects with Tailwind, one finished stylesheet with the fonts for projects without it, and the documentation as
// text. `npm pack` runs this by itself.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { dirname, join, relative, resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import ts from "typescript"
import { build } from "vite"

const root = resolve(import.meta.dirname, "..")
const source = join(root, "src")
const out = join(root, "dist")
const { dependencies, peerDependencies } = JSON.parse(readFileSync(join(root, "package.json"), "utf8"))

rmSync(out, { recursive: true, force: true })

const files = ["components", "lib", "hooks"].flatMap((folder) =>
  readdirSync(join(source, folder), { recursive: true })
    .filter((file) => /\.tsx?$/.test(file))
    .map((file) => join(source, folder, file))
)

const { config } = ts.readConfigFile(join(root, "tsconfig.app.json"), ts.sys.readFile)
const { options } = ts.parseJsonConfigFileContent(config, ts.sys, root)
const program = ts.createProgram(files, {
  ...options,
  noEmit: false,
  allowImportingTsExtensions: false,
  incremental: false,
  tsBuildInfoFile: undefined,
  declaration: true,
  rootDir: source,
  outDir: out,
})

const unlisted = new Set()
/** `@/lib/utils` only means something in this repository. In the package it is `../../lib/utils.js`. */
const written = (file, text) =>
  text.replace(/(\bfrom |\bimport |\bimport\()"([^"]+)"/g, (all, before, from) => {
    if (from.startsWith("@/")) {
      const path = relative(dirname(file), join(out, from.slice(2)))
      return `${before}"${path.startsWith(".") ? path : `./${path}`}.js"`
    }
    if (from.startsWith(".")) return `${before}"${from}.js"`
    const name = from.split("/", from.startsWith("@") ? 2 : 1).join("/")
    if (!dependencies[name] && !peerDependencies[name]) unlisted.add(`${name} in ${relative(out, file)}`)
    return all
  })
/** TypeScript writes “ as \u201C. Tailwind reads the files as plain text and would not know such a class again. */
const asWritten = (context) => {
  const visit = (node) => {
    if (ts.isStringLiteral(node)) ts.setEmitFlags(node, ts.EmitFlags.NoAsciiEscaping)
    return ts.visitEachChild(node, visit, context)
  }
  return (file) => ts.visitNode(file, visit)
}
const write = (file, text) => {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, written(file, text))
}
const { diagnostics } = program.emit(undefined, write, undefined, false, { after: [asWritten] })
const problems = [...ts.getPreEmitDiagnostics(program), ...diagnostics].map((problem) =>
  ts.formatDiagnostic(problem, {
    getCanonicalFileName: (name) => name,
    getCurrentDirectory: () => root,
    getNewLine: () => "\n",
  })
)

// A framework with server components reads this line to know what belongs to the browser.
for (const file of files) {
  const made = file.replace(source, out).replace(/\.tsx?$/, ".js")
  if (/^"use client"/.test(readFileSync(file, "utf8")) !== /^"use client"/.test(readFileSync(made, "utf8")))
    problems.push(`${relative(root, made)} lost its first line, "use client"`)
}
for (const entry of unlisted) problems.push(`package.json does not list ${entry}`)
if (problems.length) {
  console.error(problems.join("\n"))
  process.exit(1)
}

cpSync(join(source, "styles"), join(out, "styles"), { recursive: true })
for (const name of ["llms.txt", "docs"]) cpSync(join(root, "public", name), join(out, name), { recursive: true })
await build({
  root,
  configFile: false,
  publicDir: false,
  logLevel: "warn",
  base: "./",
  plugins: [tailwindcss()],
  build: {
    outDir: out,
    emptyOutDir: false,
    assetsInlineLimit: 0,
    rolldownOptions: {
      input: join(root, "scripts/package.css"),
      output: { assetFileNames: ({ names }) => (names[0].endsWith(".css") ? "styles.css" : "fonts/[name][extname]") },
    },
  },
})

const size = Math.round(readFileSync(join(out, "styles.css")).length / 1024)
console.log(`${files.length} files and a stylesheet of ${size} kB in dist/`)
