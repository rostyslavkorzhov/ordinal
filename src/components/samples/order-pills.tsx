"use client"

import * as React from "react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { StageRing } from "@/components/ui/stage-ring"
import type { Hue } from "@/lib/tokens"
import { due, orders, people, stages, steps, type Order, type Person, type Stage } from "@/components/samples/data"

/** The ring of a stage, in the colour that this stage has everywhere. */
export const StageMark = ({ stage, ...props }: { stage: Stage } & Partial<React.ComponentProps<typeof StageRing>>) => (
  <StageRing value={stages[stage].at} color={stages[stage].color} {...props} />
)

/** A face that is as high as a line of text. */
export const Face = ({ person, ...props }: { person: Person } & React.ComponentProps<typeof Avatar>) => (
  <Avatar data-icon="inline-start" size="xs" color={person.color} {...props}>
    <AvatarFallback>{person.initials}</AvatarFallback>
  </Avatar>
)

/** A value that can be changed: a pill that opens what it could be instead. Without `onChange` it keeps the choice itself. */
function Pick<Value extends string>({
  name,
  value: given,
  color,
  compact,
  options,
  show,
  onChange,
}: {
  /** What screen readers hear before the value. */
  name: string
  value: Value
  color?: (value: Value) => Hue | undefined
  compact?: boolean
  options: readonly Value[]
  show: (value: Value) => React.ReactNode
  onChange?: (value: Value) => void
}) {
  const [own, setOwn] = React.useState(given)
  const value = onChange ? given : own
  return (
    <Select value={value} onValueChange={(next) => next !== null && (onChange ?? setOwn)(next)}>
      <SelectTrigger variant="pill" color={color?.(value)} compact={compact} aria-label={name}>
        <SelectValue>{(now: Value) => show(now)}</SelectValue>
      </SelectTrigger>
      <SelectContent width="content">
        {options.map((option) => (
          <SelectItem key={option} value={option}>
            {show(option)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

type Props = { order: Order; onChange?: (patch: Partial<Order>) => void }

export const StagePill = ({ order, onChange, compact }: Props & { compact?: boolean }) => (
  <Pick
    name="Stage"
    compact={compact}
    value={order.stage}
    color={(stage) => stages[stage].color}
    options={steps}
    show={(stage) => (
      <>
        <StageMark stage={stage} /> {stages[stage].label}
      </>
    )}
    onChange={onChange && ((stage) => onChange({ stage }))}
  />
)

const personOf = (id: string) => people.find((one) => one.id === id)!

export const PersonPill = ({ order, onChange, compact }: Props & { compact?: boolean }) => (
  <Pick
    name="Mechanic"
    compact={compact}
    value={order.person.id}
    options={people.map((one) => one.id)}
    show={(id) => (
      <>
        <Face aria-hidden person={personOf(id)} /> {personOf(id).name}
      </>
    )}
    onChange={onChange && ((id) => onChange({ person: personOf(id) }))}
  />
)

const customers = [...new Set(orders.map((one) => one.customer))].sort()

export const CustomerPill = ({ order, onChange }: Props) => (
  <Pick
    name="Customer"
    value={order.customer}
    options={customers}
    show={(name) => name}
    onChange={onChange && ((customer) => onChange({ customer }))}
  />
)

const days = ["2026-09-16", "2026-09-17", "2026-09-18", "2026-09-21", "2026-09-24"]

export function DuePill({ order, onChange }: Props) {
  return (
    <Pick
      name="Due"
      value={order.due}
      color={(date) => (due({ due: date, stage: order.stage }).late ? "red" : undefined)}
      options={days.includes(order.due) ? days : [order.due, ...days].sort()}
      show={(date) => due({ due: date, stage: order.stage }).text}
      onChange={onChange && ((date) => onChange({ due: date }))}
    />
  )
}
