import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const mentionVariants = cva(
  // The fill sits behind the text on its own layer, so a mention never changes the line height.
  "group/mention relative isolate inline-flex icons-14 max-w-full items-baseline gap-1.5 px-1.5 font-medium whitespace-nowrap focus-behind before:pointer-events-none before:absolute before:inset-x-0 before:-z-1 before:h-5 before:self-center before:rounded-sm before:bg-muted has-[>[data-icon=inline-end]]:pe-1 has-[>[data-icon=inline-start]]:ps-1 data-active:before:bg-accent [a,button]:hover:before:bg-accent [&>svg]:self-center",
  {
    variants: {
      variant: {
        default: "text-strong-foreground",
        muted: "font-normal text-muted-foreground",
        /** Blue. For the people who are asked to read it. */
        interactive:
          "text-interactive-foreground before:bg-interactive-soft [a,button]:cursor-pointer [a,button]:hover:before:bg-interactive-soft-hover",
        /** A file with a thin line around it, 20px high. */
        attachment:
          "icons-12 gap-1 text-strong-foreground before:rounded-xs before:border before:border-border before:bg-background",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

/** A person, record or file named inside a sentence. */
function Mention({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof mentionVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">({ className: cn(mentionVariants({ variant }), className) }, props),
    render,
    state: { slot: "mention", variant },
  })
}

function MentionLabel({ className, ...props }: React.ComponentProps<"span">) {
  return <span dir="auto" data-slot="mention-label" className={cn("min-w-0 truncate", className)} {...props} />
}

export { Mention, MentionLabel, mentionVariants }
