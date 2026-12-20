"use client"

import * as React from "react"
import { Add01Icon } from "@hugeicons/core-free-icons"

import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { EventCalendar, type CalendarEvent } from "@/components/ui/event-calendar"
import { HoverCardSeparator } from "@/components/ui/hover-card"
import { Icon } from "@/components/ui/icon"
import { Page, PageHeader, PageHeaderTitle } from "@/components/ui/page"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { people, stages } from "@/components/samples/data"
import { StageMark } from "@/components/samples/order-pills"
import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"

import { at, iso, now, until, type Job } from "./data"
import { useShop } from "./shop"

const eventOf = ({ id, title, customer, person, planned }: Job): CalendarEvent => ({
  id,
  title,
  start: planned!.start,
  end: planned!.end,
  detail: customer,
  color: person.color,
  person,
})

/** When each order is worked on. Moving an entry plans the order anew, and drawing one starts a new order. */
export default function Calendar() {
  const isMobile = useIsMobile()
  const { jobs, job, dates, open, setOpen, change, draft, setDraft } = useShop()
  /** One of the people, or everybody. */
  const [only, setOnly] = React.useState<string>()
  const planned = jobs.filter((job) => job.planned && (!only || job.person.id === only))

  return (
    <Page>
      <PageHeader className="md:hidden">
        <SidebarTrigger />
        <PageHeaderTitle>Calendar</PageHeaderTitle>
      </PageHeader>
      <EventCalendar
        frame={false}
        locale="en-GB"
        className="min-h-0 flex-1"
        now={now}
        defaultDate={now}
        defaultView={isMobile ? "agenda" : "week"}
        views={["month", "week", "day", "agenda"]}
        hours={[8, 19]}
        events={[...dates, ...planned.map(eventOf)]}
        selectedId={open}
        onSelect={({ id }) => setOpen(id)}
        onEventChange={({ id }, span) => change([id], { planned: span }, `${id} planned for ${at(span)}`)}
        onCreate={({ start, end, allDay }) =>
          setDraft({
            due: iso(start),
            ...(!allDay && { planned: { start, end } }),
          })
        }
        slot={draft?.planned ? { ...draft.planned, allDay: false } : null}
        details={(event) => {
          const order = job(event.id)
          const done = order?.work.filter((step) => step.done).length
          return (
            <>
              <h3 className="font-medium">{event.title}</h3>
              <p className="mt-0.5 text-muted-foreground">
                {event.allDay ? (event.locked as string) : until(event)}
                {event.detail && <>, {event.detail}</>}
              </p>
              {order && (
                <>
                  <HoverCardSeparator className="my-2.5" />
                  <p className="ends text-muted-foreground">
                    <span className="hstack gap-1.5">
                      <StageMark stage={order.stage} /> {stages[order.stage].label}
                    </span>
                    {done} of {order.work.length} steps
                  </p>
                </>
              )}
            </>
          )
        }}
        tools={
          <AvatarGroup interactive role="group" aria-label="Whose orders" className="@max-[40rem]/calendar:hidden">
            {people.map(({ id, name, initials, color }) => (
              <Avatar
                key={id}
                size="sm"
                color={color}
                className={cn("cursor-pointer focus-glow transition-opacity", only && only !== id && "opacity-40")}
                render={
                  <button
                    type="button"
                    aria-label={`Only ${name}`}
                    aria-pressed={only === id}
                    onClick={() => setOnly(only === id ? undefined : id)}
                  />
                }
              >
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
            ))}
          </AvatarGroup>
        }
        actions={
          <Button
            size="sm"
            className="@max-[40rem]/calendar:aspect-square @max-[40rem]/calendar:p-0!"
            onClick={() => setDraft({})}
          >
            <Icon data-icon="inline-start" icon={Add01Icon} />
            <span className="@max-[40rem]/calendar:sr-only">New order</span>
          </Button>
        }
      />
    </Page>
  )
}
