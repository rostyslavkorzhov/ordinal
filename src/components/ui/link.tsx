import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

const linkVariants = cva(
  "cursor-pointer rounded-xs decoration-from-font underline-offset-[3px] focus-glow transition-colors [&>[data-icon=inline-end]]:ms-1 [&>[data-icon=inline-start]]:me-1 [&>[data-icon]]:inline-block [&>[data-icon]]:size-[1em] [&>[data-icon]]:align-[-0.125em]",
  {
    variants: {
      variant: {
        default: "text-foreground underline hover:text-foreground/80",
        interactive: "text-interactive-foreground hover:text-interactive-hover-foreground hover:underline",
        muted: "text-muted-foreground underline hover:text-foreground",
        subtle: "text-subtle-foreground underline hover:text-foreground",
        /** No underline, for menus, footers and lists where everything is a link. */
        quiet: "text-muted-foreground no-underline hover:text-foreground",
        color: "text-hue-soft-foreground underline hover:text-hue-soft-foreground/80",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

/** Links in running text are underlined. `color` takes a hue, for a link inside a tinted box. */
function Link({
  className,
  variant = "default",
  color,
  render,
  ...props
}: Omit<useRender.ComponentProps<"a">, "color"> & {
  variant?: Exclude<VariantProps<typeof linkVariants>["variant"], "color" | null>
  color?: Hue
}) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      { className: cn(linkVariants({ variant: color ? "color" : variant }), color && `hue-${color}`, className) },
      props
    ),
    render,
    state: { slot: "link", variant },
  })
}

export { Link, linkVariants }
