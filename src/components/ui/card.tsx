"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { cva, type VariantProps } from "class-variance-authority"

import { Icon } from "@/components/ui/icon"
import { focusRing, formInside } from "@/lib/styles"
import { cn } from "@/lib/utils"

type Div = React.ComponentProps<"div">

const card = cva(
  [
    "group/card flex overflow-hidden border text-sm text-card-foreground",
    formInside,
    // A picture at the top and the footer reach to the edge.
    "has-[>[data-slot=card-footer],>form>[data-slot=card-footer]]:pb-0 has-[>img:first-child]:pt-0",
  ],
  {
    variants: {
      variant: {
        default: "ground-card",
        /** A pale ground without a line. For cards that are less important than what is around them. */
        subtle: "border-transparent ground-subtle",
        /** Only the line. */
        outline: "",
        /** A place that can be filled. The line is darker, because half of it is missing. */
        dashed: "border-dashed border-strong-border",
        /** With a shadow. Only for cards that float over a canvas or a picture. */
        floating: "border-popover-border ground-popover shadow-floating",
      },
      /** The inner margin, 10, 12 or 16px, and corners that belong to it. `xs` and `sm` are for boards and lists. */
      size: {
        xs: "rounded-lg [--card-gap:--spacing(2)] [--card-inset:--spacing(2.5)]",
        sm: "rounded-xl [--card-gap:--spacing(3)] [--card-inset:--spacing(3)]",
        md: "rounded-2xl [--card-gap:--spacing(3)] [--card-inset:--spacing(3)]",
        lg: "rounded-3xl [--card-gap:--spacing(4)] [--card-inset:--spacing(4)]",
      },
      orientation: {
        vertical: "flex-col gap-(--card-gap) py-(--card-gap)",
        horizontal: "gap-y-(--card-gap)",
      },
      /** Reacts to the pointer. For cards that are a link or a button as a whole. */
      interactive: {
        true: ["cursor-pointer transition-[background-color,border-color,box-shadow] hover:bg-card-hover", focusRing],
        false: "",
      },
    },
  }
)

type Size = NonNullable<VariantProps<typeof card>["size"]>

/** The size of the card around them. The parts choose their own text and padding by it. */
const SizeContext = React.createContext<Size>("lg")

export interface CardProps extends Div, VariantProps<typeof card> {}

/** Things that belong together, in a box. Set `size` once on the card: margins, gaps and text follow. */
function Card({
  variant = "default",
  size = "lg",
  orientation = "vertical",
  interactive = false,
  className,
  ...props
}: CardProps) {
  return (
    <SizeContext value={size ?? "lg"}>
      <div
        data-slot="card"
        data-variant={variant}
        data-size={size}
        data-orientation={orientation}
        className={cn(card({ variant, size, orientation, interactive }), className)}
        {...props}
      />
    </SizeContext>
  )
}

const headerPadding: Record<Size, string> = { xs: "py-1.5", sm: "", md: "py-2", lg: "" }

/** Title and text on the left, `CardActions` on the right. With the class `border-b` it stands on a line. */
function CardHeader({ className, ...props }: Div) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "@container/card-header grid content-start items-start gap-1 px-(--card-inset) has-[>[data-slot=card-actions]]:grid-cols-[1fr_auto] [&.border-b]:pb-(--card-gap)",
        headerPadding[React.use(SizeContext)],
        className
      )}
      {...props}
    />
  )
}

/** In a list a card is named after a record, with 500. A large card has a title, with 600. */
const titleText: Record<Size, string> = {
  xs: "text-xs leading-snug font-medium",
  sm: "text-sm leading-snug font-medium",
  md: "text-sm leading-snug font-medium",
  lg: "text-base leading-snug font-semibold",
}

/** What the card is about. An icon or a badge can stand in front of it. */
function CardTitle({ className, ...props }: Div) {
  return (
    <div
      data-slot="card-title"
      className={cn("hstack icons-16 take-rest gap-2 text-pretty", titleText[React.use(SizeContext)], className)}
      {...props}
    />
  )
}

/** One muted line next to or under the title. */
function CardTagline({ className, ...props }: Div) {
  return <div data-slot="card-tagline" className={cn("small-print", className)} {...props} />
}

/** One or two sentences under the title. */
function CardDescription({ className, ...props }: Div) {
  return (
    <div
      data-slot="card-description"
      className={cn(
        "text-pretty text-muted-foreground",
        React.use(SizeContext) === "lg" ? "text-sm" : "text-xs",
        className
      )}
      {...props}
    />
  )
}

/** Buttons at the top right of the header, in the middle of the title's first line. They do not make it any taller. */
function CardActions({ className, ...props }: Div) {
  return (
    <div
      data-slot="card-actions"
      className={cn(
        "col-start-2 row-span-2 row-start-1 hstack h-lh gap-1",
        titleText[React.use(SizeContext)],
        className
      )}
      {...props}
    />
  )
}

const tile: Record<Size, string> = { xs: "size-4", sm: "size-5", md: "size-5", lg: "size-5.5" }

/** A small tile for an object's icon. */
function CardIcon({ className, ...props }: Div) {
  return (
    <div
      data-slot="card-icon"
      className={cn(
        "grid icons-12 shrink-0 place-items-center rounded-sm bg-muted text-muted-foreground",
        tile[React.use(SizeContext)],
        className
      )}
      {...props}
    />
  )
}

/** The middle of the card. It has the same margin as the header; a table or a picture can do without it. */
function CardContent({ className, ...props }: Div) {
  return <div data-slot="card-content" className={cn("px-(--card-inset)", className)} {...props} />
}

/** The last line, for buttons or a few words, under a thin line. */
function CardFooter({ className, ...props }: Div) {
  return <div data-slot="card-footer" className={cn("hstack gap-2 border-t p-(--card-inset)", className)} {...props} />
}

/** A titled block inside a card that people can fold. The arrow shows when it is folded, and otherwise on hover. */
function CardSection({
  className,
  title,
  actions,
  arrow = "end",
  children,
  defaultOpen = true,
  ...props
}: Omit<Collapsible.Root.Props, "title" | "className"> & {
  className?: string
  title: React.ReactNode
  actions?: React.ReactNode
  /** `start` puts the arrow before the title, where it stays visible. For sections inside sections. */
  arrow?: "start" | "end"
}) {
  return (
    <Collapsible.Root
      data-slot="card-section"
      defaultOpen={defaultOpen}
      className={cn("vstack gap-3", className)}
      {...props}
    >
      <div data-slot="card-section-header" className="ends h-6 shrink-0 gap-2 px-(--card-inset)">
        <Collapsible.Trigger
          data-slot="card-section-trigger"
          className="group/card-section hit-area-2 hstack max-w-full cursor-pointer gap-0.5 rounded-xs text-xs font-medium focus-glow"
        >
          <span className="truncate">{title}</span>
          <Icon
            icon={ArrowRight01Icon}
            className={cn(
              "size-3.5 transition-[rotate,opacity] duration-quick group-data-panel-open/card-section:rotate-90 motion-reduce:transition-none rtl:rotate-180",
              arrow === "start"
                ? "order-first me-0.5 text-muted-foreground"
                : "group-data-panel-open/card-section:opacity-0 group-data-panel-open/card-section:group-hover/card-section:opacity-100 group-data-panel-open/card-section:group-focus-visible/card-section:opacity-100"
            )}
          />
        </Collapsible.Trigger>
        {actions}
      </div>
      <Collapsible.Panel
        data-slot="card-section-content"
        className="h-(--collapsible-panel-height) overflow-hidden px-(--card-inset) transition-[height] duration-fast ease-smooth-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      >
        {children}
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}

/** A proposed change: what, why, and the buttons to accept or dismiss it. */
function CardSuggestion({
  className,
  icon,
  title,
  tagline,
  description,
  children,
  ...props
}: Omit<CardProps, "title"> & {
  icon?: React.ReactNode
  title: React.ReactNode
  /** A few grey words above the title: where the suggestion comes from. */
  tagline?: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <Card size="md" className={className} {...props}>
      <div data-slot="card-suggestion-header" className="vstack gap-3 px-(--card-inset)">
        <div className="hstack gap-2">
          {icon}
          {tagline && <CardTagline className="min-w-0 truncate">{tagline}</CardTagline>}
        </div>
        <div data-slot="card-suggestion-title-group" className="vstack gap-1">
          <div data-slot="card-suggestion-title" className="text-sm leading-snug font-medium text-pretty">
            {title}
          </div>
          {description && (
            <div data-slot="card-suggestion-description" className="small-print leading-snug">
              {description}
            </div>
          )}
        </div>
      </div>
      {children && <div className="mt-auto hstack gap-2 px-(--card-inset)">{children}</div>}
    </Card>
  )
}

/** The edges of two more cards behind this one: there are others waiting. Put 24px of space above it. */
function CardPeek({ className, children, ...props }: Div) {
  const edge = "pointer-events-none absolute h-8 rounded-t-4xl border-x border-t bg-card"
  return (
    <div data-slot="card-peek" className={cn("relative isolate", className)} {...props}>
      <div aria-hidden className={cn(edge, "inset-x-14 -top-6 -z-20 opacity-60")} />
      <div aria-hidden className={cn(edge, "inset-x-8 -top-3 -z-10")} />
      {children}
    </div>
  )
}

export {
  Card,
  CardActions,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardIcon,
  CardPeek,
  CardSection,
  CardSuggestion,
  CardTagline,
  CardTitle,
}
