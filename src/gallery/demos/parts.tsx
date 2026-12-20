import * as React from "react"
import {
  Add01Icon,
  ArrowReloadHorizontalIcon,
  Calendar03Icon,
  Camera01Icon,
  CheckmarkCircle02Icon,
  Copy01Icon,
  Delete02Icon,
  File01Icon,
  Image01Icon,
  InboxIcon,
  Invoice01Icon,
  Location01Icon,
  Package01Icon,
  PrinterIcon,
  Search01Icon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  UserAdd01Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import { SiteMediaLabel } from "@/components/site/cards"
import { SiteSection } from "@/components/site/section"
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@/components/ui/attachment"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import {
  ChainOfThought,
  ChainOfThoughtFinish,
  ChainOfThoughtImage,
  ChainOfThoughtResult,
  ChainOfThoughtResults,
  ChainOfThoughtStep,
} from "@/components/ui/chain-of-thought"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  CodeToken,
} from "@/components/ui/code-block"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { EffortMatrix } from "@/components/ui/effort"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTiles,
  EmptyTitle,
} from "@/components/ui/empty"
import { Filter, FilterContent, FilterField, FilterItem, FilterRemove, FilterValue } from "@/components/ui/filter"
import { Icon } from "@/components/ui/icon"
import { Inspector, InspectorActionRow, InspectorIdentityHeader, InspectorSection } from "@/components/ui/inspector"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"
import {
  Board,
  KanbanCard,
  KanbanCardFields,
  KanbanCardHeader,
  KanbanCardMedia,
  KanbanCardTitle,
  KanbanColumn,
  KanbanColumnContent,
  KanbanColumnEmpty,
  KanbanColumnGhosts,
  KanbanColumnHeader,
} from "@/components/ui/kanban"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import {
  Message,
  MessageAction,
  MessageActions,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message"
import { Figure, SegmentedMeter } from "@/components/ui/meter"
import { Page, PageBody, PageHeader, PageHeaderTitle, PageSaveStatus, PageShare, PageTitle } from "@/components/ui/page"
import { Popover, PopoverTrigger } from "@/components/ui/popover"
import { Slider } from "@/components/ui/slider"
import { InlineSpinner } from "@/components/ui/spinner"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"
import { Text } from "@/components/ui/typography"
import { money, orders, people, type Order } from "@/components/samples/data"
import { Hills } from "@/components/samples/hills"
import { CustomerPill } from "@/components/samples/order-pills"

const [ines, tomasz] = people

/** With a sum and a caption. The caption says what the numbers are about, also to people who cannot see the page. */
export function Table_Totals() {
  const rows = orders.slice(0, 4)
  return (
    <Table className="max-w-xl">
      <TableCaption>Orders due this week, before tax</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead width="fill">Order</TableHead>
          <TableHead width="status">Customer</TableHead>
          <TableHead width="amount" numeric>
            Total
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((order) => (
          <TableRow key={order.id}>
            <TableCell width="fill">{order.title}</TableCell>
            <TableCell muted>{order.customer}</TableCell>
            <TableCell numeric>{money(order.total)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Total</TableCell>
          <TableCell numeric>{money(rows.reduce((sum, order) => sum + order.total, 0))}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}

/** With a header and a footer. Both run across the whole width, above and below the usual row. */
export function Item_Frame() {
  return (
    <ItemGroup className="max-w-md">
      <Item variant="outline">
        <ItemHeader>
          <Text size="xs" tone="muted">
            Riverside School
          </Text>
          <Badge variant="success">Signed</Badge>
        </ItemHeader>
        <ItemMedia variant="icon">
          <Icon icon={File01Icon} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Contract for 14 school bikes</ItemTitle>
          <ItemDescription>Yearly check, parts at the list price</ItemDescription>
        </ItemContent>
        <ItemFooter>
          <Text size="xs" tone="muted">
            Ends on 30 November
          </Text>
          <Button variant="link" size="xs">
            Open
          </Button>
        </ItemFooter>
      </Item>
      <ItemSeparator />
      <Item size="sm">
        <ItemMedia variant="icon">
          <Icon icon={Invoice01Icon} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Invoice 2026-118</ItemTitle>
        </ItemContent>
      </Item>
    </ItemGroup>
  )
}

const card = (order: Order) => (
  <>
    <KanbanCardHeader reference={order.id}>
      <Avatar size="xs" color={order.person.color} aria-label={order.person.name}>
        <AvatarFallback>{order.person.initials}</AvatarFallback>
      </Avatar>
    </KanbanCardHeader>
    <KanbanCardTitle>{order.title}</KanbanCardTitle>
    <KanbanCardFields>
      <CustomerPill order={order} />
    </KanbanCardFields>
  </>
)

/** Pictures, and a column without cards. A column lights up while a card is over it. */
export function Kanban_Pictures() {
  return (
    <div className="h-96 overflow-hidden rounded-3xl border bg-background py-4">
      <Board>
        <KanbanColumn aria-label="Came in">
          <KanbanColumnHeader name="Came in" count={2} />
          <KanbanColumnContent>
            <KanbanCard>
              <KanbanCardMedia>
                <Hills seed={4} />
              </KanbanCardMedia>
              {card(orders[0])}
            </KanbanCard>
            <KanbanCard>
              <KanbanCardMedia>
                <Icon icon={Camera01Icon} />
              </KanbanCardMedia>
              {card(orders[1])}
            </KanbanCard>
          </KanbanColumnContent>
        </KanbanColumn>
        <KanbanColumn aria-label="Test ride" data-drop="">
          <KanbanColumnHeader name="Test ride" count={0} />
          <KanbanColumnContent>
            <KanbanColumnEmpty>Drop it here</KanbanColumnEmpty>
          </KanbanColumnContent>
        </KanbanColumn>
      </Board>
    </div>
  )
}

/** A board without records. Pale cards show what it will look like and settle when the pointer comes near. */
export function Kanban_FirstUse() {
  return (
    <div className="group/ghost relative h-96 overflow-hidden rounded-3xl border bg-background py-4">
      <Board>
        {["Waiting", "In progress", "Ready"].map((name, i) => (
          <KanbanColumn key={name} aria-label={name}>
            <KanbanColumnHeader name={name} count={0} />
            <KanbanColumnGhosts
              column={i}
              cards={
                [
                  [2, 3, 2],
                  [3, 2],
                  [2, 2],
                ][i]
              }
            />
          </KanbanColumn>
        ))}
      </Board>
      <Empty className="pointer-events-none absolute inset-x-0 bottom-6">
        <EmptyHeader>
          <EmptyTitle>No orders yet</EmptyTitle>
          <EmptyDescription>The first one lands under “Waiting”.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="pointer-events-auto">
          <Button size="sm">Add an order</Button>
        </EmptyContent>
      </Empty>
    </div>
  )
}

/** A value of your own. Any control can sit behind a value: here a range of money. */
export function Filter_Range() {
  const [range, setRange] = React.useState([60, 240])
  return (
    <Filter>
      <FilterItem>
        <FilterField>
          <Icon icon={Invoice01Icon} /> Total
        </FilterField>
        <Popover>
          <PopoverTrigger render={<FilterValue />}>
            {money(range[0])} to {money(range[1])}
          </PopoverTrigger>
          <FilterContent className="p-3">
            <Slider
              label="Total"
              value={range}
              onValueChange={(value) => setRange(value as number[])}
              max={400}
              step={10}
              showValue
            />
          </FilterContent>
        </Popover>
        <FilterRemove />
      </FilterItem>
    </Filter>
  )
}

/** Things to do with it. Rows that run something stand in a section of their own, at the end. */
export function Inspector_Actions() {
  return (
    <div className="w-80 max-w-full overflow-hidden rounded-xl border">
      <Inspector>
        <InspectorIdentityHeader icon={<Icon icon={Wrench01Icon} />} title="WO-1042" />
        <InspectorSection title="Actions">
          <InspectorActionRow icon={<Icon icon={Copy01Icon} />}>Duplicate</InspectorActionRow>
          <InspectorActionRow icon={<Icon icon={PrinterIcon} />}>Print the label</InspectorActionRow>
          <InspectorActionRow icon={<Icon icon={Delete02Icon} />} variant="destructive">
            Delete
          </InspectorActionRow>
        </InspectorSection>
      </Inspector>
    </div>
  )
}

/** One number and its parts. The bar shows the proportion, the list below gives the numbers. */
export function Meter_Figure() {
  return (
    <div className="grid max-w-2xl gap-8 sm:grid-cols-2">
      <Figure
        label="Bench hours this week"
        value="62 of 80"
        delta="+6 since Monday"
        description="Both shops together"
      />
      <SegmentedMeter
        label="Bench hours this week"
        total={80}
        parts={[
          { label: "Repairs", value: 41, color: "blue", display: "41 h" },
          { label: "New bikes", value: 14, color: "orange", display: "14 h" },
          { label: "Waiting for parts", value: 7, color: "gray", display: "7 h" },
        ]}
      />
    </div>
  )
}

/** Coloured words. Seven classes cover what most languages need; a footer says where the code comes from. */
export function CodeBlock_Tokens() {
  return (
    <CodeBlock className="max-w-xl">
      <CodeBlockHeader>
        <CodeBlockTitle>due.ts</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton
            value={"const late = orders.filter((order) => order.days > 3)"}
            aria-label="Copy the code"
          />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers>
        <CodeBlockLine>
          <CodeToken kind="comment">{"// Orders that wait for more than three days"}</CodeToken>
        </CodeBlockLine>
        <CodeBlockLine>
          <CodeToken kind="keyword">const</CodeToken> late: <CodeToken kind="type">Order</CodeToken>[] = orders
        </CodeBlockLine>
        <CodeBlockLine>
          {"  ."}
          <CodeToken kind="function">filter</CodeToken>
          {"((order) => order."}
          <CodeToken kind="property">days</CodeToken> {"> "}
          <CodeToken kind="number">3</CodeToken>)
        </CodeBlockLine>
        <CodeBlockLine>
          {"  ."}
          <CodeToken kind="function">sort</CodeToken>(<CodeToken kind="function">by</CodeToken>(
          <CodeToken kind="string">{'"due"'}</CodeToken>))
        </CodeBlockLine>
      </CodeBlockContent>
      <CodeBlockFooter>4 lines, saved yesterday</CodeBlockFooter>
    </CodeBlock>
  )
}

/** What it found. Links and pictures sit under the step that brought them. The last line says how long it took. */
export function ChainOfThought_Results() {
  return (
    <ChainOfThought title="Looked into the squeaking brake" defaultOpen className="max-w-lg">
      <ChainOfThoughtStep icon={<Icon icon={Search01Icon} />} title="Searched earlier orders">
        <ChainOfThoughtResults more="2 more">
          {["Brake rub after a fall", "New pads, front", "Squeaking in the rain"].map((name) => (
            <ChainOfThoughtResult key={name}>
              <Icon icon={Wrench01Icon} />
              <span className="truncate">{name}</span>
            </ChainOfThoughtResult>
          ))}
        </ChainOfThoughtResults>
      </ChainOfThoughtStep>
      <ChainOfThoughtStep icon={<Icon icon={Image01Icon} />} title="Looked at the photo">
        <ChainOfThoughtImage caption="Front rim, taken on Thursday">
          <Hills seed={7} className="h-32 w-auto rounded-sm" />
        </ChainOfThoughtImage>
      </ChainOfThoughtStep>
      <ChainOfThoughtFinish>Finished after 12 seconds</ChainOfThoughtFinish>
    </ChainOfThought>
  )
}

/** Between people. A picture, a name and a time. Without `always` the small buttons appear with the pointer. */
export function Message_People() {
  const [rating, setRating] = React.useState<"good" | "bad" | undefined>("good")
  return (
    <MessageGroup className="max-w-lg">
      <Message>
        <MessageAvatar>
          <Avatar color={tomasz.color}>
            <AvatarFallback>{tomasz.initials}</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>{tomasz.name}</MessageHeader>
          <Bubble variant="muted">
            <BubbleContent>The chain is worn past the mark. Shall I change the cassette too?</BubbleContent>
          </Bubble>
          <MessageFooter>09:40</MessageFooter>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageAvatar>
          <Avatar color={ines.color} aria-label={ines.name}>
            <AvatarFallback>{ines.initials}</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble align="end">
            <BubbleContent>Yes, they agreed to both.</BubbleContent>
          </Bubble>
          <MessageFooter>09:42, read</MessageFooter>
        </MessageContent>
      </Message>
      <Message>
        <MessageContent>
          <Text>I added a cassette to the order. The new total is €306.</Text>
          <MessageActions always aria-label="This answer">
            <MessageAction label="Copy">
              <Icon icon={Copy01Icon} />
            </MessageAction>
            <MessageAction
              label="Good answer"
              pressed={rating === "good"}
              onClick={() => setRating(rating === "good" ? undefined : "good")}
            >
              <Icon icon={ThumbsUpIcon} />
            </MessageAction>
            <MessageAction
              label="Bad answer"
              pressed={rating === "bad"}
              onClick={() => setRating(rating === "bad" ? undefined : "bad")}
            >
              <Icon icon={ThumbsDownIcon} />
            </MessageAction>
            <MessageAction label="Try again">
              <Icon icon={ArrowReloadHorizontalIcon} />
            </MessageAction>
          </MessageActions>
        </MessageContent>
      </Message>
    </MessageGroup>
  )
}

/** Several in a row, and answers without words. The reaction sits on the edge of the bubble. */
export function Bubble_Reactions() {
  return (
    <BubbleGroup className="max-w-sm">
      <Bubble variant="muted">
        <BubbleContent>All 14 school bikes are done.</BubbleContent>
      </Bubble>
      <Bubble variant="muted">
        <BubbleContent>The van can come tomorrow at eight.</BubbleContent>
        <BubbleReactions aria-label="Reactions">
          <span role="img" aria-label="Thumbs up, two people">
            👍 2
          </span>
        </BubbleReactions>
      </Bubble>
    </BubbleGroup>
  )
}

/** With an icon. For things that happened in between, not for messages. */
export function Marker_Events() {
  return (
    <div className="flex max-w-xl flex-col gap-3">
      <Marker>
        <MarkerIcon>
          <Icon icon={UserAdd01Icon} />
        </MarkerIcon>
        <MarkerContent>
          Priya joined from <a href="#Marker">the front desk</a>
        </MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerIcon>
          <Icon icon={CheckmarkCircle02Icon} />
        </MarkerIcon>
        <MarkerContent>The order was closed at 16:20</MarkerContent>
      </Marker>
    </div>
  )
}

/** Folded. The outer line sums it up, the steps are one click away. */
export function Trace_Folded() {
  return (
    <Trace className="max-w-md">
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <Icon icon={Package01Icon} />
            </TraceIcon>
            <TraceTitle>Ordered the missing parts</TraceTitle>
            <TraceDescription>3 steps</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <TraceLine>
            <TraceTitle>Compared two suppliers</TraceTitle>
          </TraceLine>
          <TraceLine>
            <TraceTitle>Sent the order</TraceTitle>
            <TraceDescription>€84</TraceDescription>
          </TraceLine>
          <TraceLine status="pending">
            <TraceTitle>Add them to the stock</TraceTitle>
          </TraceLine>
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine status="error">
            <TraceTitle>Could not reach the supplier</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <TraceLine status="error">
            <TraceDescription>No answer after 30 seconds</TraceDescription>
          </TraceLine>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}

/** One that opens. The whole tile is the button, so there is nothing small to hit. */
export function Attachment_Open() {
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <Attachment orientation="vertical">
        <AttachmentMedia>
          <Hills seed={2} />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Front wheel.jpg</AttachmentTitle>
          <AttachmentDescription>1.2 MB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentTrigger aria-label="Open Front wheel.jpg" onClick={() => setOpen(true)} />
      </Attachment>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Front wheel.jpg</DialogTitle>
            <DialogDescription>Taken on Thursday</DialogDescription>
          </DialogHeader>
          <Hills seed={2} className="aspect-video h-auto rounded-lg" />
        </DialogContent>
      </Dialog>
    </>
  )
}

/** Four looks. Quiet on a page, dashed where something can be dropped, filled in a card, one line in a list. */
export function Empty_Looks() {
  return (
    <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-2">
      {(["plain", "dashed", "subtle"] as const).map((variant) => (
        <Empty key={variant} variant={variant}>
          <EmptyHeader>
            <EmptyMedia variant={variant === "plain" ? "plain" : "icon"}>
              <Icon icon={InboxIcon} />
            </EmptyMedia>
            <EmptyTitle>No messages</EmptyTitle>
            <EmptyDescription>Answers from customers land here.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ))}
      <Empty variant="inline" className="self-start">
        <EmptyMedia variant="dot" />
        <EmptyDescription>No parts on this order</EmptyDescription>
        <Button variant="ghost" size="xs">
          <Icon data-icon="inline-start" icon={Add01Icon} />
          Add
        </Button>
      </Empty>
    </div>
  )
}

/** For a first visit. Three tiles spread out and take on colour while the pointer is over them. */
export function Empty_Tiles() {
  return (
    <Empty variant="subtle" className="max-w-lg">
      <EmptyHeader>
        <EmptyTiles
          left={<Icon icon={Calendar03Icon} />}
          center={<Icon icon={Wrench01Icon} />}
          right={<Icon icon={Invoice01Icon} />}
        />
        <EmptyTitle>Plan your first week</EmptyTitle>
        <EmptyDescription>Orders, hours and invoices come together here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Add an order</Button>
      </EmptyContent>
    </Empty>
  )
}

/** In a sentence. As high as the words around it. */
export function Spinner_Inline() {
  return (
    <Text>
      <InlineSpinner /> Sending 14 invoices. You can leave this page.
    </Text>
  )
}

/** Only the picture. It needs a control or a word beside it that says the same. */
export function Effort_Picture() {
  return (
    <div className="flex flex-wrap gap-6">
      {["Quick", "Careful", "Thorough"].map((name, i) => (
        <div key={name} className="flex flex-col items-center gap-2">
          <EffortMatrix level={i + 1} levels={3} className="h-16 w-40" />
          <Text size="xs" tone="muted">
            {name}
          </Text>
        </div>
      ))}
    </div>
  )
}

/** Three layouts. Text keeps to a readable width, a list uses all of it, a table fills the page and scrolls inside. */
export function Page_Layouts() {
  const lines = (count: number) =>
    Array.from({ length: count }, (_, i) => (
      <Text key={i}>
        {i + 1}. Check the brakes, the lights and the bolts before the bike leaves the stand, and write down what you
        find.
      </Text>
    ))
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="flex h-80 overflow-hidden rounded-xl border">
        <Page>
          <PageHeader
            actions={
              <>
                <PageSaveStatus status="saving" />
                <PageShare />
              </>
            }
          >
            <PageHeaderTitle>Handbook</PageHeaderTitle>
          </PageHeader>
          <PageBody layout="centered" className="pb-10">
            <PageTitle size="lead" description="What every bike gets, before anything else.">
              The first ten minutes
            </PageTitle>
            {lines(4)}
          </PageBody>
        </Page>
      </div>
      <div className="flex h-80 overflow-hidden rounded-xl border">
        <Page>
          <PageHeader actions={<PageSaveStatus status="error" />}>
            <PageHeaderTitle>Stock</PageHeaderTitle>
          </PageHeader>
          <PageBody layout="bounded">
            <PageTitle
              description="Counted on Monday"
              actions={
                <Button size="sm" variant="outline">
                  Count again
                </Button>
              }
            >
              Harbour Street
            </PageTitle>
            <div
              role="region"
              aria-label="Lines"
              tabIndex={0}
              className="overflow-y-auto rounded-lg border border-border p-3"
            >
              {lines(8)}
            </div>
          </PageBody>
        </Page>
      </div>
    </div>
  )
}

/** On a photo. Frosted glass, so it can be read on any picture. */
export function SiteCards_Labels() {
  return (
    <SiteSection>
      <div className="relative h-64 overflow-hidden rounded-4xl">
        <Hills mood="dusk" seed={8} />
        <div className="absolute start-4 bottom-4 flex gap-2">
          <SiteMediaLabel>Open until six</SiteMediaLabel>
          <SiteMediaLabel className="gap-1.5">
            <Icon icon={Location01Icon} className="size-4" />
            Mill Lane
          </SiteMediaLabel>
        </div>
      </div>
    </SiteSection>
  )
}
