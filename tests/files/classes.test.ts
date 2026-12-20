import { expect, test } from "vitest"

import { cn } from "../../src/lib/utils.ts"

test("a class from outside wins over what the part itself says", () => {
  expect(cn("grid place-items-center", "hstack")).toBe("place-items-center hstack")
  expect(cn("justify-start", "ends")).toBe("ends")
  expect(cn("text-sm text-foreground", "small-print")).toBe("small-print")
  expect(cn("min-w-10 flex-none", "take-rest")).toBe("take-rest")
  expect(cn("bg-card", "ground-subtle")).toBe("ground-subtle")
  expect(cn("ground-card", "ground-subtle")).toBe("ground-subtle")
})

test("one property from outside leaves the rest of a named group alone", () => {
  expect(cn("hstack", "items-start")).toBe("hstack items-start")
  expect(cn("small-print", "text-foreground")).toBe("small-print text-foreground")
  expect(cn("ground-card", "bg-muted")).toBe("ground-card bg-muted")
})
