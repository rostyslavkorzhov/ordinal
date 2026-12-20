// Checks what has changed and nothing else, which takes seconds. GitHub checks everything after every push.
//
//   npm run check            types, format, rules and tests of the commits GitHub does not have yet. `git push` runs it.
//   npm test                 only the tests, for everything here that GitHub does not have yet
//   npm test button dialog   only the tests of these
//
// Several agents work in one folder. So commits are checked in a copy of their own, in `.check`: what somebody has not
// finished yet does not count, and two who push at the same time take turns.
import { execFileSync, spawn } from "node:child_process"
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { setTimeout as sleep } from "node:timers/promises"

import { fileOf, kebab, sampleFiles, samplesIn } from "../src/gallery/samples.ts"

/** Pages with a bit of everything. They stand for all the others when a change belongs to more pages than `most`. */
const crossSection = ["Button", "Card", "Dialog", "DropdownMenu", "FieldStates", "Sidebar", "Table", "Tabs"]
const most = 12
/** The checks that go through pages, and the situations they do it in. See vitest.config.ts. */
const together = "tests/website/together.test.tsx"
const situations = ["wide", "phone, dark, less motion", "right to left", "high contrast"]

const names = process.argv.slice(2).filter((word) => !word.startsWith("-"))
const onlyTests = process.argv.includes("--tests")
const folder = onlyTests ? "." : ".check"

const git = (...words) => execFileSync("git", words, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim()
const attempt = (work, otherwise) => {
  try {
    return work()
  } catch {
    return otherwise
  }
}
const lines = (text) => text.split("\n").filter(Boolean)
const read = (file) => readFileSync(join(folder, file), "utf8")

const head = git("rev-parse", "HEAD")
/** The last commit GitHub has, too. Without GitHub it is the empty one, and everything counts as changed. */
const base = attempt(() => git("merge-base", head, "origin/main"), "4b825dc642cb6eb9a060e54bf8d69288fbee4904")

/**
 * Waits until nobody else is in the copy, and fills it with the last commit. Only files that differ are written. A turn
 * is over when the program in `.lock` has ended. For a push that is git itself, so its commits are on GitHub by then.
 */
async function copyCommit() {
  mkdirSync(folder, { recursive: true })
  const lock = join(folder, ".lock")
  const push = process.env.GIT_PUSH
  const onGitHub = () => attempt(() => git("rev-parse", "origin/main"))
  const before = onGitHub()
  const isTaken = () => attempt(() => process.kill(Number(readFileSync(lock, "utf8")), 0), false)
  const take = () => attempt(() => writeFileSync(lock, push ?? `${process.pid}`, { flag: "wx" }) ?? true, false)
  for (let waiting = false; !take();) {
    if (!isTaken()) rmSync(lock, { force: true })
    else {
      if (!waiting) console.log("Somebody else is pushing. This is next.")
      waiting = true
      await sleep(300)
    }
  }
  if (!push) process.on("exit", () => rmSync(lock, { force: true }))
  // Git has asked GitHub before it waited. GitHub would turn down what it has in mind now.
  if (push && onGitHub() !== before) {
    console.log("Somebody else was faster, and has perhaps taken your commits along. Run `git push` once more.")
    process.exit(1)
  }
  const env = { ...process.env, GIT_INDEX_FILE: resolve(folder, ".index") }
  execFileSync("git", [`--work-tree=${folder}`, "read-tree", "--reset", "-u", head], { env })
}

/** The tests that belong to these files and pages. */
function testsOf(files, pages = []) {
  const tests = new Set()
  const shown = new Set(pages)
  const samples = sampleFiles.flatMap((file) => samplesIn(read(`src/gallery/demos/${file}.tsx`)))
  const places = ["src/components/ui", "src/components/site", "src/components/samples", "src/hooks", "src/lib"]
  const imports = new Map(
    [...places, "tests/components"].flatMap((place) =>
      readdirSync(join(folder, place)).map((name) => {
        const file = `${place}/${name}`
        return [file, new Set([...read(file).matchAll(/from "@\/([^"]+)"/g)].map(([, from]) => from))]
      })
    )
  )
  const isTest = (file) => file.startsWith("tests/")
  const usersOf = (file) =>
    [...imports.keys()].filter((user) => imports.get(user).has(file.replace(/^src\/|\.tsx?$/g, "")))

  for (const file of files) {
    if (file.startsWith("tests/components/")) tests.add(file)
    else if (file.startsWith("src/landing/")) tests.add("tests/website/landing.test.tsx")
    else if (file.startsWith("src/gallery/demos/")) {
      const known = new Map(
        samplesIn(attempt(() => git("show", `${base}:${file}`), "")).map(({ name, code }) => [name, code])
      )
      for (const { page, name, code } of samplesIn(read(file))) if (known.get(name) !== code) shown.add(page)
    } else if (/^src\/gallery\/.+\.tsx?$/.test(file)) {
      tests.add("tests/website/menu.test.tsx").add("tests/website/addresses.test.tsx")
    } else if (imports.has(file)) {
      // Nobody sees a hook. What belongs to it are the components that use it.
      const isComponent = /^src\/components\/(ui|site)\//.test(file)
      const about = isComponent ? [file] : [file, ...usersOf(file)].filter((one) => !isTest(one))
      for (const one of about) {
        const component = one.replace(/^src\/components\/(ui\/)?|\.tsx$/g, "")
        const own = `tests/components/${component}.test.tsx`
        const near = imports.has(own) ? [own] : usersOf(one).filter(isTest)
        // A part that only other components use has no test that names it.
        for (const test of near.length ? near : usersOf(one).flatMap(usersOf).filter(isTest)) tests.add(test)
        for (const { page, code } of samples)
          if (fileOf(page) === component || (component.startsWith("samples/") && code.includes(`/${component}"`)))
            shown.add(page)
      }
    } else if (
      /^(src\/(styles|components)\/|src\/index\.css|tokens\/|tests\/support\/|vitest\.config|package)/.test(file)
    ) {
      for (const page of crossSection) shown.add(page)
    } else if (file.startsWith("tests/website/")) {
      if (/menu|addresses|landing/.test(file)) tests.add(file)
      else for (const page of crossSection) shown.add(page)
    }
  }
  const looked = shown.size > most ? crossSection : [...shown]
  if (looked.length) tests.add(together)
  return { tests: [...tests], pages: looked }
}

/** Runs a program and keeps what it says. Only a failure is worth reading. */
const run = (title, program, args, env) =>
  new Promise((done) => {
    const start = performance.now()
    let said = ""
    // npm knows where the programs are, also for a worktree, which borrows those of the folder it lies in.
    const child = spawn(program, args, { cwd: folder, env: { ...process.env, ...env } })
    for (const stream of [child.stdout, child.stderr]) stream.on("data", (text) => (said += text))
    child.on("error", () => (said += `There is no "${program}" here. Run \`npm install\` first.`))
    child.on("close", (status) => {
      console.log(`${status ? "✗" : "✓"} ${title}, ${((performance.now() - start) / 1000).toFixed(1)} s`)
      if (status) console.log(`${said.trim()}\n`)
      done(status === 0)
    })
  })

function runTests({ tests, pages }, others = []) {
  const projects = [
    ...(others.length ? ["files"] : []),
    ...(tests.some((test) => test.startsWith("tests/components/")) ? ["components"] : []),
    ...(tests.some((test) => test.startsWith("tests/website/")) ? situations : []),
  ]
  if (!projects.length) return true
  const about = [
    ...pages,
    ...tests.filter((test) => test !== together).map((test) => test.replace(/.*\/|\.test\.tsx$/g, "")),
  ]
  return run(
    `Tests${about.length ? ` of ${about.join(", ")}` : ""}`,
    "vitest",
    ["run", ...projects.flatMap((project) => ["--project", project]), ...others, ...tests],
    { PAGES: pages.join() }
  )
}

/** A component, a page or a file by its name: `button`, `site/hero`, `hero`, `screens`. */
function find(name) {
  const file = [name, `src/components/ui/${kebab(name)}.tsx`, `src/components/site/${kebab(name)}.tsx`]
    .concat(`src/components/${name}.tsx`)
    .find((one) => /\.\w+$/.test(one) && existsSync(one))
  if (file) return { files: [file], pages: [] }
  const page = sampleFiles
    .flatMap((one) => samplesIn(read(`src/gallery/demos/${one}.tsx`)))
    .find((sample) => kebab(sample.page) === kebab(name))?.page
  if (page) return { files: [], pages: [page] }
  console.error(`There is no component, page or file called "${name}".`)
  process.exit(1)
}

let fine
if (onlyTests) {
  const found = names.map(find)
  const files = names.length
    ? found.flatMap((one) => one.files)
    : [
        ...lines(git("diff", "--name-only", "--diff-filter=d", base)),
        ...lines(git("ls-files", "--others", "--exclude-standard")),
      ]
  const wanted = testsOf(
    files,
    found.flatMap((one) => one.pages)
  )
  fine = await runTests(wanted, names.length || !files.length ? [] : ["tests/files"])
  if (!names.length && !files.length) console.log("Nothing here is new. Name a component: npm test button")
} else {
  const files = lines(git("diff", "--name-only", "--diff-filter=d", base, head))
  if (!files.length) {
    if (!process.env.GIT_PUSH) console.log("GitHub has every commit. For what is not in one yet there is `npm test`.")
    process.exit()
  }
  await copyCommit()
  console.log(`Not on GitHub yet:\n  ${git("log", "--format=%h %s", `${base}..${head}`).replaceAll("\n", "\n  ")}`)
  const code = files.filter((file) => /\.tsx?$/.test(file))
  const results = await Promise.all([
    run("Types", "tsc", ["-b", "--noEmit"]),
    run("Format", "prettier", ["--check", "--ignore-unknown", "--no-error-on-unmatched-pattern", ...files]),
    code.length ? run("Rules", "eslint", ["--no-warn-ignored", ...code]) : true,
    runTests(testsOf(files), ["tests/files"]),
    // Other changes have no way to break it.
    files.some((file) => /^(scripts\/|tsconfig|package)/.test(file)) ? run("Package", "npm", ["run", "build"]) : true,
  ])
  fine = !results.includes(false)
}
if (!fine) process.exitCode = 1
