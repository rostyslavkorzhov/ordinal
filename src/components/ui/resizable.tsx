import { Group, Panel, Separator, type GroupProps, type PanelProps, type SeparatorProps } from "react-resizable-panels"

import { Grip } from "@/components/ui/grip"
import { cn } from "@/lib/utils"

/** Panels next to each other, or with `orientation="vertical"` one above the other, that share the room. */
function ResizablePanelGroup({ className, ...props }: GroupProps) {
  return <Group data-slot="resizable-panel-group" className={cn("size-full", className)} {...props} />
}

function ResizablePanel(props: PanelProps) {
  return <Panel data-slot="resizable-panel" {...props} />
}

/** The line between two panels. It is 1px wide, the pointer catches it within 4px. The arrow keys move it too. */
function ResizableHandle({
  grip = false,
  className,
  ...props
}: SeparatorProps & {
  /** Draws the grip. */
  grip?: boolean
}) {
  return (
    <Separator
      data-slot="resizable-handle"
      className={cn(
        "group/handle relative centered bg-border outline-none after:absolute focus-visible:ring-1 focus-visible:ring-ring",
        "aria-[orientation=vertical]:w-px aria-[orientation=vertical]:after:-inset-x-[1.5px] aria-[orientation=vertical]:after:inset-y-0",
        "aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:after:inset-x-0 aria-[orientation=horizontal]:after:-inset-y-[1.5px]",
        className
      )}
      {...props}
    >
      {grip && <Grip size="sm" className="z-10 group-aria-[orientation=horizontal]/handle:rotate-90" />}
    </Separator>
  )
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup }
