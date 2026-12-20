import * as React from "react"
import {
  Archive02Icon,
  Calendar03Icon,
  Copy01Icon,
  Delete02Icon,
  InboxIcon,
  MoreHorizontalIcon,
  Notification03Icon,
  Package01Icon,
  PencilEdit02Icon,
  PlusSignIcon,
  Settings01Icon,
  SentIcon,
  UserMultiple02Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import { Copyable } from "@/components/ui/copyable"
import { Count } from "@/components/ui/count"
import { DataTable, type DataTableColumn } from "@/components/ui/data-table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Excerpt, ExcerptProperties, ExcerptText, ExcerptTitle } from "@/components/ui/excerpt"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { GroupBand } from "@/components/ui/group-band"
import { Icon } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import {
  Board,
  KanbanCard,
  KanbanCardFields,
  KanbanCardFooter,
  KanbanCardTitle,
  KanbanColumn,
  KanbanColumnContent,
  KanbanColumnHeader,
} from "@/components/ui/kanban"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"
import { Marker } from "@/components/ui/marker"
import { NumberField } from "@/components/ui/number-field"
import { PageHeader, PageHeaderTitle } from "@/components/ui/page"
import { Popover, PopoverBody, PopoverContent, PopoverFooter, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuIcon,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Suggestion, Suggestions } from "@/components/ui/suggestion"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableNewEntryBadge,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsCount, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { money, orders, people, stages, type Order } from "@/components/samples/data"
import { CustomerPill, DuePill, PersonPill, StageMark, StagePill } from "@/components/samples/order-pills"
import { Hills } from "@/components/samples/hills"
import { ShopTile } from "@/components/samples/workshop-sidebar"
import type { Hue } from "@/lib/tokens"

/** Sizes and colours. 18px is the usual size, 12 and 14px are for pictures of an interface. A hue repeats the colour of what the box switches on. */
export function Checkbox_Looks() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      {(["2xs", "xs", "sm", "default", "lg", "xl"] as const).map((size) => (
        <Checkbox key={size} size={size} defaultChecked aria-label={`Size ${size}`} />
      ))}
      {(["emerald", "amber", "violet"] as Hue[]).map((color) => (
        <Checkbox key={color} color={color} defaultChecked aria-label={color} />
      ))}
      <Checkbox variant="ghost" defaultChecked aria-label="Only the tick" />
    </div>
  )
}

/** To-dos. What is done is struck through, so the eye jumps to what is left. */
export function Checkbox_Todo() {
  return (
    <div className="flex flex-col gap-3">
      {["Check the brake pads", "True the front wheel", "Call Mara Ellison"].map((task, i) => (
        <Field key={task} orientation="horizontal">
          <Checkbox id={`todo-${i}`} strike defaultChecked={i === 0} />
          <FieldLabel htmlFor={`todo-${i}`}>{task}</FieldLabel>
        </Field>
      ))}
    </div>
  )
}

/** Sizes and colours. 32 by 20px on a page, 28 by 18px in a menu. The smallest three are for pictures of an interface. */
export function Switch_Looks() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4">
        {(["3xs", "2xs", "xs", "sm", "default", "lg", "xl"] as const).map((size) => (
          <Switch key={size} size={size} defaultChecked aria-label={`Size ${size}`} />
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Switch tone="neutral" defaultChecked aria-label="Neutral" />
        <Switch color="emerald" defaultChecked aria-label="Emerald" />
        <Switch readOnly defaultChecked aria-label="Cannot be changed here" />
      </div>
    </div>
  )
}

/** A limit. It grows to four lines, then it scrolls. The second one can be resized, but shows no handle. */
export function Textarea_Limit() {
  return (
    <div className="flex max-w-sm flex-col gap-4">
      <Textarea
        rows={1}
        maxRows={4}
        aria-label="Note"
        defaultValue={
          "Front light flickers on cobbles.\nCustomer rides 14 km a day.\nBattery 60% on arrival.\nCall before ordering parts.\nPick up after 17:00."
        }
      />
      <Textarea rows={2} resizable="quiet" aria-label="Message" placeholder="Write a message" />
    </div>
  )
}

/** Two columns. Short fields share a row when the form is at least 576px wide. */
export function Field_Columns() {
  return (
    <FieldGroup columns={2}>
      <Field>
        <FieldLabel htmlFor="fc-first">First name</FieldLabel>
        <Input id="fc-first" defaultValue="Mara" />
      </Field>
      <Field>
        <FieldLabel htmlFor="fc-last">Last name</FieldLabel>
        <Input id="fc-last" defaultValue="Ellison" />
      </Field>
      <Field>
        <FieldLabel htmlFor="fc-frame">Frame number</FieldLabel>
        <Input id="fc-frame" defaultValue="FH-28841" />
      </Field>
      <Field>
        <FieldLabel htmlFor="fc-year">Year</FieldLabel>
        <Input id="fc-year" defaultValue="2024" />
      </Field>
    </FieldGroup>
  )
}

/** Labels. A hint sits behind the mark. A label that is cut off can be read in full there too. */
export function Field_Labels() {
  return (
    <FieldGroup density="record" className="max-w-sm">
      <Field orientation="inline">
        <FieldLabel htmlFor="fl-a" hint="Counted from the first service">
          Kilometres since the last service
        </FieldLabel>
        <Input id="fl-a" variant="ghost" defaultValue="1,240" />
      </Field>
      <Field orientation="inline">
        <FieldLabel locked>Order number</FieldLabel>
        <Input variant="ghost" readOnly defaultValue="WO-1042" aria-label="Order number" />
      </Field>
      <div className="flex flex-col gap-1.5 pt-2">
        <Label htmlFor="fl-c" variant="subtle">
          A quiet label, for a panel with many fields
        </Label>
        <Input id="fl-c" size="sm" defaultValue="Riverside" />
      </div>
    </FieldGroup>
  )
}

/** Changed by someone else. The hue of the person marks the value they are working on. */
export function Field_Highlight() {
  return (
    <FieldGroup className="max-w-sm">
      <Field highlight="violet">
        <FieldLabel htmlFor="fh-a">Customer</FieldLabel>
        <Input id="fh-a" defaultValue="Halden Couriers" />
        <FieldDescription>Jonas Lind is editing this</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="fh-b">Email</FieldLabel>
        <Input id="fh-b" defaultValue="office@halden.example" />
        <FieldDescription tone="success">This address answers</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="fh-c">Pickup</FieldLabel>
        <Input id="fh-c" defaultValue="Sunday, 10:00" />
        <FieldDescription tone="warning">The shop is closed on Sundays</FieldDescription>
      </Field>
    </FieldGroup>
  )
}

/** With pictures. A small preview in the row, or a larger one with a line of text next to it. */
export function Select_Pictures() {
  const views = { list: "List", board: "Board" }
  const moods = { day: "Day", dusk: "Dusk", night: "Night" } as const
  return (
    <div className="flex flex-wrap gap-4">
      <Select items={moods} defaultValue="day">
        <SelectTrigger className="w-48" aria-label="Picture">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {(Object.keys(moods) as (keyof typeof moods)[]).map((mood) => (
            <SelectItem key={mood} value={mood} mediaSize="wide" media={<Hills mood={mood} />}>
              {moods[mood]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select items={views} defaultValue="list">
        <SelectTrigger className="w-48" aria-label="View">
          <SelectValue />
        </SelectTrigger>
        <SelectContent width="content">
          <SelectItem
            value="list"
            mediaSize="thumbnail"
            media={
              <span className="flex size-full flex-col gap-1 bg-muted p-1.5 *:flex-1 *:rounded-[2px] *:bg-background">
                <span /> <span /> <span />
              </span>
            }
            description="One line per order"
          >
            List
          </SelectItem>
          <SelectItem
            value="board"
            mediaSize="thumbnail"
            media={
              <span className="flex size-full gap-1 bg-muted p-1.5 *:flex-1 *:rounded-[2px] *:bg-background">
                <span /> <span /> <span />
              </span>
            }
            description="One column per stage"
          >
            Board
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}

/** Units. Money, per cent and weight come from the format, so they follow the language. */
export function NumberField_Units() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <NumberField
        defaultValue={48}
        step={5}
        locale="en-IE"
        format={{ style: "currency", currency: "EUR", maximumFractionDigits: 0 }}
        aria-label="Rate per hour"
      />
      <NumberField
        defaultValue={0.15}
        step={0.05}
        min={0}
        max={1}
        format={{ style: "percent" }}
        aria-label="Discount"
      />
      <div className="w-32">
        <NumberField
          controls="stacked"
          defaultValue={21}
          format={{ style: "unit", unit: "kilogram" }}
          aria-label="Weight"
        />
      </div>
    </div>
  )
}

/** Without a ground. For questions inside a card, which has an edge of its own. */
export function Accordion_Ghost() {
  return (
    <Accordion variant="ghost" defaultValue={["hours"]} className="max-w-md">
      {[
        ["hours", "When can I bring my bike?", "Monday to Saturday, 8:30 to 18:00. You do not need an appointment."],
        ["time", "How long does a service take?", "Two working days, longer if parts have to be ordered."],
      ].map(([value, question, answer]) => (
        <AccordionItem key={value} value={value}>
          <AccordionTrigger>{question}</AccordionTrigger>
          <AccordionContent>{answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

/** In a frame. For a table that stands alone, such as a list of prices. The rows keep 4px to it. */
export function Table_Frame() {
  const rows = [
    ["Standard", "2 days", 89],
    ["Express", "Same day", 129],
    ["Fleet", "By contract", 64],
  ] as const
  return (
    <Table variant="outline">
      <TableHeader>
        <TableRow>
          <TableHead width="fill">Service</TableHead>
          <TableHead width="status">Ready</TableHead>
          <TableHead width="amount" numeric>
            Price
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map(([name, ready, price]) => (
          <TableRow key={name}>
            <TableCell width="fill">{name}</TableCell>
            <TableCell muted>{ready}</TableCell>
            <TableCell numeric>{money(price)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Average</TableCell>
          <TableCell numeric>{money(94)}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}

/** In a narrow place. Columns that matter less leave first. The name takes what is left and breaks into lines. */
export function Table_Fold() {
  return (
    <div className="max-w-full resize-x overflow-auto" style={{ width: "26rem" }}>
      <Table variant="outline">
        <TableHeader>
          <TableRow>
            <TableHead width="fill">Order</TableHead>
            <TableHead numeric>Total</TableHead>
            <TableHead width="status" fold="md">
              Stage
            </TableHead>
            <TableHead width="date" fold="lg">
              Due
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.slice(0, 4).map((order) => (
            <TableRow key={order.id}>
              <TableCell width="fill">{order.title}</TableCell>
              <TableCell numeric>{money(order.total)}</TableCell>
              <TableCell fold="md">
                <StagePill order={order} />
              </TableCell>
              <TableCell fold="lg">
                <DuePill order={order} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

/** Open and selected. The row whose record is open is a little darker. Rows that are ticked are blue. */
export function Table_Selection() {
  const [open, setOpen] = React.useState("WO-1042")
  const [picked, setPicked] = React.useState(["WO-1040", "WO-1039"])
  return (
    <Table className="max-w-2xl">
      <TableHeader>
        <TableRow>
          <TableHead width="fit">
            <span className="sr-only">Select</span>
          </TableHead>
          <TableHead width="fill">Order</TableHead>
          <TableHead>Mechanic</TableHead>
          <TableHead>Stage</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.slice(0, 5).map((order) => {
          const on = picked.includes(order.id)
          return (
            <TableRow
              key={order.id}
              aria-current={order.id === open || undefined}
              data-state={on ? "selected" : undefined}
            >
              <TableCell width="fit">
                <Checkbox
                  size="sm"
                  checked={on}
                  onCheckedChange={() => setPicked(on ? picked.filter((id) => id !== order.id) : [...picked, order.id])}
                  aria-label={order.title}
                />
              </TableCell>
              <TableCell width="fill">
                <button
                  type="button"
                  onClick={() => setOpen(order.id)}
                  className="cursor-pointer rounded-xs text-start font-medium focus-glow"
                >
                  {order.title}
                </button>
              </TableCell>
              <TableCell>
                <PersonPill order={order} />
              </TableCell>
              <TableCell>
                <StagePill order={order} />
              </TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}

/** With a row that adds one. It has no ground of its own, so nobody takes it for a record. */
export function Table_Adding() {
  const [prices, setPrices] = React.useState([
    ["Puncture, front wheel", "€18"],
    ["Puncture, rear wheel", "€24"],
    ["New brake pads", "€32"],
  ])
  return (
    <Table className="max-w-xl">
      <TableHeader>
        <TableRow>
          <TableHead width="fill">Work</TableHead>
          <TableHead numeric>Price</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {prices.map(([work, price], index) => (
          <TableRow key={index}>
            <TableCell width="fill">{work}</TableCell>
            <TableCell numeric>{price}</TableCell>
          </TableRow>
        ))}
        <TableRow variant="ghost">
          <TableCell colSpan={2} className="p-0! text-muted-foreground">
            <button
              type="button"
              onClick={() => setPrices([...prices, ["New price", "€0"]])}
              className="flex h-9.5 w-full cursor-pointer items-center gap-2 rounded-lg px-3 focus-line"
            >
              <TableNewEntryBadge />
              Add a price
            </button>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}

/** Close together. 32px rows, for numbers that people compare from top to bottom. */
export function Table_Compact() {
  return (
    <Table density="compact" className="max-w-xl">
      <TableHeader>
        <TableRow>
          <TableHead width="fill">Part</TableHead>
          <TableHead numeric>In stock</TableHead>
          <TableHead numeric>Used a week</TableHead>
          <TableHead numeric>Price</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {(
          [
            ["Brake pads", 42, 11, 32],
            ["Chain, 11 speed", 9, 4, 48],
            ["Inner tube, 28 inch", 118, 26, 8],
            ["Rim tape", 64, 13, 5],
          ] as const
        ).map(([name, stock, used, price]) => (
          <TableRow key={name}>
            <TableCell width="fill">{name}</TableCell>
            <TableCell numeric>{stock}</TableCell>
            <TableCell numeric>{used}</TableCell>
            <TableCell numeric>{money(price)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/** With room. 48px rows, for a page of settings with a control in every row. */
export function Table_Roomy() {
  return (
    <Table density="roomy" className="max-w-xl">
      <TableHeader>
        <TableRow>
          <TableHead width="fill">Message</TableHead>
          <TableHead>Sent</TableHead>
          <TableHead width="fit">On</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[
          ["Your bike is ready", "When the order is done"],
          ["Reminder", "Two days before"],
          ["Yearly service", "Eleven months later"],
        ].map(([name, when], i) => (
          <TableRow key={name}>
            <TableCell width="fill">{name}</TableCell>
            <TableCell muted>{when}</TableCell>
            <TableCell width="fit">
              <Switch size="sm" defaultChecked={i < 2} aria-label={name} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/** Too many tabs. What does not fit moves into a menu, and the active tab always stays in the row. */
export function Tabs_More() {
  return (
    <Tabs defaultValue="Orders">
      <TabsList aria-label="Sections">
        {["Overview", "Orders", "Bikes", "Invoices", "Messages", "Files", "History", "Settings"].map((name, i) => (
          <TabsTrigger key={name} value={name}>
            {name}
            {i % 3 === 1 && <TabsCount>{i * 4}</TabsCount>}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )
}

/** Scrolling instead. For tabs people know by their order, such as the days of a month. */
export function Tabs_Scroll() {
  return (
    <div className="max-w-sm">
      <Tabs defaultValue="14">
        <TabsList scrollable aria-label="Days">
          {Array.from({ length: 14 }, (_, i) => (
            <TabsTrigger key={i} value={String(i + 8)}>
              {i + 8} Sept
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  )
}

/** Looks. Underlined in text, quiet in menus and footers, in a hue inside a tinted box. */
export function Link_Looks() {
  return (
    <div className="flex flex-col items-start gap-3 text-sm">
      <div className="flex flex-wrap gap-5">
        {(["default", "interactive", "muted", "subtle", "quiet"] as const).map((variant) => (
          <Link key={variant} href="#Link" variant={variant}>
            {variant}
          </Link>
        ))}
      </div>
      <p className="hue-amber rounded-lg bg-hue-soft px-3 py-2 text-hue-soft-foreground">
        The shop closes early on Friday.{" "}
        <Link href="#Link" color="amber">
          See the hours
        </Link>
      </p>
    </div>
  )
}

/** On a corner. In a hue, outlined, or on one of the four corners of a button or a picture. */
export function Count_Corners() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Count value={7} color="blue" />
      <Count value={7} color="emerald" variant="outline" />
      <Count value={24} variant="outline" />
      <span className="relative">
        <Button variant="outline" size="icon" aria-label="Messages, 3 new">
          <Icon icon={Notification03Icon} />
        </Button>
        <Count value={3} size="sm" variant="destructive" placement="top-end" />
      </span>
      <span className="relative">
        <Avatar size="lg" color="violet" aria-label="Jonas Lind">
          <AvatarFallback>JL</AvatarFallback>
        </Avatar>
        <Count value={2} size="sm" color="violet" placement="bottom-end" />
      </span>
      <span className="relative">
        <Button variant="outline" size="icon" aria-label="Inbox, 5 new">
          <Icon icon={InboxIcon} />
        </Button>
        <Count value={5} size="sm" color="blue" placement="top-start" />
      </span>
    </div>
  )
}

/** Strong and subtle. Strong for something new, subtle for a date people only skim past. */
export function Marker_Tones() {
  return (
    <div className="flex max-w-md flex-col gap-4">
      <Marker variant="separator" tone="strong">
        New since yesterday
      </Marker>
      <Marker variant="separator">Today</Marker>
      <Marker variant="separator" tone="subtle">
        14 September
      </Marker>
    </div>
  )
}

/** At the edge of the page. Above cards or fields, which have no tick in front that the title could line up with. */
export function GroupBand_Plain() {
  const [open, setOpen] = React.useState(true)
  return (
    <div className="max-w-md">
      <GroupBand
        variant="plain"
        title="Contact"
        meta={2}
        open={open}
        onOpenChange={setOpen}
        actions={
          <Button variant="muted" size="icon-xs" aria-label="Add a contact">
            <Icon icon={PlusSignIcon} />
          </Button>
        }
      />
      {open && (
        <div className="grid grid-cols-2 gap-3 pt-2">
          {people.slice(0, 2).map((person) => (
            <div key={person.id} className="rounded-2xl p-3 text-sm ring-1 ring-border ring-inset">
              {person.name}
              <div className="text-xs text-muted-foreground">{person.role}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/** Larger cards that open. Enter or a click opens the card, the menu in its corner stays a menu of its own. */
export function Kanban_Open() {
  const [opened, setOpened] = React.useState<string>()
  return (
    <div className="h-80 overflow-hidden rounded-3xl border bg-background py-4">
      <Board>
        {(["waiting", "progress"] as const).map((stage) => {
          const own = orders.filter((order) => order.stage === stage).slice(0, 2)
          return (
            <KanbanColumn key={stage} aria-label={stages[stage].label}>
              <KanbanColumnHeader icon={<StageMark stage={stage} />} name={stages[stage].label} count={own.length} />
              <KanbanColumnContent>
                {own.map((order) => (
                  <KanbanCard key={order.id} size="md" aria-label={order.title} onOpen={() => setOpened(order.id)}>
                    <KanbanCardTitle
                      lines={1}
                      actions={
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={<Button variant="muted" size="icon-xs" aria-label={`More for ${order.title}`} />}
                          >
                            <Icon icon={MoreHorizontalIcon} />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Icon icon={PencilEdit02Icon} /> Rename
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      }
                    >
                      {order.title}
                    </KanbanCardTitle>
                    <KanbanCardFields>
                      <CustomerPill order={order} />
                    </KanbanCardFields>
                    <KanbanCardFooter>{opened === order.id ? "Opened" : money(order.total)}</KanbanCardFooter>
                  </KanbanCard>
                ))}
              </KanbanColumnContent>
            </KanbanColumn>
          )
        })}
      </Board>
    </div>
  )
}

const places = [
  ["Inbox", InboxIcon],
  ["Orders", Wrench01Icon],
  ["Customers", UserMultiple02Icon],
  ["Parts", Package01Icon],
  ["Settings", Settings01Icon],
] as const

const menu = (
  <>
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton variant="title" tooltip="Fernhill Cycles">
            <ShopTile />
            <span>Fernhill Cycles</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarMenu>
          {places.map(([name, icon]) => (
            <SidebarMenuItem key={name}>
              <SidebarMenuButton active={name === "Orders"} tooltip={name}>
                <SidebarMenuIcon>
                  <Icon icon={icon} />
                </SidebarMenuIcon>
                <span>{name}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
  </>
)

/** Floating. The sidebar is a card on the page. Folded, it leaves a rail of icons with their names as tooltips. */
export function Sidebar_Floating() {
  return (
    <div className="h-96 transform-gpu overflow-hidden rounded-3xl border">
      <SidebarProvider shortcut={null} className="h-full min-h-0">
        <Sidebar variant="floating" collapsible="icon" label="Floating example" className="h-full">
          {menu}
        </Sidebar>
        <SidebarInset>
          <PageHeader>
            <SidebarTrigger />
            <PageHeaderTitle>Orders</PageHeaderTitle>
          </PageHeader>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}

/** Inset. The page is the card, and the sidebar is the ground it lies on. */
export function Sidebar_Inset() {
  return (
    <div className="h-96 transform-gpu overflow-hidden rounded-3xl border">
      <SidebarProvider shortcut={null} className="h-full min-h-0">
        <Sidebar variant="inset" label="Inset example" className="h-full">
          {menu}
        </Sidebar>
        <SidebarInset>
          <PageHeader>
            <SidebarTrigger />
            <PageHeaderTitle>Orders</PageHeaderTitle>
          </PageHeader>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}

/** On a phone. It comes up from the bottom edge, where a thumb reaches it. `responsive` does so on phones only. */
export function DropdownMenu_Phone() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>Order WO-1042</DropdownMenuTrigger>
      <DropdownMenuContent presentation="drawer">
        <DropdownMenuItem>
          <Icon icon={Copy01Icon} /> Duplicate
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <Icon icon={UserMultiple02Icon} /> Hand over to
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            {people.slice(0, 3).map((person) => (
              <DropdownMenuItem key={person.id}>{person.name}</DropdownMenuItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem>
          <Icon icon={Archive02Icon} /> Archive
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <Icon icon={Delete02Icon} /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** A second meaning. A press sends, holding it for half a second or the down arrow offers the other ways. */
export function DropdownMenu_LongPress() {
  const [sent, setSent] = React.useState("")
  return (
    <div className="flex items-center gap-3 text-sm text-muted-foreground">
      <DropdownMenu>
        <DropdownMenuTrigger openOn="longPress" render={<Button />} onClick={() => setSent("Sent now")}>
          <Icon flip icon={SentIcon} /> Send
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => setSent("Leaves tomorrow at 8:00")}>Tomorrow at 8:00</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSent("Leaves on Monday at 8:00")}>Monday at 8:00</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {sent}
    </div>
  )
}

/** On a phone. The same parts, pinned to the bottom edge with the page dimmed behind them. */
export function Popover_Phone() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Hours</PopoverTrigger>
      <PopoverContent presentation="drawer" variant="flush">
        <PopoverBody className="p-2.5">
          <Field>
            <FieldLabel htmlFor="pp-hours">Hours worked</FieldLabel>
            <Input id="pp-hours" defaultValue="3.5" inputMode="decimal" />
          </Field>
        </PopoverBody>
        <PopoverFooter>
          <Button size="sm">Save</Button>
        </PopoverFooter>
      </PopoverContent>
    </Popover>
  )
}

/** On a phone. `responsive` is a dialog on a wide screen and a drawer on a phone. This one always is a drawer. */
export function Dialog_Phone() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Hand over the bike</DialogTrigger>
      <DialogContent presentation="drawer">
        <DialogHeader>
          <DialogTitle>Hand over the bike</DialogTitle>
          <DialogDescription>Mara Ellison gets the invoice by email.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button>Done</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/** One line. A short question needs no text under it. */
export function AlertDialog_Short() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline" />}>Clear the list</AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>Clear all 3 entries?</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel />
          <AlertDialogAction variant="destructive">Clear</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

/** With a way around. The second step is a link under the button, so it does not compete. */
export function Empty_Stacked() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon icon={Calendar03Icon} />
        </EmptyMedia>
        <EmptyTitle>No appointments this week</EmptyTitle>
        <EmptyDescription>Customers can book one, or you add it here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent orientation="vertical">
        <Button size="sm">Add an appointment</Button>
        <Link href="#Empty" variant="muted">
          Let customers book
        </Link>
      </EmptyContent>
    </Empty>
  )
}

const columns: DataTableColumn<Order>[] = [
  {
    id: "title",
    header: "Order",
    width: 280,
    cell: (order) => <span className="truncate font-medium">{order.title}</span>,
    text: (order) => order.title,
  },
  {
    id: "customer",
    header: "Customer",
    width: 180,
    cell: (order) => <span className="truncate">{order.customer}</span>,
    text: (order) => order.customer,
  },
  {
    id: "total",
    header: "Total",
    width: 110,
    align: "end",
    cell: (order) => money(order.total),
    text: (order) => String(order.total),
  },
]

/** Loading. Pale rows keep the place. Once there are rows, three more at the end say that others are on their way. */
export function DataTable_Loading() {
  const [count, setCount] = React.useState(0)
  const [loading, setLoading] = React.useState(true)
  const rows = Array.from({ length: count }, (_, i) => ({ ...orders[i % orders.length], id: `WO-${1042 - i}` }))
  const more = () => count < 60 && setLoading(true)
  React.useEffect(() => {
    if (!loading) return
    const timer = setTimeout(() => {
      setCount((count) => count + 20)
      setLoading(false)
    }, 1200)
    return () => clearTimeout(timer)
  }, [loading])
  return (
    <DataTable
      label="Orders, loaded in steps"
      className="max-h-72"
      columns={columns}
      rows={rows}
      rowId={(order) => order.id}
      loading={loading}
      onMore={more}
    />
  )
}

/** Saving and copying. A row turns a small wheel while it is saved. ⌘C copies the cell, or the selected rows. */
export function DataTable_Saving() {
  const [selected, setSelected] = React.useState<Set<string>>(new Set(["WO-1041", "WO-1040"]))
  return (
    <DataTable
      label="Orders being saved"
      columns={columns}
      rows={orders.slice(0, 4)}
      rowId={(order) => order.id}
      selected={selected}
      onSelectedChange={setSelected}
      rowState={(order) => (order.id === "WO-1042" ? { label: "Saving", tone: "busy" } : undefined)}
    />
  )
}

/** Loading. The days are pale and cannot be picked yet, so the size never jumps. */
export function Calendar_Loading() {
  return (
    <div className="w-fit rounded-lg border p-1">
      <Calendar mode="single" loading defaultMonth={new Date(2026, 8, 1)} />
    </div>
  )
}

/** The whole value. A click anywhere on it copies, for numbers people take along all day. */
export function Copyable_Whole() {
  return (
    <div className="max-w-60">
      <Copyable whole value="FH-28841" copyLabel="Copy the frame number" />
    </div>
  )
}

/** Picked. One of them can stay pressed, such as the tone of an answer. */
export function Suggestion_Picked() {
  const [tone, setTone] = React.useState("Friendly")
  return (
    <Suggestions aria-label="Tone">
      {["Friendly", "Short", "Formal"].map((name) => (
        <Suggestion key={name} pressed={tone === name} onClick={() => setTone(name)}>
          {name}
        </Suggestion>
      ))}
    </Suggestions>
  )
}

/** As a card. On a page it brings its own frame, in a hover card it uses the one that is there. */
export function Excerpt_Card() {
  return (
    <Excerpt variant="card" className="max-w-sm">
      <ExcerptTitle>Full service before touring season</ExcerptTitle>
      <ExcerptText lines={2}>
        Clean and grease the drivetrain, set the gears, replace the brake pads. The customer leaves on the 20th and
        wants to try the bike the day before.
      </ExcerptText>
      <ExcerptProperties>
        <dt>Customer</dt>
        <dd>Halden Couriers</dd>
        <dt>Due</dt>
        <dd>18 September</dd>
      </ExcerptProperties>
    </Excerpt>
  )
}
