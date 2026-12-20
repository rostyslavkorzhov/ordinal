import * as React from "react"
import {
  ArrowRight01Icon,
  Calendar03Icon,
  MoreHorizontalIcon,
  Package01Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardActions,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardIcon,
  CardSection,
  CardSuggestion,
  CardTagline,
  CardTitle,
} from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Icon } from "@/components/ui/icon"
import { Grip, ResizeGrip } from "@/components/ui/grip"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { orders } from "@/components/samples/data"

/** Anatomy. Header, content and an optional footer, 16px apart. */
export function Card_Anatomy() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Full service</CardTitle>
        <CardDescription>Cleaned, set and checked in one day.</CardDescription>
        <CardActions>
          <Button variant="muted" size="icon-sm" aria-label="More">
            <Icon icon={MoreHorizontalIcon} />
          </Button>
        </CardActions>
      </CardHeader>
      <CardContent className="text-muted-foreground">
        About 3.5 hours at the bench. Parts are billed as used.
      </CardContent>
      <CardFooter className="justify-between">
        <span className="text-muted-foreground">€89</span>
        <Button size="sm">Book</Button>
      </CardFooter>
    </Card>
  )
}

/** Variants. A thin line first. A shadow is only for what floats. */
export function Card_Variants() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {(["default", "subtle", "outline", "dashed", "floating"] as const).map((variant) => (
        <Card key={variant} variant={variant} size="sm">
          <CardContent className="py-4 text-center text-muted-foreground">{variant}</CardContent>
        </Card>
      ))}
    </div>
  )
}

/** Suggestion. Something the system noticed, with the answers as buttons. */
export function Card_Suggestion() {
  return (
    <CardSuggestion
      className="max-w-md"
      icon={
        <CardIcon>
          <Icon icon={Package01Icon} />
        </CardIcon>
      }
      title="Order 12 chains"
      tagline="Stock runs out on Thursday"
      description="Nine open orders need an 11 speed chain and three are left."
    >
      <Button size="sm" variant="outline">
        Not now
      </Button>
      <Button size="sm">Order</Button>
    </CardSuggestion>
  )
}

/** Sections. Parts of a card that fold, for the facts of a record. The arrow can also stay in front of the title. */
export function Card_Section() {
  return (
    <div className="grid w-full items-start gap-4 sm:grid-cols-2">
      {(["end", "start"] as const).map((arrow) => (
        <Card key={arrow}>
          <CardSection title="Work" arrow={arrow}>
            <p className="text-muted-foreground">Clean the drivetrain, set the gears, replace the brake pads.</p>
          </CardSection>
          <CardSection title="Parts" arrow={arrow} defaultOpen={false}>
            <p className="text-muted-foreground">Chain, cassette and two pairs of brake pads.</p>
          </CardSection>
        </Card>
      ))}
    </div>
  )
}

/** With a tagline. For a list of services or modules. */
export function Card_Tagline() {
  return (
    <Card size="sm" interactive className="max-w-xs" tabIndex={0}>
      <CardHeader>
        <CardIcon>
          <Icon icon={Wrench01Icon} />
        </CardIcon>
        <CardTitle>Repairs</CardTitle>
        <CardTagline>Most are ready the same day</CardTagline>
      </CardHeader>
    </Card>
  )
}

/** Folds. Use it for answers people look up, not for steps they must read. */
export function Accordion_Basic() {
  return (
    <Accordion className="max-w-md" defaultValue={["a"]}>
      <AccordionItem value="a">
        <AccordionTrigger>Can I wait for the repair?</AccordionTrigger>
        <AccordionContent>For a puncture, yes. Anything longer gets a time for pickup.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>Do you lend bikes?</AccordionTrigger>
        <AccordionContent>We have four. Ask when you book.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

/** One thing that opens. The content fades and sharpens as it arrives. */
export function Collapsible_Basic() {
  return (
    <Collapsible className="max-w-md text-sm">
      <CollapsibleTrigger className="group flex items-center gap-1.5 text-muted-foreground hover:text-foreground">
        <Icon
          icon={ArrowRight01Icon}
          className="size-4 transition-transform duration-fast group-data-panel-open:rotate-90 rtl:rotate-180"
        />
        3 earlier orders
      </CollapsibleTrigger>
      <CollapsibleContent>
        <ul className="flex flex-col gap-1 ps-5.5 pt-2">
          {orders.slice(3, 6).map((order) => (
            <li key={order.id}>{order.title}</li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  )
}

/** The edge of a panel. The grip shows near the edge. Drag it, use the arrow keys, or double-click to go back. */
export function Grip_Edge() {
  const [width, setWidth] = React.useState(220)
  return (
    <div className="flex h-48 max-w-2xl overflow-hidden rounded-xl border">
      <div className="relative shrink-0 border-e border-border p-4 text-sm" style={{ width }}>
        List
        <ResizeGrip
          aria-label="Width of the list"
          tooltip="Drag to resize"
          value={width}
          min={140}
          max={360}
          resetTo={220}
          onValueChange={setWidth}
          className="absolute inset-y-0 -end-1"
        />
      </div>
      <div className="min-w-0 flex-1 p-4 text-sm text-muted-foreground tabular-nums">{width}px</div>
    </div>
  )
}

/** Sizes. 16, 20, 24 and 32px long, always 4px thick. `move` is for a thing that changes its place. */
export function Grip_Sizes() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      {(["2xs", "xs", "sm", "default"] as const).map((size) => (
        <Grip key={size} size={size} />
      ))}
      {(["2xs", "xs", "sm", "default"] as const).map((size) => (
        <Grip key={size} size={size} orientation="horizontal" intent="move" />
      ))}
    </div>
  )
}

/** Panels. Drag the line, or focus it and use the arrow keys. */
export function Resizable_Panels() {
  return (
    <div className="h-48 max-w-2xl rounded-xl border">
      <ResizablePanelGroup>
        <ResizablePanel defaultSize="35%" minSize="20%" className="p-4 text-sm text-muted-foreground">
          List
        </ResizablePanel>
        <ResizableHandle grip />
        <ResizablePanel defaultSize="65%" className="p-4 text-sm text-muted-foreground">
          Record
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}

/** Scrolls inside a page. The ends fade, so it is clear that there is more. */
export function ScrollArea_Fade() {
  return (
    <ScrollArea hint="fade" className="h-40 w-full max-w-72 rounded-xl border">
      <ul className="flex flex-col gap-2 p-4 text-sm">
        {orders.map((order) => (
          <li key={order.id} className="truncate">
            {order.title}
          </li>
        ))}
      </ul>
    </ScrollArea>
  )
}

/** A thin line. Inset it inside cards so it does not touch the edge. */
export function Separator_Directions() {
  return (
    <div className="flex max-w-sm flex-col gap-3 text-sm">
      <span>Parts</span>
      <Separator />
      <div className="flex h-5 items-center gap-3">
        <span>Ordered</span>
        <Separator orientation="vertical" />
        <span>In stock</span>
      </div>
    </div>
  )
}

/** Sideways. For pictures and cards that are nice to see but not needed. */
export function Carousel_Cards() {
  return (
    <Carousel className="mx-10 max-w-lg" options={{ align: "start" }}>
      <CarouselContent>
        {["Touring", "Cargo", "City", "Gravel", "Children"].map((name) => (
          <CarouselItem key={name} className="basis-1/3">
            <div className="flex h-28 items-end rounded-2xl border border-transparent bg-muted p-3 text-sm font-medium">
              {name}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}

/** Keeps its shape while the width changes. Nothing below it jumps when the picture has loaded. */
export function AspectRatio_Media() {
  return (
    <div className="w-64">
      <AspectRatio
        ratio={16 / 9}
        className="flex items-center justify-center rounded-2xl bg-muted text-muted-foreground"
      >
        <Icon icon={Calendar03Icon} className="size-6" />
      </AspectRatio>
    </div>
  )
}
