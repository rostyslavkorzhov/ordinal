import * as React from "react"
import { Copy01Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { DataTableTextEditor, type DataTableColumn } from "@/components/ui/data-table"
import { Icon } from "@/components/ui/icon"
import { due, money, orders, stages, type Order } from "@/components/samples/data"
import { CustomerPill, DuePill, PersonPill, StagePill } from "@/components/samples/order-pills"

type Change = (id: string, patch: Partial<Order>) => void

/** The orders, a function that changes one of them, and one that replaces the list. */
export function useOrders(count?: number) {
  const [rows, setRows] = React.useState(() => orders.slice(0, count))
  const change = React.useCallback<Change>(
    (id, patch) => setRows((rows) => rows.map((order) => (order.id === id ? { ...order, ...patch } : order))),
    []
  )
  return [rows, change, setRows] as const
}

/** The columns of an order. What can be changed is a pill, and the title turns into a field. */
export const orderColumns = (change: Change): DataTableColumn<Order>[] => [
  {
    id: "title",
    header: "Order",
    width: 300,
    pinned: true,
    footer: `${orders.length} orders`,
    compare: (a, b) => a.title.localeCompare(b.title),
    text: (order) => order.title,
    cell: (order) => <span className="truncate font-medium text-foreground">{order.title}</span>,
    edit: (order, done) => (
      <DataTableTextEditor
        label="Order"
        value={order.title}
        onSave={(title) => change(order.id, { title })}
        done={done}
      />
    ),
    actions: () => (
      <Button variant="outline" size="icon-xs" aria-label="Copy the number">
        <Icon icon={Copy01Icon} />
      </Button>
    ),
  },
  {
    id: "customer",
    header: "Customer",
    width: 170,
    compare: (a, b) => a.customer.localeCompare(b.customer),
    text: (order) => order.customer,
    cell: (order) => <CustomerPill order={order} onChange={(patch) => change(order.id, patch)} />,
  },
  {
    id: "person",
    header: "Mechanic",
    width: 170,
    compare: (a, b) => a.person.name.localeCompare(b.person.name),
    text: (order) => order.person.name,
    cell: (order) => <PersonPill order={order} onChange={(patch) => change(order.id, patch)} />,
  },
  {
    id: "stage",
    header: "Stage",
    width: 140,
    text: (order) => stages[order.stage].label,
    cell: (order) => <StagePill order={order} onChange={(patch) => change(order.id, patch)} />,
  },
  {
    id: "due",
    header: "Due",
    width: 130,
    compare: (a, b) => a.due.localeCompare(b.due),
    text: (order) => due(order).text,
    cell: (order) => <DuePill order={order} onChange={(patch) => change(order.id, patch)} />,
  },
  {
    id: "total",
    header: "Total",
    width: 110,
    align: "end",
    compare: (a, b) => a.total - b.total,
    text: (order) => money(order.total),
    cell: (order) => money(order.total),
    footer: money(orders.reduce((sum, order) => sum + order.total, 0)),
  },
]
