// For scripts that make files. With `--check` nothing is written: the script fails when a file is out of date.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import * as prettier from "prettier"

const checking = process.argv.includes("--check")
const made = new Set()
const stale = []

export function write(file, body) {
  made.add(file)
  if (existsSync(file) && readFileSync(file, "utf8") === body) return
  if (checking) return void stale.push(file)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, body)
}

/** For files people also read: formatted like the rest of the code. */
export async function writeFormatted(file, body) {
  write(file, await prettier.format(body, { ...(await prettier.resolveConfig(file)), filepath: file }))
}

/** Takes files out of a folder that belong to something that no longer exists. */
export function tidy(folder) {
  if (!existsSync(folder)) return
  for (const entry of readdirSync(folder, { recursive: true, withFileTypes: true })) {
    const file = join(entry.parentPath, entry.name)
    if (!entry.isFile() || made.has(file)) continue
    if (checking) stale.push(file)
    else rmSync(file)
  }
}

export function finish(command, summary) {
  if (!stale.length) return console.log(checking ? "Up to date" : summary)
  console.error(`Out of date, run \`npm run ${command}\`:\n  ${stale.join("\n  ")}`)
  process.exit(1)
}
