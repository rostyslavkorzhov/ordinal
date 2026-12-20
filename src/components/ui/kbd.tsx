import { cn } from "@/lib/utils"

const looks = {
  // A see-through grey, so that the key stands out on every ground.
  default: "min-w-5 bg-pill px-1 font-medium",
  outline: "min-w-5 border border-small-border px-1 font-medium",
  ghost: "font-normal",
}

/** One key. Keys read from left to right on every page, also in a group. */
function Kbd({
  variant = "default",
  className,
  children,
  ...props
}: React.ComponentProps<"kbd"> & { variant?: keyof typeof looks }) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-centered icons-12 h-5 gap-1 rounded-xs font-sans small-print select-none",
        looks[variant],
        className
      )}
      {...props}
    >
      {typeof children === "string" ? <bdo dir="ltr">{children}</bdo> : children}
    </kbd>
  )
}

/** Keys that are pressed together, or one after the other. */
function KbdGroup({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-hstack gap-1 font-sans rtl:flex-row-reverse", className)}
      {...props}
    />
  )
}

export { Kbd, KbdGroup }
