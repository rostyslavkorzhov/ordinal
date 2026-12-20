"use client"

import * as React from "react"
import {
  Alert02Icon,
  Cancel01Icon,
  CancelCircleIcon,
  CheckmarkCircle02Icon,
  InformationCircleIcon,
} from "@hugeicons/core-free-icons"
import { toast, Toaster as Sonner, type ToasterProps } from "sonner"

import { buttonVariants } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

const classNames = {
  toast:
    "hstack w-(--width) gap-2 rounded-xl border border-popover-border ground-popover py-3.5 ps-3.5 pe-11 text-popover-foreground shadow-floating [--surface-active:var(--accent)] [--surface-hover:var(--accent)] has-[>[data-button]]:pe-3.5 has-[>[data-content]>[data-description]]:items-start data-[type=loading]:pe-3.5",
  icon: "relative hstack size-4 shrink-0",
  content: "vstack take-rest gap-0.5",
  title: "text-xs font-medium",
  description: "small-print",
  actionButton: cn(buttonVariants({ variant: "ghost", size: "xs" }), "text-muted-foreground [[data-button]+&]:-ms-2"),
  cancelButton: cn(buttonVariants({ variant: "ghost", size: "xs" }), "text-muted-foreground"),
  closeButton: cn(
    buttonVariants({ variant: "ghost", size: "icon-xs" }),
    // An action replaces the close button: one way out is enough.
    "absolute end-3 top-2.5 icons-16 text-muted-foreground [[data-sonner-toast]:has(>[data-button])>&]:hidden"
  ),
}

/** Confirms what just happened. Bottom right on large screens, top centre on phones. */
function Toaster({ position, toastOptions, ...props }: ToasterProps) {
  const narrow = useNarrow()
  return (
    <Sonner
      position={position ?? (narrow ? "top-center" : "bottom-right")}
      closeButton
      icons={{
        success: <Icon icon={CheckmarkCircle02Icon} className="text-success-foreground" />,
        info: <Icon icon={InformationCircleIcon} className="text-interactive" />,
        warning: <Icon icon={Alert02Icon} className="text-warning-icon" />,
        error: <Icon icon={CancelCircleIcon} className="text-destructive" />,
        loading: <Spinner className="text-interactive" />,
        close: <Icon icon={Cancel01Icon} />,
      }}
      toastOptions={{ ...toastOptions, unstyled: true, classNames: { ...classNames, ...toastOptions?.classNames } }}
      {...props}
    />
  )
}

const query = "(max-width: 600px)"

function useNarrow() {
  return React.useSyncExternalStore(
    (notify) => {
      const list = window.matchMedia(query)
      list.addEventListener("change", notify)
      return () => list.removeEventListener("change", notify)
    },
    () => window.matchMedia(query).matches,
    () => false
  )
}

export { toast, Toaster }
