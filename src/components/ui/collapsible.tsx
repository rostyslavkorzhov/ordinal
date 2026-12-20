"use client"

import { Collapsible as Base } from "@base-ui/react/collapsible"

import { cn } from "@/lib/utils"

/** A grid row that grows from 0fr to 1fr: the height of the content never has to be measured. */
const row = [
  "group/collapsible-panel grid grid-cols-1 transition-[grid-template-rows] motion-reduce:transition-none",
  "grid-rows-[0fr] data-open:grid-rows-[1fr] data-starting-style:grid-rows-[0fr] data-ending-style:grid-rows-[0fr]",
  "data-open:duration-fast data-open:ease-smooth-out data-closed:duration-quick data-closed:ease-in",
]

/** The content itself comes out of a 2px blur, and goes back into it a little faster than the row closes. */
const haze = [
  "overflow-hidden transition-[opacity,filter] duration-micro ease-smooth-out group-data-open/collapsible-panel:duration-fast",
  "opacity-0 group-data-open/collapsible-panel:opacity-100 group-data-starting-style/collapsible-panel:opacity-0 group-data-ending-style/collapsible-panel:opacity-0",
  "blur-[2px] group-data-open/collapsible-panel:blur-none group-data-starting-style/collapsible-panel:blur-[2px] group-data-ending-style/collapsible-panel:blur-[2px]",
]

function Collapsible({ className, ...props }: Base.Root.Props) {
  return <Base.Root className={cn("group/collapsible", className)} data-slot="collapsible" {...props} />
}

function CollapsibleTrigger(props: Base.Trigger.Props) {
  return <Base.Trigger data-slot="collapsible-trigger" {...props} />
}

/** Opens over 250ms and closes over 150ms, while the content fades in from a 2px blur. */
function CollapsibleContent({ className, children, ...panel }: Base.Panel.Props) {
  return (
    <Base.Panel className={cn(row)} data-slot="collapsible-content" {...panel}>
      <div className={cn(haze, className)} data-slot="collapsible-content-inner">
        {children}
      </div>
    </Base.Panel>
  )
}

export { Collapsible, CollapsibleContent, CollapsibleTrigger }
