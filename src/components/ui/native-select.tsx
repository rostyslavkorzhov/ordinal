import * as React from "react"
import { UnfoldMoreIcon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { actionSurface, fieldOff, focusRing, invalidRing } from "@/lib/styles"
import { cn } from "@/lib/utils"

const sizes = { default: "h-8 rounded-lg", sm: "h-7 rounded-md" }

/** The select of the browser in our clothes. On a phone it opens the list people know from there. */
function NativeSelect({
  size = "default",
  className,
  ...props
}: Omit<React.ComponentProps<"select">, "size"> & {
  /** 32 or 28px high. */
  size?: keyof typeof sizes
}) {
  return (
    // Two things in the same place: the select, and over its end the arrow.
    <div
      data-slot="native-select-wrapper"
      data-size={size}
      className={cn("grid w-fit items-center *:[grid-area:1/1] has-disabled:opacity-50", className)}
    >
      <select
        data-slot="native-select"
        className={cn(
          "w-full min-w-0 appearance-none border ps-2.5 pe-8 text-sm transition-colors select-none disabled:pointer-events-none",
          actionSurface.outline,
          fieldOff,
          focusRing,
          invalidRing,
          sizes[size]
        )}
        {...props}
      />
      <Icon
        icon={UnfoldMoreIcon}
        className="pointer-events-none me-2.5 size-4 justify-self-end text-muted-foreground"
      />
    </div>
  )
}

/** The list is drawn by the browser, in its own colours. */
const native = "bg-[Canvas] text-[CanvasText]"

function NativeSelectOption({ className, ...props }: React.ComponentProps<"option">) {
  return <option data-slot="native-select-option" className={cn(native, className)} {...props} />
}

function NativeSelectOptGroup({ className, ...props }: React.ComponentProps<"optgroup">) {
  return <optgroup data-slot="native-select-optgroup" className={cn(native, className)} {...props} />
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption }
