import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const thumbnailVariants = cva(
  "group/thumbnail relative hstack w-fit max-w-full min-w-0 gap-2 rounded-2xl border text-sm text-foreground has-[>[data-slot=thumbnail-content]]:px-2.5 has-[>[data-slot=thumbnail-content]]:py-2 has-[>[data-slot=thumbnail-media]]:p-2",
  {
    variants: {
      /** The ground: grey, a border, or none. */
      variant: {
        default: "border-transparent bg-muted",
        outline: "border-border bg-background",
        ghost: "border-transparent",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

/** A file in a conversation: a 40px picture, its name and where it came from. Without a picture the text keeps its own padding. */
function Thumbnail({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof thumbnailVariants>) {
  return (
    <div
      data-slot="thumbnail"
      data-variant={variant}
      className={cn(thumbnailVariants({ variant }), className)}
      {...props}
    />
  )
}

/** Put an `<img>` in it, or an icon for files that have no picture. */
function ThumbnailMedia({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="thumbnail-media"
      className={cn(
        "relative centered aspect-square icons-16 size-10 shrink-0 overflow-hidden rounded-lg bg-muted text-muted-foreground group-data-[variant=default]/thumbnail:has-[>svg]:bg-background [&>img]:aspect-square [&>img]:w-full [&>img]:object-cover",
        className
      )}
      {...props}
    />
  )
}

function ThumbnailContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="thumbnail-content" className={cn("max-w-full take-rest leading-tight", className)} {...props} />
  )
}

function ThumbnailTitle({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      dir="auto"
      data-slot="thumbnail-title"
      className={cn("block max-w-full truncate text-match-parent text-sm font-medium", className)}
      {...props}
    />
  )
}

function ThumbnailDescription({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="thumbnail-description"
      className={cn("mt-0.5 block max-w-full truncate text-start text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export { Thumbnail, ThumbnailContent, ThumbnailDescription, ThumbnailMedia, ThumbnailTitle, thumbnailVariants }
