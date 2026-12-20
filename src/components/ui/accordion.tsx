"use client"

import { Accordion as Base } from "@base-ui/react/accordion"
import { ArrowDown01Icon, MinusSignIcon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { linksInside } from "@/lib/styles"
import { cn } from "@/lib/utils"

/** Questions below each other. Each is a row with a ground of its own, and its answer opens inside it. */
function Accordion({
  variant = "default",
  className,
  ...props
}: Base.Root.Props & {
  /** `ghost` has no ground until the pointer is on a question, for a card or a panel that has edges of its own. */
  variant?: "default" | "ghost"
}) {
  return (
    <Base.Root
      data-slot="accordion"
      data-variant={variant}
      className={cn("rows w-full", variant === "ghost" && "[--row:transparent]", className)}
      {...props}
    />
  )
}

/** The ground answers to the pointer on the question, not on the answer: only the question can be clicked. */
function AccordionItem({ className, ...props }: Base.Item.Props) {
  return (
    <Base.Item
      data-slot="accordion-item"
      className={cn(
        "row-ground transition-colors duration-quick data-disabled:cursor-not-allowed",
        "not-has-[[data-slot=accordion-trigger]:not([aria-disabled=true]):hover]:[--on:var(--row)]",
        className
      )}
      {...props}
    />
  )
}

/** `marker="plus"` is the website's version: a 20px plus whose upright turns until it is a minus. */
function AccordionTrigger({
  marker = "chevron",
  className,
  children,
  ...props
}: Base.Trigger.Props & { marker?: "chevron" | "plus" }) {
  return (
    <Base.Header>
      <Base.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/question relative flex w-full cursor-pointer justify-between rounded-lg px-3 py-2.5 text-start text-sm font-medium focus-glow focus-visible:z-10 aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
          marker === "plus" ? "items-center gap-6" : "items-start gap-4",
          className
        )}
        {...props}
      >
        {children}
        {marker === "plus" ? <Plus /> : <Chevron />}
      </Base.Trigger>
    </Base.Header>
  )
}

function Chevron() {
  return (
    <Icon
      icon={ArrowDown01Icon}
      className="mt-0.5 size-4 text-muted-foreground transition-transform duration-fast ease-smooth-out group-data-panel-open/question:rotate-180"
    />
  )
}

function Plus() {
  return (
    <span className="grid size-5 shrink-0 text-muted-foreground *:[grid-area:1/1]">
      <Icon icon={MinusSignIcon} className="size-5" />
      <Icon
        icon={MinusSignIcon}
        className="size-5 rotate-90 transition-transform duration-fast ease-in-out group-data-panel-open/question:rotate-0 motion-reduce:transition-none"
      />
    </span>
  )
}

/** The answer. The panel opens to its height, the padding is inside, so nothing jumps at the end. */
function AccordionContent({ className, children, ...props }: Base.Panel.Props) {
  return (
    <Base.Panel
      data-slot="accordion-content"
      className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-fast ease-smooth-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <div
        className={cn("px-3 pb-3 text-sm text-strong-foreground [&_p:not(:last-child)]:mb-4", linksInside, className)}
      >
        {children}
      </div>
    </Base.Panel>
  )
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger }
