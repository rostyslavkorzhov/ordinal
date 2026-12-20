import { cn } from "@/lib/utils"

const looks = {
  default: "text-sm leading-none font-medium",
  subtle: "small-print",
} as const

/** The name of a control. Give it `htmlFor`, or put the control inside. `subtle` is the 12px muted one of panels. */
function Label({
  variant = "default",
  className,
  ...props
}: React.ComponentProps<"label"> & {
  /** The 12px label of settings and panels. */
  variant?: keyof typeof looks
}) {
  return (
    <label
      data-slot="label"
      className={cn(
        "hstack gap-2 select-none",
        looks[variant],
        "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Label }
