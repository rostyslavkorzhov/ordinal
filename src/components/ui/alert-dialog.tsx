"use client"

import * as React from "react"
import { AlertDialog as Base } from "@base-ui/react/alert-dialog"

import { Button, type ButtonProps } from "@/components/ui/button"
import { useFrame } from "@/hooks/use-frame"
import { useIsDrawer } from "@/hooks/use-mobile"
import { dialogMotion, drawerMotion, overlayMotion } from "@/lib/motion"
import { formInside, layer, linksInside, scrim } from "@/lib/styles"
import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

/** A question that has to be answered. A click outside does not close it. */
function AlertDialog(props: Base.Root.Props) {
  return <Base.Root {...props} />
}

function AlertDialogTrigger(props: Base.Trigger.Props) {
  return <Base.Trigger data-slot="alert-dialog-trigger" {...props} />
}

const sizes = { sm: "max-w-xs", default: "max-w-xs sm:max-w-sm", md: "max-w-xs sm:max-w-md" } as const

/**
 * Interrupts. Keep it for things that cannot be undone, and name the action on the button.
 * On a phone the question comes up from the bottom edge, where the thumb is; `presentation="dialog"` keeps it
 * in the middle there too.
 */
function AlertDialogContent({
  size = "default",
  presentation = "responsive",
  className,
  ...props
}: Base.Popup.Props & {
  /** 320, 384 and 448px wide. */
  size?: keyof typeof sizes
  presentation?: "dialog" | "drawer" | "responsive"
}) {
  const drawer = useIsDrawer(presentation)
  return (
    <Base.Portal container={useFrame()}>
      <Base.Backdrop data-slot="alert-dialog-overlay" className={cn(scrim, overlayMotion)} />
      <Base.Popup
        data-slot="alert-dialog-content"
        data-size={size}
        data-presentation={drawer ? "drawer" : "dialog"}
        className={cn(
          layer,
          formInside,
          "grid w-full gap-4 ground-popover p-4 text-sm text-foreground",
          drawer
            ? [
                "inset-0 top-auto max-h-[80%] overflow-y-auto rounded-t-3xl border-t pb-[calc(--spacing(4)+env(safe-area-inset-bottom))]",
                drawerMotion,
              ]
            : [
                "top-1/2 left-1/2 -translate-1/2 rounded-3xl shadow-raised ring-1 ring-popover-border",
                sizes[size],
                dialogMotion,
              ],
          className
        )}
        {...props}
      />
    </Base.Portal>
  )
}

/** The question and what it means, with an icon in front of both if there is one. */
function AlertDialogHeader({ className, ...props }: Div) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn(
        "grid grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_auto] content-start items-start gap-y-1.5 text-start *:col-start-2 print:hidden",
        className
      )}
      {...props}
    />
  )
}

const tones = {
  muted: "bg-muted",
  interactive: "bg-interactive-soft text-interactive-hover-foreground",
  success: "bg-success text-success-foreground",
  warning: "bg-warning text-warning-foreground",
  destructive: "bg-destructive-soft text-destructive",
} as const

/** An icon before the title. The tone repeats what the title says; it never says more. */
function AlertDialogMedia({
  tone = "muted",
  className,
  ...props
}: Div & {
  /** What the question is about: `destructive` for what cannot be undone. */
  tone?: keyof typeof tones
}) {
  return (
    <div
      data-slot="alert-dialog-media"
      data-tone={tone}
      className={cn(
        "col-start-1! row-span-2 me-4 grid icons-20 size-10 place-items-center rounded-lg",
        tones[tone],
        className
      )}
      {...props}
    />
  )
}

function AlertDialogTitle({ className, ...props }: Base.Title.Props) {
  return <Base.Title data-slot="alert-dialog-title" className={cn("text-base font-semibold", className)} {...props} />
}

function AlertDialogDescription({ className, ...props }: Base.Description.Props) {
  return (
    <Base.Description
      data-slot="alert-dialog-description"
      className={cn("text-muted-foreground max-md:text-balance md:text-pretty", linksInside, className)}
      {...props}
    />
  )
}

/** The buttons, the one that does it last. */
function AlertDialogFooter({ className, ...props }: Div) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn("flex flex-wrap justify-end gap-2 pt-1", className)}
      {...props}
    />
  )
}

/** Does it and closes. For something that takes a while, use a `Button` and close the dialog yourself. */
function AlertDialogAction({ variant, size, color, loading, ...props }: ButtonProps) {
  return (
    <Base.Close data-slot="alert-dialog-action" render={<Button {...{ variant, size, color, loading }} />} {...props} />
  )
}

function AlertDialogCancel({ variant = "outline", children = "Cancel", ...props }: ButtonProps) {
  return (
    <Base.Close data-slot="alert-dialog-cancel" render={<Button variant={variant} {...props} />}>
      {children}
    </Base.Close>
  )
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
}
