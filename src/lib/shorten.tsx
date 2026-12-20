import * as React from "react"

const isText = (part: unknown) => typeof part === "string" || typeof part === "number"

/**
 * Words that stand bare in a flex row are cut off in the middle of a letter, because only an element can end in "…".
 * This gives them an element, and one that follows the direction of its words: "16 Sept, late" stays in order on an
 * Arabic page. Pass `TruncatedText` as the second argument to show all of it under the pointer.
 */
export function shorten(children: React.ReactNode, Words: React.ElementType = "bdi"): React.ReactNode {
  if (React.isValidElement<React.PropsWithChildren>(children) && children.type === React.Fragment)
    return shorten(children.props.children, Words)
  const parts = React.Children.toArray(children)
  if (!parts.some(isText)) return children
  return parts.map((part, i) => {
    if (!isText(part)) return part
    // `{count} orders` arrives in two pieces and stays one sentence.
    if (isText(parts[i - 1])) return null
    const end = parts.findIndex((other, j) => j > i && !isText(other))
    const words = parts.slice(i, end < 0 ? undefined : end)
    if (!words.join("").trim()) return null
    return (
      <Words key={i} className="truncate text-match-parent">
        {words}
      </Words>
    )
  })
}
