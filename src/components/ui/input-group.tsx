"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { Button, type ButtonProps } from "@/components/ui/button"
import { Input, type InputProps } from "@/components/ui/input"
import { Textarea, type TextareaProps } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

const group = cva(
  [
    "group/input-group relative hstack w-full min-w-0 border transition-colors outline-none",
    "control-focus:border-ring control-focus:ring-3 control-focus:ring-ring/30",
    "control-wrong:border-destructive control-wrong:ring-(--wrong-glow)",
    "control-off:bg-field-off control-off:opacity-50 control-off:[--pale:1]",
    // With an addon above or below, or with a text area, it is as high as it has to be.
    "has-[>[data-align^=block]]:h-auto has-[>[data-align^=block]]:flex-col has-[>textarea]:h-auto",
    "has-[>[data-align=inline-end]]:[&>input]:pe-1.5 has-[>[data-align=inline-start]]:[&>input]:ps-1.5",
  ],
  {
    variants: {
      variant: {
        outline: "border-input bg-control",
        base: "border-border bg-field",
        subtle: "border-transparent bg-field",
        ghost: "border-transparent",
        inline: "rounded-none border-none control-focus:ring-0",
        /** A white sheet with round corners, for the question to an assistant. */
        raised: "border-border bg-card",
      },
      /** 24, 28, 32 and 36px high. */
      size: {
        xs: "h-6 rounded-sm [&>input]:h-5.5 [&>input]:py-0.75 [&>input]:text-xs",
        sm: "h-7 rounded-md [&>input]:h-6.5 [&>input]:text-xs",
        default: "h-8 rounded-lg",
        lg: "h-9 rounded-lg",
      },
    },
    compoundVariants: [{ variant: "raised", class: "h-auto rounded-3xl" }],
    defaultVariants: { variant: "outline", size: "default" },
  }
)

/** One border around an input and everything that belongs to it: icons, units, buttons. */
function InputGroup({ variant, size, className, ...props }: React.ComponentProps<"div"> & VariantProps<typeof group>) {
  return <div data-slot="input-group" role="group" className={cn(group({ variant, size }), className)} {...props} />
}

/** A button or a key at the very edge moves a little outwards: it has a margin of its own. */
const addonPlaces = {
  "inline-start": "order-first ps-2 has-[>button]:ms-[-0.3rem] has-[>kbd]:ms-[-0.15rem]",
  "inline-end": "order-last pe-2 has-[>button]:me-[-0.3rem] has-[>kbd]:me-[-0.15rem]",
  "block-start": "order-first w-full px-2.5 pt-2",
  "block-end": "order-last w-full px-2.5 pb-2",
} as const

/** Something next to the text. A click on it goes to the input, unless it hits a button or a link. */
function InputGroupAddon({
  align = "inline-start",
  className,
  onClick,
  ...props
}: React.ComponentProps<"div"> & {
  /** Before or after the text, or on a line of its own above or under it. */
  align?: keyof typeof addonPlaces
}) {
  const toControl = ({ target, currentTarget }: React.MouseEvent<HTMLElement>) => {
    const hit = target as Element
    // Clicks in a menu that was opened here arrive as well, although the menu is elsewhere on the page.
    if (!currentTarget.contains(hit) || hit.closest("a, button")) return
    // Found by its class, because UnitInput and TimePicker give the frame a data-slot of their own.
    const control = currentTarget
      .closest(".group\\/input-group")
      ?.querySelector<HTMLInputElement | HTMLTextAreaElement>("[data-slot=input-group-control]")
    // On a page that comes ready from the server, the browser would put the cursor before the text and not behind it.
    if (control?.selectionEnd === 0) control.setSelectionRange(control.value.length, control.value.length)
    control?.focus()
  }
  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      role="group"
      onClick={(event) => {
        onClick?.(event)
        toControl(event)
      }}
      className={cn(
        "hstack icons-16 cursor-text gap-2 py-1.5 text-sm font-medium text-muted-foreground select-none [&>kbd]:rounded-xs",
        addonPlaces[align],
        className
      )}
      {...props}
    />
  )
}

const buttonSizes = {
  xs: "h-6 gap-1 rounded-sm px-1.5 icons-14",
  sm: "h-8",
  "icon-3xs": "hit-area-1 size-4 rounded-2xs p-0 icons-10",
  "icon-2xs": "hit-area-1 size-5 rounded-xs p-0 icons-12",
  "icon-xs": "size-6 rounded-sm p-0 icons-14",
  "icon-sm": "size-8 p-0",
} as const

/** A button inside the border, 4px smaller on every side, and its corners 4px tighter. */
function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<ButtonProps, "size"> & {
  /** 24px, or 32px in a group with lines of its own. `icon-3xs` and `icon-2xs`, 16 and 20px, are for a group in `xs` and `sm`. */
  size?: keyof typeof buttonSizes
}) {
  return (
    <Button
      type={type}
      variant={variant}
      data-size={size}
      className={cn("shadow-none", buttonSizes[size], className)}
      {...props}
    />
  )
}

/** A unit, a prefix or a counter. */
function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="input-group-text" className={cn("hstack icons-16 gap-2", className)} {...props} />
}

/** The group already says that it is switched off. The field in it must not say it again. */
const bare = "flex-1 disabled:bg-transparent disabled:opacity-100"

/** The field itself, without a border of its own. */
function InputGroupInput({ className, ...props }: InputProps) {
  return (
    <Input
      data-slot="input-group-control"
      variant="inline"
      className={cn(bare, "h-full px-2.5 py-1.25", className)}
      {...props}
    />
  )
}

/** Several lines. The group grows with them. */
function InputGroupTextarea({ className, ...props }: TextareaProps) {
  return (
    <Textarea
      data-slot="input-group-control"
      variant="inline"
      resizable={false}
      className={cn(bare, "min-h-(--min-height) px-2.5 py-2", className)}
      {...props}
    />
  )
}

export { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea }
