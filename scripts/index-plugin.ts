// The documentation lists every sample and every component without loading them. This reads their files on the computer
// that builds the website. The browser gets the list, and brings a file when somebody opens its page.
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import type { Plugin } from "vite"

import { sampleFiles, samplesIn } from "../src/gallery/samples.ts"

const source = join(import.meta.dirname, "../src")
const read = (file: string) => readFileSync(join(source, file), "utf8")

const samples = () =>
  sampleFiles.flatMap((file) =>
    samplesIn(read(`gallery/demos/${file}.tsx`)).map(({ page, name, id, title, text }) => ({
      page,
      name,
      id,
      title,
      text,
      file,
    }))
  )

/** Whether a component takes its behaviour from Base UI, and the parts of the system it is built from. */
const components = () =>
  Object.fromEntries(
    ["ui/", "site/"].flatMap((folder) =>
      readdirSync(join(source, "components", folder)).map((file) => {
        const text = read(`components/${folder}${file}`)
        const parts = [...text.matchAll(/from "@\/components\/(?:ui\/)?([\w/-]+)"/g)].map(([, part]) => part)
        return [
          `${folder}${file}`.replace(/^ui\/|\.tsx$/g, ""),
          { base: text.includes("@base-ui/react"), parts: [...new Set(parts)] },
        ]
      })
    )
  )

const list = () =>
  `export const samples = ${JSON.stringify(samples())}\nexport const components = ${JSON.stringify(components())}`

export function index(): Plugin {
  const name = "virtual:index"
  const id = `\0${name}`
  let sent = ""
  return {
    name: "documentation-index",
    resolveId: (wanted) => (wanted === name ? id : null),
    load: (wanted) => (wanted === id ? (sent = list()) : null),
    // Another title, a new sample: the menu changes, so the page starts again. Everything else changes in place.
    hotUpdate({ file }) {
      const { hot, moduleGraph } = this.environment
      const known = moduleGraph.getModuleById(id)
      if (!known || !file.startsWith(source) || list() === sent) return
      moduleGraph.invalidateModule(known)
      hot.send({ type: "full-reload" })
      return []
    },
  }
}
