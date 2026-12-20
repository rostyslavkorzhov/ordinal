import "@/index.css"

import { afterEach, beforeAll, beforeEach, inject, vi } from "vitest"

declare module "vitest" {
  interface ProvidedContext {
    theme?: "light" | "dark"
    dir?: "ltr" | "rtl"
    /** Only these pages of the documentation. */
    pages?: string[]
    /** The checks that go through pages in this situation. */
    sweeps?: string[]
  }
}

// A new page takes clicks only after it has been drawn for the first time.
beforeAll(() => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))))
beforeEach(() => {
  document.documentElement.className = inject("theme") ?? "light"
  document.documentElement.dir = inject("dir") ?? "ltr"
  // Anything React or a library complains about is a failure, not a line in a log. `complaints()` reads them.
  vi.spyOn(console, "error")
})
afterEach(() => {
  vi.restoreAllMocks()
})
