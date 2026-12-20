import axe, { type NodeResult } from "axe-core"

import { wordsIn } from "./browser"

/** Axe compares a name with everything that can be seen. The initials in a face are hidden from screen readers, and no name has them. */
const onlyInitials = (id: string, { element }: NodeResult) =>
  id === "label-content-name-mismatch" &&
  element!.getAttribute("aria-label")!.toLowerCase().includes(wordsIn(element!).toLowerCase())

/** What is wrong with a piece of a page, as readable lines. An empty list is what a test wants. */
export async function problems(element: Element) {
  const { violations } = await axe.run(element, {
    resultTypes: ["violations"],
    elementRef: true,
    rules: {
      // The colours are taken as they are. docs/accessibility.md lists where they stay under the recommended contrast.
      "color-contrast": { enabled: false },
      // A sample is a piece of a page, so it has no main heading and no landmarks around it, and several share one document.
      region: { enabled: false },
      "landmark-no-duplicate-main": { enabled: false },
      "page-has-heading-one": { enabled: false },
    },
  })
  return violations.flatMap(({ id, nodes }) =>
    nodes.flatMap((node) => {
      if (onlyInitials(id, node)) return []
      const { html, failureSummary } = node
      const why = failureSummary?.split("\n").slice(1).join(" ").trim()
      return `${id}: ${why} — ${html.slice(0, 200)}`
    })
  )
}
