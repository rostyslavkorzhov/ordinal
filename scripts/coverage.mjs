// Which parts of the system no sample shows. `node scripts/coverage.mjs` prints them; the test suite fails on them.
import { readdirSync, readFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const read = (folder) =>
  readdirSync(join(root, folder))
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => ({ file: `${folder}/${file}`, text: readFileSync(join(root, folder, file), "utf8") }))

/** Every component a file exports, in capitals. Hooks, variants, contexts and types are not visible parts. */
const partsOf = (text) =>
  [...text.matchAll(/^export \{([^}]*)\}/gm)]
    .flatMap((match) => match[1].split(","))
    .map((name) => name.trim().replace(/^.* as /, ""))
    .filter((name) => /^[A-Z]/.test(name) && !name.endsWith("Context"))

/** Parts that other parts put in place. People only meet them when they build a popup of their own. */
const inside = new Set(["CalendarDayButton", "ComboboxClear", "ScrollBar"])

export function unseen() {
  const samples = ["src/gallery/demos", "src/gallery", "src/components/samples"]
    .flatMap(read)
    .map(({ text }) => text)
    .join("\n")
  const components = ["src/components/ui", "src/components/site"].flatMap(read)
  return components.flatMap(({ file, text }) =>
    partsOf(text)
      .filter((name) => !inside.has(name) && !new RegExp(`<${name}\\b`).test(samples))
      .map((name) => ({ name, file }))
  )
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const missing = unseen()
  for (const { name, file } of missing) console.log(`${name}  (${file})`)
  console.log(missing.length ? `${missing.length} parts have no sample` : "Every part has a sample")
  process.exitCode = missing.length ? 1 : 0
}
