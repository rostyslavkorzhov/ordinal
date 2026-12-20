"use client"

import { Add01Icon, CheckmarkCircle02Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import {
  Board,
  KanbanCard,
  KanbanCardFields,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardTitle,
  KanbanColumn,
  KanbanColumnContent,
  KanbanColumnEmpty,
  KanbanColumnHeader,
} from "@/components/ui/kanban"
import { Page } from "@/components/ui/page"
import { money, stages, steps, type Order, type Stage } from "@/components/samples/data"
import { CustomerPill, DuePill, PersonPill, StageMark } from "@/components/samples/order-pills"

import { inView } from "./data"
import { OrdersHeader } from "./orders-header"
import { useShop } from "./shop"

/** The same orders as cards. Drag one, or lift it with the space bar and the arrow keys. */
export default function OrdersBoard() {
  const { jobs, view, move, change, setOpen, setDraft } = useShop()
  const shown = jobs.filter(inView(view))
  return (
    <Page>
      <OrdersHeader />
      <Board
        className="min-h-0 flex-1 pb-4 *:data-[slot=board-lanes]:min-w-full"
        onMove={(id, { column, before }) => move(id, column as Stage, before)}
      >
        {steps.map((stage) => {
          const own = shown.filter((job) => job.stage === stage)
          return (
            <KanbanColumn key={stage} value={stage} aria-label={stages[stage].label} className="w-64 grow">
              <KanbanColumnHeader
                icon={<StageMark stage={stage} />}
                name={stages[stage].label}
                count={own.length}
                actions={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`New in ${stages[stage].label}`}
                    onClick={() => setDraft({ stage })}
                  >
                    <Icon icon={Add01Icon} />
                  </Button>
                }
              />
              <KanbanColumnContent>
                {own.length === 0 && <KanbanColumnEmpty>No orders</KanbanColumnEmpty>}
                {own.map((job) => {
                  const pill = { order: job, onChange: (patch: Partial<Order>) => change([job.id], patch) }
                  const done = job.work.filter((step) => step.done).length
                  return (
                    <KanbanCard key={job.id} value={job.id} aria-label={job.title} onOpen={() => setOpen(job.id)}>
                      <KanbanCardHeader reference={job.id}>
                        <PersonPill compact {...pill} />
                      </KanbanCardHeader>
                      <KanbanCardTitle>{job.title}</KanbanCardTitle>
                      <KanbanCardFields>
                        <CustomerPill {...pill} />
                        <DuePill {...pill} />
                      </KanbanCardFields>
                      <KanbanCardFooter className="ends tabular-nums">
                        {money(job.total)}
                        <span className="hstack icons-14 gap-1">
                          <Icon icon={CheckmarkCircle02Icon} /> {done} of {job.work.length}
                        </span>
                      </KanbanCardFooter>
                    </KanbanCard>
                  )
                })}
              </KanbanColumnContent>
            </KanbanColumn>
          )
        })}
      </Board>
    </Page>
  )
}
