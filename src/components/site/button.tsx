import { ArrowRight02Icon } from "@hugeicons/core-free-icons"

import { Button, type ButtonProps } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

/** The button of a page: 44px on a phone, 40px with 14px text from there on. */
function SiteButton({ className, ...props }: ButtonProps) {
  return (
    <Button data-slot="site-button" size="xl" className={cn("px-5 sm:h-10 sm:px-4 sm:text-sm", className)} {...props} />
  )
}

/** A button that leads on: its arrow goes a little ahead of the pointer. `size="xl"` is the one for a closing picture. */
function SiteAction({ className, children, size = "default", ...props }: ButtonProps) {
  return (
    <Button
      data-slot="site-action"
      size={size}
      className={cn(size === "xl" && "icons-16 sm:h-10 sm:text-sm", className)}
      {...props}
    >
      {children}
      <Icon
        flip
        data-icon="inline-end"
        icon={ArrowRight02Icon}
        className="transition-transform duration-quick ease-smooth-out group-hover/button:translate-x-(--distance-tiny) rtl:group-hover/button:-translate-x-(--distance-tiny)"
      />
    </Button>
  )
}

export { SiteAction, SiteButton }
