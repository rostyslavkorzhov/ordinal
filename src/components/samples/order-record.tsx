import * as React from "react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Icon } from "@/components/ui/icon"
import { Inspector, InspectorReadOnly, InspectorRow, InspectorSection } from "@/components/ui/inspector"
import { PageTitle } from "@/components/ui/page"
import { money, type Order } from "@/components/samples/data"
import { CustomerPill, DuePill, PersonPill, StagePill } from "@/components/samples/order-pills"

const work = ["Clean and measure the chain", "Set the gears", "Change the brake pads", "Test ride"]

/** One order beside the list: its name, its facts, and how far the work is. Give it a `key`, so that each order starts anew. */
export function OrderRecord({
  order,
  onChange,
  onClose,
}: {
  order: Order
  onChange: (patch: Partial<Order>) => void
  onClose: () => void
}) {
  const [done, setDone] = React.useState([true, true, false, false])
  const pill = { order, onChange }
  return (
    <div className="vstack min-h-0 flex-1 [--inspector-inset:--spacing(5)]">
      <div className="ends shrink-0 ps-5 pe-3 pt-2 pb-1 small-print">
        {order.id}
        <Button variant="muted" size="icon-sm" aria-label="Close the order" onClick={onClose}>
          <Icon icon={Cancel01Icon} />
        </Button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <PageTitle level={2} size="small" className="px-5 pb-1.5">
          {order.title}
        </PageTitle>
        <Inspector density="record">
          <InspectorSection>
            <InspectorRow label="Stage">
              <StagePill {...pill} />
            </InspectorRow>
            <InspectorRow label="Customer">
              <CustomerPill {...pill} />
            </InspectorRow>
            <InspectorRow label="Mechanic">
              <PersonPill {...pill} />
            </InspectorRow>
            <InspectorRow label="Due">
              <DuePill {...pill} />
            </InspectorRow>
            <InspectorRow label="Total">
              <InspectorReadOnly>{money(order.total)}</InspectorReadOnly>
            </InspectorRow>
          </InspectorSection>
          <InspectorSection
            title="Work"
            actions={
              <span className="text-muted-foreground">
                {done.filter(Boolean).length} of {work.length}
              </span>
            }
          >
            <div className="grid gap-2.25 px-5">
              {work.map((name, i) => (
                <label key={name} className="hstack gap-2.25 has-data-checked:text-muted-foreground">
                  <Checkbox size="sm" checked={done[i]} onCheckedChange={(now) => setDone((all) => all.with(i, now))} />
                  {name}
                </label>
              ))}
            </div>
          </InspectorSection>
        </Inspector>
      </div>
      <div className="flex shrink-0 gap-2 ps-5 pe-3 pt-2 pb-4 *:flex-1">
        <Button variant="outline">Message</Button>
        <Button variant="outline" disabled={order.stage === "done"} onClick={() => onChange({ stage: "done" })}>
          Mark as ready
        </Button>
      </div>
    </div>
  )
}
