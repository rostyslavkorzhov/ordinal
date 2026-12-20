import { inject } from "vitest"

// For a few pages it is quicker when all checks share one page of the browser, because it loads everything once. Which
// ones a situation gets is said in vitest.config.ts.
const files = import.meta.glob("./{samples,popups,focus,colours,chosen}.test.tsx")
for (const name of inject("sweeps")!) await files[`./${name}.test.tsx`]()
