import { cn } from "@/lib/utils"

/** Keeps the shape of what is in it, so that nothing jumps when a picture or a map arrives. */
function AspectRatio({
  ratio,
  className,
  style,
  ...props
}: React.ComponentProps<"div"> & {
  /** Width divided by height: `16 / 9`. */
  ratio: number
}) {
  return (
    <div
      data-slot="aspect-ratio"
      className={cn("relative", className)}
      style={{ aspectRatio: ratio, ...style }}
      {...props}
    />
  )
}

export { AspectRatio }
