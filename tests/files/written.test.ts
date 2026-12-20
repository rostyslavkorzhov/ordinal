import { execFileSync } from "node:child_process"
import { existsSync, readdirSync } from "node:fs"
import { expect, test } from "vitest"

import { packageName } from "../../src/gallery/samples.ts"
import { colours } from "../../src/lib/tokens.ts"
import { components, json, read } from "../support/files.ts"

// Somebody changed a source and forgot the command that follows from it.
test.each([
  ["npm run tokens", "scripts/build-tokens.mjs"],
  ["npm run docs", "scripts/build-docs.mjs"],
])("%s has been run", (_, script) => {
  const run = () => execFileSync("node", [script, "--check"], { encoding: "utf8", stdio: "pipe" })
  expect(run).not.toThrow()
})

test("the check before a push and the one on GitHub know every kind of test", () => {
  const kinds = [...read("vitest.config.ts").matchAll(/\bname: "([^"]+)"/g)].map(([, name]) => name)
  expect(kinds).toContain("right to left")
  for (const file of ["scripts/check.mjs", ".github/workflows/check.yml"])
    expect(kinds.filter((name) => name !== "website" && !read(file).includes(name))).toEqual([])
})

test("the package has one name and one version", () => {
  const { name, version } = json("package.json")
  expect(packageName).toBe(name)
  for (const file of ["README.md", "docs/install.md"]) expect(read(file)).toContain(`npm install ${name}\n`)
  expect(read("CHANGELOG.md")).toMatch(new RegExp(`^## ${version}$`, "m"))
  const imports = ["README.md", "src/gallery/llms.md", ...readdirSync("docs").map((file) => `docs/${file}`)]
    .flatMap((file) => [...read(file).matchAll(/(?:from|import) "([^"]+)"/g)])
    .map(([, from]) => from)
  const others = new Set(["tailwindcss", "next-themes", "./globals.css"])
  expect(imports.filter((from) => !from.startsWith(`${name}/`) && !others.has(from))).toEqual([])
})

test("agents get the same prompt everywhere, and what it names is in the package", () => {
  const prompt = /export const prompt =\s+"(.+)"/.exec(read("src/gallery/agents.tsx"))![1]
  expect(/```prompt\n(.+)\n```/.exec(read("docs/install.md"))![1]).toBe(prompt)
  expect(/```text\n(.+)\n```/.exec(read("README.md"))![1]).toBe(prompt)
  expect(prompt).toContain(`npm package \`${packageName}\``)
  // scripts/build-package.mjs copies it from public/.
  expect(prompt).toContain(`node_modules/${packageName}/dist/llms.txt`)
  const linked = [...read("public/llms.txt").matchAll(/\]\((docs\/[^)]+)\)/g)].map(([, file]) => file)
  expect(linked.length).toBeGreaterThan(components.length)
  expect(linked.filter((file) => !existsSync(`public/${file}`))).toEqual([])
})

// `*` in the list of exports stands for the name of a file. `npm run build` makes dist/ from src/.
test("what the package offers is there", () => {
  const offered = Object.values(json("package.json").exports as Record<string, string>)
  const sources = offered
    .filter((file) => file.startsWith("./dist/") && file !== "./dist/styles.css")
    .map((file) =>
      file
        .replace("./dist/", "src/")
        .replace(/\/\*\.js$/, "")
        .replace(/\.js$/, ".tsx")
    )
  expect(sources.filter((file) => !existsSync(file))).toEqual([])
})

test("the README, the changelog and the landing page name the right numbers", () => {
  const tokens = colours.reduce((sum, group) => sum + group.tokens.length, 0)
  const own = components.filter(({ id }) => !id.startsWith("site/")).length
  // A sentence may go on in the next line.
  const words = (file: string) => read(file).replace(/\s+/g, " ")
  expect(words("README.md")).toContain(`${components.length} React components and ${tokens} colour tokens`)
  expect(words("CHANGELOG.md")).toContain(`${own} for apps, ${components.length - own} for websites`)
  expect(words("src/landing/landing.tsx")).toContain(`${components.length} React components`)
})

test("the notices name every package that comes along", () => {
  const notices = read("NOTICES.md")
  expect(Object.keys(json("package.json").dependencies).filter((name) => !notices.includes(`\`${name}\``))).toEqual([])
})
