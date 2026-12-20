// Finds class names that look like Tailwind but mean nothing: a typo, or a token that does not exist.
// `node scripts/check-classes.mjs` prints them; the test suite runs the same check.
import { readdirSync, readFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { __unstable__loadDesignSystem } from "@tailwindcss/node"

const root = resolve(dirname(new URL(import.meta.url).pathname.replaceAll("%20", " ")), "..")

/** Class names that are only hooks for other selectors, or belong to a library. */
const hooks =
  /^(group|peer)(\/[\w-]+)?$|^(dark|toaster|not-longform|longform(-\w+)?|hue-[a-z]+|cn-[\w-]+|recharts-[\w-]+|size-\*|site-[\w-]+)$/
/** One word alone can be a prop. With one of these in front it can only be a class. */
const prefixed =
  /^(?:[^\s:]+:)*-?(?:bg|text|border|ring|fill|stroke|shadow|rounded|duration|ease|animate|from|via|to|icons|font|leading|tracking|size|gap)-/

export async function unknownClasses(folders = ["src/components", "src/lib", "src/gallery"]) {
  const css = readFileSync(join(root, "src/index.css"), "utf8")
  const design = await __unstable__loadDesignSystem(css, { base: join(root, "src") })
  const strings = []
  // Names of class groups, not of classes.
  const skip = ["src/lib/utils.ts"]
  for (const folder of folders)
    for (const file of readdirSync(join(root, folder), { recursive: true })) {
      if (!/\.tsx?$/.test(file) || skip.includes(`${folder}/${file}`)) continue
      const source = readFileSync(join(root, folder, file), "utf8")
        .replace(/^import[\s\S]*?from ".*"$/gm, "")
        .replace(/data-slot="[^"]*"/g, "")
      for (const match of source.matchAll(/"((?:[^"\\\n]|\\.)*)"|`([^`]*)`/g))
        strings.push({ file: `${folder}/${file}`, names: (match[1] ?? match[2]).split(/\s+/).filter(Boolean) })
    }
  const all = [...new Set(strings.flatMap((string) => string.names))].filter((name) => !name.includes("${"))
  const compiled = design.candidatesToCss(all)
  const known = new Set(all.filter((name, index) => compiled[index] !== null || hooks.test(name)))
  const unknown = new Map()
  for (const { file, names } of strings) {
    // Prose has no classes in it. A list of classes has several, and one stranger among them is a mistake.
    const classes = names.filter((name) => known.has(name) && /[-:[]/.test(name)).length
    const suspects = names.filter((name) => all.includes(name) && !known.has(name))
    for (const name of suspects)
      if (names.length === 1 ? prefixed.test(name) : classes >= names.length / 2 && /^[!a-z@*[-]/.test(name))
        unknown.set(name, (unknown.get(name) ?? new Set()).add(file))
  }
  return [...unknown].map(([name, files]) => ({ name, files: [...files] }))
}

if (process.argv[1]?.endsWith("check-classes.mjs")) {
  const unknown = await unknownClasses()
  for (const { name, files } of unknown) console.log(`${name}  (${files.join(", ")})`)
  console.log(unknown.length ? `${unknown.length} class names mean nothing` : "Every class name means something")
  process.exitCode = unknown.length ? 1 : 0
}
