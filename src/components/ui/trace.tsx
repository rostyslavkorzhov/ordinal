import * as React from "react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Icon } from "@/components/ui/icon"
import { usePart, type PartProps } from "@/hooks/use-part"
import { cn } from "@/lib/utils"

type Span = React.ComponentProps<"span">

/** What an assistant or a job has done, one quiet line per step. */
function Trace({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="trace"
      className={cn("grid w-full grid-cols-[minmax(0,1fr)] justify-items-start gap-2", className)}
      {...props}
    />
  )
}

const tones = {
  /** A light passes over the title. */
  running: "*:data-[slot=trace-title]:shimmer",
  error: "text-destructive",
  /** Not begun yet. */
  pending: "opacity-60",
}

/** One step. With `render` it is a link or a button. */
function TraceLine({ status, ...props }: PartProps<"span"> & { status?: keyof typeof tones }) {
  return usePart(
    "span",
    {
      slot: "trace-line",
      "data-status": status,
      className: cn(
        "hstack w-fit max-w-full min-w-0 gap-2 rounded-md text-sm text-muted-foreground transition-colors",
        "[a,button]:cursor-pointer [a,button]:text-start [a,button]:focus-glow",
        // Alone or as part of a larger button, it gets darker under the pointer. What went wrong stays red.
        status !== "error" && "in-[a:hover,button:hover]:text-foreground [a,button]:hover:text-foreground",
        status && tones[status]
      ),
    },
    props
  )
}

/** In front of the title, or behind it and a little closer. */
function TraceIcon({ className, ...props }: Span) {
  return (
    <span
      aria-hidden
      data-slot="trace-icon"
      className={cn("grid icons-16 size-4 shrink-0 place-items-center [[data-slot=trace-title]~&]:-ms-1", className)}
      {...props}
    />
  )
}

function TraceTitle({ className, ...props }: Span) {
  return <span data-slot="trace-title" className={cn("truncate", className)} {...props} />
}

/** A number or a time behind the title. */
function TraceDescription({ className, ...props }: Span) {
  return (
    <span
      data-slot="trace-description"
      className={cn("shrink-0 text-muted-foreground tabular-nums", className)}
      {...props}
    />
  )
}

/** A step with more to read. Who passes `open` also has to pass `onOpenChange`. */
function TraceCollapsible({
  className,
  ...props
}: Omit<React.ComponentProps<typeof Collapsible>, "open" | "onOpenChange"> &
  (
    | { open?: undefined; onOpenChange?: React.ComponentProps<typeof Collapsible>["onOpenChange"] }
    | Required<Pick<React.ComponentProps<typeof Collapsible>, "open" | "onOpenChange">>
  )) {
  return <Collapsible data-slot="trace-collapsible" className={cn("w-full min-w-0", className)} {...props} />
}

function TraceCollapsibleTrigger({ className, children, ...props }: React.ComponentProps<typeof CollapsibleTrigger>) {
  return (
    <CollapsibleTrigger
      data-slot="trace-collapsible-trigger"
      className={cn(
        "group/more hstack w-fit max-w-full cursor-pointer gap-1 rounded-md text-start focus-glow transition-colors",
        "text-muted-foreground hover:text-foreground has-[[data-status=error]]:text-destructive",
        className
      )}
      {...props}
    >
      {children}
      <TraceIcon className="transition-transform duration-fast ease-smooth-out group-aria-expanded/more:rotate-90 rtl:rotate-180">
        <Icon icon={ArrowRight01Icon} />
      </TraceIcon>
    </CollapsibleTrigger>
  )
}

/** The line at its side starts under the middle of the icon. */
function TraceCollapsibleContent({ className, children, ...props }: React.ComponentProps<typeof CollapsibleContent>) {
  return (
    <CollapsibleContent data-slot="trace-collapsible-content" {...props}>
      <div
        className={cn(
          "ms-[7px] mt-2 mb-1 border-s ps-4 pe-1 leading-relaxed wrap-break-word text-muted-foreground",
          className
        )}
      >
        {children}
      </div>
    </CollapsibleContent>
  )
}

export {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
}
