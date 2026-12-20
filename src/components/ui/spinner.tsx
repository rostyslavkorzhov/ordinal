import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const spinnerVariants = cva("shrink-0", {
  variants: {
    size: { xs: "size-3", sm: "size-3.5", default: "size-4", md: "size-5", lg: "size-6" },
  },
  defaultVariants: { size: "default" },
})

const quarter = (2 * Math.PI * 9) / 4

/**
 * A quarter arc on a faint ring, in the colour of the text around it. Add `text-interactive` when it stands alone.
 * `size={null}` follows the icon size of whatever it sits in. `variant="rays"` is the eight fading spokes.
 */
function Spinner({
  className,
  size = "default",
  variant = "circle",
  label = "Loading",
  ...props
}: Omit<React.ComponentProps<"svg">, "color"> &
  VariantProps<typeof spinnerVariants> & {
    variant?: "circle" | "rays"
    /** What is loading, for screen readers. Leave out when the words are next to it. */
    label?: string
  }) {
  return (
    <svg
      data-slot="spinner"
      data-size={size ?? undefined}
      data-variant={variant}
      role="status"
      aria-label={props["aria-hidden"] ? undefined : label}
      viewBox="0 0 24 24"
      fill="none"
      className={cn(
        size === null ? "size-(--icon-size,1rem) shrink-0" : spinnerVariants({ size }),
        variant === "circle" && "animate-spin motion-reduce:animate-[spin_2s_linear_infinite]",
        className
      )}
      {...props}
    >
      {variant === "circle" ? (
        <g stroke="currentColor" strokeWidth="2.5">
          <circle cx="12" cy="12" r="9" strokeOpacity="0.08" />
          <circle
            cx="12"
            cy="12"
            r="9"
            strokeLinecap="round"
            strokeDasharray={`${quarter} ${quarter * 3}`}
            transform="rotate(-90 12 12)"
          />
        </g>
      ) : (
        Array.from({ length: 8 }, (_, ray) => (
          <rect
            key={ray}
            x="11"
            y="1"
            width="2"
            height="6"
            rx="1"
            fill="currentColor"
            transform={`rotate(${ray * 45} 12 12)`}
            className="animate-spinner-ray"
            style={{ animationDelay: `${((0.75 / 8) * ray).toFixed(3)}s` }}
          />
        ))
      )}
    </svg>
  )
}

/** A spinner inside a sentence, as high as the text around it. */
function InlineSpinner({ className, ...props }: React.ComponentProps<typeof Spinner>) {
  return (
    <Spinner data-slot="inline-spinner" className={cn("inline-block size-[1em] align-middle", className)} {...props} />
  )
}

export { InlineSpinner, Spinner }
