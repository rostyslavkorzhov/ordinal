import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { playwright } from "@vitest/browser-playwright"
import type { ProvidedContext } from "vitest"
import { defineConfig } from "vitest/config"

import { index } from "./scripts/index-plugin.ts"
import { drag } from "./tests/support/commands.ts"

// Three kinds of tests.
// `files` reads the source in Node: tokens, class names, documentation, copied code.
// `components` uses the parts with the keyboard and the pointer. It runs in Chromium, because a menu, a pinned column
// or a folding row only means something where there is a layout.
// `website` shows the landing page and every sample of the documentation in four situations and opens what opens.

// How long a step may take. Thirteen pages start at once, and a rented machine is slower than the one on the desk.
// There a test also gets a second try, and the report says which one needed it.
const patience = process.env.CI ? 30_000 : 10_000
const retry = process.env.CI ? 1 : 0

type Situation = NonNullable<Parameters<typeof playwright>[0]>["contextOptions"]
const chromium = (situation: Situation = {}) =>
  playwright({
    actionTimeout: patience,
    contextOptions: { permissions: ["clipboard-read", "clipboard-write"], ...situation },
  })
const browser = { enabled: true, headless: true, provider: chromium(), screenshotFailures: false, commands: { drag } }
const wide = { width: 1280, height: 900 }

/** Only these pages, separated by commas. scripts/check.mjs names the ones that belong to a change. */
const pages = process.env.PAGES ? process.env.PAGES.split(",") : undefined
/** What a situation looks at: checks that go through all pages, and other tests. It gets what can differ there. */
const website = (sweeps: string[], others: string[], provide: Partial<ProvidedContext> = {}) => ({
  include: [...(pages ? ["together"] : sweeps), ...others].map((name) => `tests/website/${name}.test.tsx`),
  provide: { ...provide, pages, sweeps },
})

export default defineConfig({
  plugins: [react(), tailwindcss(), index()],
  resolve: { alias: { "@": resolve(import.meta.dirname, "./src") } },
  // Found beforehand. A package that turns up in the middle of a run reloads the page, and the tests in it are lost.
  optimizeDeps: { entries: ["src/**/*.{ts,tsx}", "tests/**/*.{ts,tsx}"] },
  test: {
    projects: [
      { extends: true, test: { name: "files", include: ["tests/files/**/*.test.ts"], testTimeout: 60_000 } },
      {
        extends: true,
        test: {
          name: "components",
          include: ["tests/components/**/*.test.tsx"],
          setupFiles: ["tests/support/setup.ts"],
          testTimeout: 6 * patience,
          retry,
          expect: { poll: { timeout: patience } },
          browser: { ...browser, instances: [{ browser: "chromium", name: "components", viewport: wide }] },
        },
      },
      {
        extends: true,
        test: {
          name: "website",
          setupFiles: ["tests/support/setup.ts"],
          testTimeout: 6 * patience,
          retry,
          expect: { poll: { timeout: patience } },
          browser: {
            ...browser,
            instances: [
              {
                browser: "chromium",
                name: "wide",
                viewport: wide,
                ...website(["samples", "popups", "focus", "colours"], ["menu", "addresses", "landing"]),
              },
              {
                browser: "chromium",
                name: "phone, dark, less motion",
                viewport: { width: 320, height: 700 },
                provider: chromium({ reducedMotion: "reduce" }),
                ...website(["samples", "popups", "focus", "colours"], ["menu", "addresses", "landing"], {
                  theme: "dark",
                }),
              },
              {
                browser: "chromium",
                name: "right to left",
                viewport: wide,
                ...website(["samples", "popups"], ["menu", "landing"], { dir: "rtl" }),
              },
              {
                browser: "chromium",
                name: "high contrast",
                viewport: wide,
                provider: chromium({ forcedColors: "active" }),
                ...website(["samples", "focus", "chosen"], []),
              },
            ],
          },
        },
      },
    ],
  },
})
