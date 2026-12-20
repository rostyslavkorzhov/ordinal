import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/** This system's own sizes. Without them `text-display-48 text-foreground` would be read as two colours and lose its size. */
const merge = extendTailwindMerge<
  "display-text" | "icons" | "hit-area" | "line" | "column" | "middle" | "rest" | "print" | "ground" | "row"
>({
  extend: {
    theme: {
      text: ["4xs", "3xs", "2xs", "md"],
      "font-weight": ["book"],
      radius: ["2xs", "inherit"],
      shadow: ["floating", "raised", "pin-edge-left", "pin-edge-right"],
      ease: ["smooth-out", "bounce", "bounce-strong", "bounce-double"],
      spacing: [
        "page-top",
        "header-row",
        "shell-glyph",
        "shell-glyph-gap",
        "shell-mark",
        "sidebar-row-inset",
        "sidebar-sub-indent",
        "sidebar-guide",
        "sidebar-sub-step",
      ],
      container: ["site"],
    },
    classGroups: {
      duration: [{ duration: ["micro", "quick", "fast", "medium", "slow", "very-slow"] }],
      // Not "display": that name belongs to flex, block, grid and hidden.
      "display-text": [
        "text-display-72",
        "text-display-64",
        "text-display-56",
        "text-display-48",
        "text-display-40",
        "text-display-72-medium",
        "text-display-64-medium",
        "text-display-56-medium",
        "text-display-48-medium",
        "text-display-40-medium",
      ],
      icons: [{ icons: ["10", "12", "14", "16", "18", "20", "24"] }],
      "hit-area": [{ "hit-area": ["1", "2", "3"] }],
      line: ["hstack", "inline-hstack"],
      column: ["vstack"],
      middle: ["centered", "inline-centered", "ends"],
      rest: ["take-rest"],
      print: ["small-print"],
      ground: [{ ground: [(name: string) => name !== ""] }],
      row: ["row-ground", "row-cells", "row-state"],
    },
    conflictingClassGroups: {
      "display-text": ["font-size", "leading", "tracking", "font-weight"],
      "font-size": ["display-text"],
      // One way only: a later class for one property stands above these in the stylesheet anyway.
      line: ["display", "align-items"],
      column: ["display", "flex-direction"],
      middle: ["display", "align-items", "justify-content"],
      rest: ["flex", "min-w"],
      print: ["font-size", "text-color"],
      ground: ["bg-color"],
      row: ["bg-color", "rounded"],
    },
  },
})

/** Joins class names, leaves out what is false, and lets the later of two that contradict each other win. */
export const cn = (...classes: ClassValue[]) => merge(clsx(classes))
