"use client"

import { AiMagicIcon, Cancel01Icon, CalendarAdd01Icon, Mail01Icon } from "@hugeicons/core-free-icons"

import { Activity, ActivityActor, ActivityItem } from "@/components/ui/activity"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Chip, ChipLabel } from "@/components/ui/chip"
import { CommentComposer } from "@/components/ui/comment"
import { Icon } from "@/components/ui/icon"
import { Inspector, InspectorReadOnly, InspectorRow, InspectorSection } from "@/components/ui/inspector"
import { PageTitle } from "@/components/ui/page"
import { money, type Order } from "@/components/samples/data"
import { CustomerPill, DuePill, Face, PersonPill, StagePill } from "@/components/samples/order-pills"

import { first, isOpen, until, type Job } from "./data"
import { useShop } from "./shop"

/** One order beside a page: its facts, how far the work is, and what happened to it. All pages share it. */
export function Record({ job }: { job: Job }) {
  const { change, comment, plan, go, ask, write, setOpen } = useShop()
  const pill = { order: job, onChange: (patch: Partial<Order>) => change([job.id], patch) }
  const done = job.work.filter((step) => step.done).length
  return (
    <div className="vstack min-h-0 flex-1 [--inspector-inset:--spacing(5)]">
      <div className="ends min-h-header-row shrink-0 ps-5 pe-2.5">
        <span className="small-print">{job.id}</span>
        <div className="hstack gap-1">
          <Button variant="muted" size="sm" onClick={() => ask(`How far is ${job.id}?`, [job.id])}>
            <Icon data-icon="inline-start" icon={AiMagicIcon} /> Ask
          </Button>
          <Button variant="muted" size="icon-sm" aria-label="Close the order" onClick={() => setOpen()}>
            <Icon icon={Cancel01Icon} />
          </Button>
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto pb-4">
        <PageTitle level={2} size="small" className="px-5 pb-1.5">
          {job.title}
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
            <InspectorRow label="Planned">
              {job.planned ? (
                <Chip render={<button type="button" onClick={() => go("calendar", { order: job.id })} />}>
                  <ChipLabel>{until(job.planned)}</ChipLabel>
                </Chip>
              ) : (
                <Chip variant="outline" render={<button type="button" onClick={() => plan(job)} />}>
                  <Icon data-icon="inline-start" icon={CalendarAdd01Icon} />
                  <ChipLabel>Find a time</ChipLabel>
                </Chip>
              )}
            </InspectorRow>
            <InspectorRow label="Total">
              <InspectorReadOnly>{money(job.total)}</InspectorReadOnly>
            </InspectorRow>
          </InspectorSection>
          <InspectorSection
            title="Work"
            actions={
              <span className="text-muted-foreground">
                {done} of {job.work.length}
              </span>
            }
          >
            <div className="grid gap-2.25 px-5">
              {job.work.map(({ name, done }, at) => (
                <label key={name} className="hstack gap-2.25 has-data-checked:text-muted-foreground">
                  <Checkbox
                    size="sm"
                    checked={done}
                    onCheckedChange={(done) => change([job.id], { work: job.work.with(at, { name, done }) })}
                  />
                  {name}
                </label>
              ))}
            </div>
          </InspectorSection>
          <InspectorSection title="History">
            <div className="px-5">
              <Activity>
                {job.notes.map(({ person, time, did, value, wrote }, at) => (
                  <ActivityItem
                    key={at}
                    glyph={<Face person={person} />}
                    time={time}
                    sentence={
                      <>
                        <ActivityActor>{first(person.name)}</ActivityActor> {did ?? "wrote"}{" "}
                        {value && <ActivityActor>{value}</ActivityActor>}
                      </>
                    }
                  >
                    {wrote}
                  </ActivityItem>
                ))}
              </Activity>
              <CommentComposer className="mt-3" placeholder="Write a comment…" onSend={(text) => comment(job, text)} />
            </div>
          </InspectorSection>
        </Inspector>
      </div>
      <div className="flex shrink-0 gap-2 border-t px-5 py-3 *:flex-1">
        <Button variant="outline" onClick={() => write(job.customer)}>
          <Icon data-icon="inline-start" icon={Mail01Icon} /> Message
        </Button>
        {isOpen(job) ? (
          <Button
            variant={done === job.work.length ? "default" : "outline"}
            onClick={() => change([job.id], { stage: "done" })}
          >
            Mark as ready
          </Button>
        ) : (
          <Button variant="outline" onClick={() => change([job.id], { stage: "progress" })}>
            Open again
          </Button>
        )}
      </div>
    </div>
  )
}
