"use client"

import * as React from "react"
import { Calendar03Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Chip, ChipLabel, ChipRemove } from "@/components/ui/chip"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Icon } from "@/components/ui/icon"
import type { Order } from "@/components/samples/data"
import { CustomerPill, DuePill, PersonPill, StagePill } from "@/components/samples/order-pills"

import { me, until } from "./data"
import { useLast, useShop, type Draft } from "./shop"

/** The window for a new order: a title, and everything else as pills that are already filled in. */
export function NewOrder() {
  const { draft, setDraft } = useShop()
  const shown = useLast(draft)
  return (
    <Dialog open={draft !== null} onOpenChange={(open) => !open && setDraft(null)}>
      <DialogContent size="lg" placement="top" presentation="responsive">
        {shown && <Fields start={shown} />}
      </DialogContent>
    </Dialog>
  )
}

function Fields({ start }: { start: Draft }) {
  const { page, add, go, setDraft, setView, comment } = useShop()
  const [order, setOrder] = React.useState<Order & Pick<Draft, "planned">>({
    id: "",
    title: "",
    customer: "Nora Finch",
    person: me,
    stage: "waiting",
    due: "2026-09-18",
    hours: 1,
    total: 52,
    ...start,
  })
  const [note, setNote] = React.useState("")
  const title = order.title.trim()
  const pill = { order, onChange: (patch: Partial<Order>) => setOrder((now) => ({ ...now, ...patch })) }

  const create = () => {
    if (!title) return
    const { customer, person, stage, due, planned } = order
    const job = add({ title, customer, person, stage, due, planned })
    if (note.trim()) comment(job, note.trim())
    // In the list of somebody else, or among the late ones, nobody would see it.
    setView("all")
    go(page !== "assistant" ? page : planned ? "calendar" : "orders", { order: job.id })
    setDraft(null)
  }

  return (
    <form
      className="vstack gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        create()
      }}
      onKeyDown={(event) => event.key === "Enter" && (event.metaKey || event.ctrlKey) && create()}
    >
      <DialogHeader>
        <DialogTitle className="text-sm font-medium text-muted-foreground">New order</DialogTitle>
      </DialogHeader>
      <input
        autoFocus
        aria-label="Title"
        placeholder="What does the bike need?"
        value={order.title}
        onChange={(event) => setOrder({ ...order, title: event.target.value })}
        className="w-full bare-field text-lg font-medium"
      />
      <textarea
        rows={2}
        aria-label="Note"
        placeholder="Add a note…"
        value={note}
        onChange={(event) => setNote(event.target.value)}
        className="field-sizing-content max-h-40 min-h-12 w-full resize-none bare-field text-sm"
      />
      <div className="flex flex-wrap gap-1.5">
        <StagePill {...pill} />
        <CustomerPill {...pill} />
        <PersonPill {...pill} />
        <DuePill {...pill} />
        {order.planned && (
          <Chip>
            <Icon data-icon="inline-start" icon={Calendar03Icon} />
            <ChipLabel>{until(order.planned)}</ChipLabel>
            <ChipRemove aria-label="Remove the time" onClick={() => setOrder({ ...order, planned: undefined })} />
          </Chip>
        )}
      </div>
      <DialogFooter>
        <Button type="submit" size="sm" disabled={!title}>
          Create order
        </Button>
      </DialogFooter>
    </form>
  )
}
