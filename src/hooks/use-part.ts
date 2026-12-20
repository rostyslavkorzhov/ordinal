import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"

type Tag = keyof React.JSX.IntrinsicElements

/** The attributes of a tag, and `render` to put another element or component in its place. */
export type PartProps<T extends Tag> = Omit<useRender.ComponentProps<T>, "color" | "className"> & { className?: string }

/**
 * A part whose tag people can swap with `render`. `own` is what the part brings along: its slot, its classes and its
 * attributes. What comes in from outside wins, and classes are joined.
 */
export function usePart<T extends Tag>(
  tag: T,
  { slot, ...own }: { slot: string; className?: string; [attribute: string]: unknown },
  { render, ...props }: PartProps<T>
) {
  return useRender({
    defaultTagName: tag,
    render,
    props: { "data-slot": slot, ...own, ...props, className: cn(own.className, props.className) },
  })
}
