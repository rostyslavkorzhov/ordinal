import { readdirSync, readFileSync } from "node:fs"

import { fileName, sampleFiles, samplesIn, type Sample } from "../../src/gallery/samples.ts"

export const read = (file: string) => readFileSync(file, "utf8")
export const json = (file: string) => JSON.parse(read(file))

/** Every component by the name the documentation and the package use: `button`, `site/hero`. */
export const components = ["ui", "site"].flatMap((folder) =>
  readdirSync(`src/components/${folder}`).map((file) => ({
    id: `${folder === "site" ? "site/" : ""}${file.replace(".tsx", "")}`,
    file: `src/components/${folder}/${file}`,
    text: read(`src/components/${folder}/${file}`),
  }))
)

/** Every sample of the documentation, with the code a visitor can copy. */
export const samples: Sample[] = sampleFiles.flatMap((file) => samplesIn(read(`src/gallery/demos/${file}.tsx`)))

/** The file a sample is copied into, so that samples which need each other find each other. */
export const copied = ({ name }: Sample) => `src/copied/${fileName(name)}.tsx`
