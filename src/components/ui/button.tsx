import * as React from "react"
import { Button as Base } from "@base-ui/react/button"
import { mergeProps } from "@base-ui/react/merge-props"
import { cva, type VariantProps } from "class-variance-authority"

import { Spinner } from "@/components/ui/spinner"
import { actionSurface, controlSize, focusRing, invalidRing, pressable } from "@/lib/styles"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  [
    pressable,
    "group/button relative shrink-0 border border-transparent",
    // What the sizes may change.
    "rounded-lg text-sm",
    focusRing,
    invalidRing,
    // Not `translate`: that is what people place a button with, and a press would throw it out of position.
    "data-press:active:transform-[translateY(1px)]",
    "aria-disabled:not-data-loading:cursor-not-allowed aria-disabled:not-data-loading:opacity-(--pale,50%) data-loading:cursor-progress",
  ],
  {
    variants: {
      variant: {
        /** The main action. One per view. */
        default: "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active",
        /** The other actions next to it. */
        outline: actionSurface.outline,
        /** A quiet filled button, for toolbars on a white page. */
        subtle: ["bg-field", actionSurface.ghost],
        /** Filled in grey. For an action that stands alone but is not the main one. */
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 aria-expanded:bg-secondary",
        /** See-through with a blur, for pictures and maps. */
        glass: "surface-media",
        /** Deletes or ends something. */
        destructive: [
          "bg-destructive-soft hover:bg-destructive-soft-hover",
          "text-destructive-soft-foreground hover:text-destructive-strong-foreground focus-visible:border-destructive focus-visible:ring-(--wrong-glow)",
        ],
        /** Only a background on hover. For icon buttons and rows of tools. */
        ghost: actionSurface.ghost,
        /** Like `ghost`, in grey until the pointer is on it. */
        muted: ["text-muted-foreground", actionSurface.ghost],
        /** Looks like a link, acts like a button. */
        link: "text-interactive-foreground underline-offset-4 hover:underline forced-colors:border-[Canvas]",
      },
      /** 16, 20, 24, 28, 32, 36 and 44px high. The `icon` sizes are squares of the same height. */
      size: {
        "3xs":
          "icons-10 h-4 gap-0.5 rounded-2xs px-1.5 text-3xs has-[>[data-icon=inline-end]]:pe-1 has-[>[data-icon=inline-start]]:ps-1",
        "2xs":
          "icons-12 h-5 gap-0.5 rounded-xs px-2 text-2xs has-[>[data-icon=inline-end]]:pe-1 has-[>[data-icon=inline-start]]:ps-1",
        xs: [
          controlSize.xs,
          "gap-1 px-2 has-[>[data-icon=inline-end]]:pe-1.5 has-[>[data-icon=inline-start]]:ps-1.5 has-[>[data-slot=chip]:last-child]:pe-px",
        ],
        sm: [
          controlSize.sm,
          "gap-1 px-2.5 has-[>[data-icon=inline-end]]:pe-1.5 has-[>[data-icon=inline-start]]:ps-1.5 has-[>[data-slot=chip]:last-child]:pe-0.75",
        ],
        default: [
          controlSize.default,
          "gap-1.5 px-2.5 has-[>[data-icon=inline-end]]:pe-2 has-[>[data-icon=inline-start]]:ps-2 has-[>[data-slot=chip]:last-child]:pe-1.25",
        ],
        lg: [
          controlSize.lg,
          "gap-1.5 px-2.5 has-[>[data-icon=inline-end]]:pe-3 has-[>[data-icon=inline-start]]:ps-3 has-[>[data-slot=chip]:last-child]:pe-1.25",
        ],
        xl: "icons-20 h-11 gap-2 rounded-xl px-3.5 text-base has-[>[data-icon=inline-end]]:pe-3 has-[>[data-icon=inline-start]]:ps-3 has-[>[data-slot=chip]:last-child]:pe-2.25",
        "icon-3xs": "icons-10 size-4 rounded-2xs",
        "icon-2xs": "icons-12 size-5 rounded-xs",
        "icon-xs": "icons-14 size-6 rounded-sm",
        "icon-sm": "icons-16 size-7 rounded-md",
        icon: "icons-16 size-8",
        "icon-lg": "icons-16 size-9",
        "icon-xl": "icons-20 size-11 rounded-xl",
      },
      /** Any of the 18 hues. It recolours default, secondary, outline, ghost and link. */
      colored: { true: "", false: "" },
    },
    compoundVariants: [
      {
        colored: true,
        variant: "default",
        class: "bg-hue-fill text-white hover:bg-hue-solid-strong active:bg-hue-solid-strong-hover",
      },
      {
        colored: true,
        variant: "secondary",
        class: "bg-hue-soft text-hue-soft-foreground hover:bg-hue-soft-hover",
      },
      {
        colored: true,
        variant: "outline",
        class:
          "border-hue-soft bg-transparent text-hue-soft-foreground hover:bg-hue-soft-hover hover:text-hue-soft-foreground",
      },
      {
        colored: true,
        variant: "ghost",
        class: "text-hue-soft-foreground hover:bg-hue-soft-hover hover:text-hue-soft-foreground",
      },
      { colored: true, variant: "link", class: "text-hue-soft-foreground" },
    ],
    defaultVariants: { variant: "default", size: "default", colored: false },
  }
)

export interface ButtonProps extends Omit<Base.Props, "color">, Omit<VariantProps<typeof buttonVariants>, "colored"> {
  color?: Hue
  /** Cross-fades the leading icon into a spinner. The label stays, so people still know what they pressed. */
  loading?: boolean
  /** The 1px nudge on press. Turn it off for buttons that act as large cards or rows. */
  press?: boolean
}

const swap =
  "col-start-1 row-start-1 transition-[opacity,filter,scale] duration-fast ease-in-out motion-reduce:transition-none"

/** The icon and the spinner share one cell, so the label next to them never moves. */
function IconSwap({ children }: { children: React.ReactNode }) {
  return (
    <span data-slot="button-swap" data-icon="inline-start" className="grid shrink-0 place-items-center">
      <span
        className={cn(
          swap,
          "flex scale-100 opacity-100 group-data-loading/button:scale-96 group-data-loading/button:opacity-0 group-data-loading/button:blur-[2px]"
        )}
      >
        {children}
      </span>
      <Spinner
        aria-hidden
        size={null}
        className={cn(
          swap,
          "scale-96 opacity-0 blur-[2px] [animation-play-state:paused] group-data-loading/button:scale-100 group-data-loading/button:opacity-100 group-data-loading/button:blur-none group-data-loading/button:[animation-play-state:running]"
        )}
      />
    </span>
  )
}

/** Finds the leading icon: the one marked `data-icon="inline-start"`, or a first child that is an element. */
function withSpinner(children: React.ReactNode, loading: boolean) {
  const items = React.Children.toArray(children)
  const place = (item: React.ReactNode) =>
    React.isValidElement<{ "data-icon"?: string }>(item) ? item.props["data-icon"] : undefined
  let icon = items.findIndex((item) => place(item) === "inline-start")
  const first = items[0]
  if (icon < 0 && React.isValidElement(first) && first.type !== React.Fragment && place(first) !== "inline-end")
    icon = 0
  if (icon >= 0)
    return items.map((item, index) => (index === icon ? <IconSwap key="button-swap">{item}</IconSwap> : item))
  if (!loading) return children
  return [
    <Spinner
      key="button-spinner"
      aria-hidden
      data-icon="inline-start"
      size={null}
      className="transition-[opacity,filter,scale] duration-fast ease-in-out motion-reduce:transition-none starting:scale-96 starting:opacity-0 starting:blur-[2px]"
    />,
    ...items,
  ]
}

/** Whether it goes somewhere: `<a href="…" />`, or the link of a router, which can also call that `to`. */
const leads = (render: ButtonProps["render"]) =>
  React.isValidElement<{ href?: unknown; to?: unknown }>(render) && Boolean(render.props.href ?? render.props.to)

const keepSpace: ButtonProps["onKeyDown"] = (event) => {
  if (event.key === " ") event.preventBaseUIHandler()
}
/** A link stays one, whatever it looks like: screen readers say so, and Space scrolls the page. */
const linkProps = (disabled = false) => ({
  nativeButton: false,
  role: disabled ? "link" : undefined,
  onKeyDown: keepSpace,
  onKeyUp: keepSpace,
})

/** Does something. For a link that looks like one, pass `render={<a href="…" />}`. */
function Button({
  className,
  variant = "default",
  size = "default",
  color,
  loading,
  press = true,
  disabled,
  focusableWhenDisabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <Base
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-loading={loading || undefined}
      data-press={press || undefined}
      aria-busy={loading || undefined}
      disabled={loading || disabled}
      focusableWhenDisabled={(loading && !disabled) || focusableWhenDisabled}
      className={cn(
        buttonVariants({ variant, size, colored: color !== undefined }),
        color && `hue-${color}`,
        className
      )}
      {...(leads(props.render) ? mergeProps<typeof Base>(linkProps(loading || disabled), props) : props)}
    >
      {loading === undefined ? children : withSpinner(children, loading)}
    </Base>
  )
}

export { Button, buttonVariants }
