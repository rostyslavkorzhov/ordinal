"use client"

import * as React from "react"
import { Add01Icon, ArrowRight02Icon, Delete02Icon, UserIcon } from "@hugeicons/core-free-icons"

import {
  ActionBar,
  ActionBarButton,
  ActionBarGroup,
  ActionBarLayer,
  ActionBarSelection,
  ActionBarSeparator,
} from "@/components/ui/action-bar"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { DataList, DataListRow, type DataListGroup } from "@/components/ui/data-list"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Icon } from "@/components/ui/icon"
import { Page, PageBody } from "@/components/ui/page"
import { money, people, stages, steps, type Order } from "@/components/samples/data"
import { CustomerPill, DuePill, Face, PersonPill, StageMark, StagePill } from "@/components/samples/order-pills"

import { few, first, inView, isOpen, type Job } from "./data"
import { OrdersHeader } from "./orders-header"
import { useShop, type Draft } from "./shop"

/** The list of all orders. Ticked rows bring up a bar that changes them together, and everything can be undone. */
export default function Orders() {
  const { jobs, view, display, open, setOpen, change, remove, setDraft } = useShop()
  const [ticked, setTicked] = React.useState<Set<string>>(new Set())
  const [folded, setFolded] = React.useState<Set<string>>(new Set())
  const shown = jobs.filter(inView(view)).filter((job) => display.ready || isOpen(job))
  // What is out of sight cannot be changed by mistake.
  const chosen = shown.filter(({ id }) => ticked.has(id)).map(({ id }) => id)
  const clear = () => setTicked(new Set())
  const together = (patch: Partial<Order>, message: string) => {
    change(chosen, patch, message)
    clear()
  }

  const group = (id: string, label: string, icon: React.ReactNode, start: Draft, rows: Job[]): DataListGroup<Job> => ({
    id,
    label,
    icon,
    rows,
    actions: (
      <Button variant="muted" size="icon-xs" aria-label={`New order, ${label}`} onClick={() => setDraft(start)}>
        <Icon icon={Add01Icon} />
      </Button>
    ),
  })
  const groups = {
    stage: () =>
      (["progress", "review", "waiting", "done"] as const).map((stage) =>
        group(
          stage,
          stages[stage].label,
          <StageMark stage={stage} />,
          { stage },
          shown.filter((job) => job.stage === stage)
        )
      ),
    person: () =>
      people.map((person) =>
        group(
          person.id,
          person.name,
          <Face aria-hidden data-icon={undefined} person={person} />,
          { person },
          shown.filter((job) => job.person.id === person.id)
        )
      ),
    customer: () =>
      [...new Set(shown.map(({ customer }) => customer))].sort().map((customer) =>
        group(
          customer,
          customer,
          undefined,
          { customer },
          shown.filter((job) => job.customer === customer)
        )
      ),
  }[display.by]()

  return (
    <Page>
      <OrdersHeader />
      <PageBody layout="list" className="@container">
        <DataList
          label="Orders"
          level={2}
          rowHeight={36}
          rowId={({ id }) => id}
          collapsed={folded}
          onCollapsedChange={setFolded}
          groups={groups.filter(({ rows }) => rows.length > 0)}
          empty={view === "late" ? "Nothing is late" : "No orders here"}
          renderRow={(job) => {
            const pill = { order: job, onChange: (patch: Partial<Order>) => change([job.id], patch) }
            return (
              <DataListRow
                density="compact"
                current={job.id === open}
                selected={ticked.has(job.id)}
                onOpen={() => setOpen(job.id)}
                media={
                  <>
                    <Checkbox
                      size="sm"
                      aria-label={`Select ${job.title}`}
                      checked={ticked.has(job.id)}
                      onCheckedChange={(on) =>
                        setTicked((all) => new Set(on ? [...all, job.id] : [...all].filter((id) => id !== job.id)))
                      }
                    />
                    <span className="w-15.5 shrink-0 small-print whitespace-nowrap @max-lg:hidden">{job.id}</span>
                    <StagePill {...pill} compact />
                  </>
                }
                title={job.title}
              >
                <span className="w-32 @max-2xl:hidden">
                  <CustomerPill {...pill} />
                </span>
                <span className="w-26">
                  <DuePill {...pill} />
                </span>
                <span className="w-8.5 text-end text-xs text-strong-foreground @max-lg:hidden">{money(job.total)}</span>
                <PersonPill {...pill} compact />
              </DataListRow>
            )
          }}
        />
      </PageBody>
      <ActionBarLayer>
        <ActionBar open={chosen.length > 0} label="Selected orders" onEscape={clear}>
          <ActionBarSelection count={chosen.length} onClear={clear} />
          <ActionBarSeparator />
          <ActionBarGroup>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<ActionBarButton icon={<Icon icon={UserIcon} />}>Hand over</ActionBarButton>}
              />
              <DropdownMenuContent side="top">
                {people.map((person) => (
                  <DropdownMenuItem
                    key={person.id}
                    onClick={() => together({ person }, `${few(chosen.length)} handed to ${first(person.name)}`)}
                  >
                    <Face aria-hidden person={person} /> {person.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<ActionBarButton icon={<Icon flip icon={ArrowRight02Icon} />}>Move</ActionBarButton>}
              />
              <DropdownMenuContent side="top">
                {steps.map((stage) => (
                  <DropdownMenuItem
                    key={stage}
                    onClick={() => together({ stage }, `${few(chosen.length)} moved to ${stages[stage].label}`)}
                  >
                    <StageMark stage={stage} /> {stages[stage].label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <ActionBarButton
              icon={<Icon icon={Delete02Icon} />}
              onClick={() => {
                remove(chosen)
                clear()
              }}
            >
              Delete
            </ActionBarButton>
          </ActionBarGroup>
        </ActionBar>
      </ActionBarLayer>
    </Page>
  )
}
