import * as React from "react"
import {
  Add01Icon,
  ArrowDown01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Calendar03Icon,
  Copy01Icon,
  Delete02Icon,
  Download04Icon,
  FilterHorizontalIcon,
  GridViewIcon,
  LeftToRightListBulletIcon,
  MoreHorizontalIcon,
  PencilEdit02Icon,
  PinIcon,
  Search01Icon,
  Settings01Icon,
  TextBoldIcon,
  TextItalicIcon,
  TextUnderlineIcon,
} from "@hugeicons/core-free-icons"

import {
  ActionBar,
  ActionBarButton,
  ActionBarGroup,
  ActionBarLayer,
  ActionBarSelection,
  ActionBarSeparator,
} from "@/components/ui/action-bar"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"
import { Icon } from "@/components/ui/icon"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Link } from "@/components/ui/link"
import { Segment, SegmentItem } from "@/components/ui/segment"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

/** Variants. One default button per view. The others step back so the eye finds it. */
export function Button_Variants() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button>Save order</Button>
      <Button variant="outline">Duplicate</Button>
      <Button variant="secondary">Assign</Button>
      <Button variant="subtle">Preview</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="muted">Skip</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="link">Read more</Button>
    </div>
  )
}

/** Sizes. 16, 20, 24, 28, 32, 36 and 44 pixels high. 32 is the default, 28 fits toolbars. */
export function Button_Sizes() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="3xs" variant="outline">
        3xs
      </Button>
      <Button size="xs" variant="outline">
        Extra small
      </Button>
      <Button size="sm" variant="outline">
        Small
      </Button>
      <Button variant="outline">Default</Button>
      <Button size="lg" variant="outline">
        Large
      </Button>
      <Button size="xl" variant="outline">
        Extra large
      </Button>
    </div>
  )
}

/** With icons. Mark the icon with `data-icon` and the padding on that side tightens by itself. */
export function Button_Icons() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button>
        <Icon data-icon="inline-start" icon={Add01Icon} />
        New order
      </Button>
      <Button variant="outline">
        This week
        <Icon data-icon="inline-end" icon={ArrowDown01Icon} />
      </Button>
      <Button variant="outline" size="icon" aria-label="Filter">
        <Icon icon={FilterHorizontalIcon} />
      </Button>
      <Button variant="muted" size="icon-sm" aria-label="More">
        <Icon icon={MoreHorizontalIcon} />
      </Button>
      <Button variant="ghost">
        Search
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Button>
    </div>
  )
}

/**
 * As a link. It looks like a button and stays a link: people can open it in a new tab, and screen readers say where they
 * are going. The link of a router works the same way.
 */
export function Button_Link() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button render={<a href="/docs" />}>Read the documentation</Button>
      <Button variant="outline" render={<a href="/docs/components" />}>
        All components
        <Icon flip data-icon="inline-end" icon={ArrowRight01Icon} />
      </Button>
    </div>
  )
}

/** Colour. Any of the 18 hues, filled, tinted or outlined. Keep it for meaning, not decoration. */
export function Button_Colour() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button color="emerald">Mark ready</Button>
      <Button color="orange">Call back</Button>
      <Button color="violet" variant="secondary">
        Suggest
      </Button>
      <Button color="rose" variant="secondary">
        Flag
      </Button>
      <Button color="amber" variant="outline">
        Remind
      </Button>
    </div>
  )
}

/**
 * States. While loading, the icon turns into a spinner, so the button keeps its width. One without an icon gets the
 * spinner in front. Neither can be pressed twice.
 */
export function Button_States() {
  const [busy, setBusy] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        loading={busy}
        onClick={() => {
          setBusy(true)
          setTimeout(() => setBusy(false), 1600)
        }}
      >
        <Icon icon={Download04Icon} data-icon="inline-start" />
        Press me
      </Button>
      <Button variant="outline" loading>
        Saving
      </Button>
      <Button disabled>Disabled</Button>
    </div>
  )
}

/** Split button. The main action on the left, its relatives behind the chevron. */
export function ButtonGroup_Split() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ButtonGroup>
        <Button variant="outline" size="xs">
          New
        </Button>
        <Button variant="outline" size="icon-xs" aria-label="More ways to create">
          <Icon icon={ArrowDown01Icon} />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline" size="icon" aria-label="Previous week">
          <Icon flip icon={ArrowLeft01Icon} />
        </Button>
        <Button variant="outline">Week 38</Button>
        <Button variant="outline" size="icon" aria-label="Next week">
          <Icon flip icon={ArrowRight01Icon} />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <ButtonGroupText>Order</ButtonGroupText>
        <Button variant="outline">
          <Icon data-icon="inline-start" icon={Copy01Icon} />
          WO-1042
        </Button>
      </ButtonGroup>
    </div>
  )
}

/** On and off. A toggle keeps its state; a button does not. */
export function Toggle_States() {
  return (
    <div className="flex items-center gap-2">
      <Toggle aria-label="Pin" defaultPressed>
        <Icon icon={PinIcon} />
      </Toggle>
      <Toggle aria-label="Bold">
        <Icon icon={TextBoldIcon} />
      </Toggle>
      <Toggle variant="outline">Show done</Toggle>
    </div>
  )
}

/** Groups. Several on at once, or one at a time. */
export function ToggleGroup_Modes() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ToggleGroup multiple defaultValue={["bold"]}>
        <ToggleGroupItem value="bold" aria-label="Bold">
          <Icon icon={TextBoldIcon} />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic">
          <Icon icon={TextItalicIcon} />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="Underline">
          <Icon icon={TextUnderlineIcon} />
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup variant="outline" defaultValue={["list"]}>
        <ToggleGroupItem value="list" aria-label="List">
          <Icon flip icon={LeftToRightListBulletIcon} />
        </ToggleGroupItem>
        <ToggleGroupItem value="board" aria-label="Board">
          <Icon icon={GridViewIcon} />
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}

/** Sizes. 24, 28, 32, 36 and 40px, the heights of the buttons and fields next to it. */
export function Segment_Sizes() {
  return (
    <div className="flex flex-col items-start gap-3">
      {(["xs", "sm", "default", "lg", "xl"] as const).map((size) => (
        <Segment key={size} size={size} defaultValue="week" aria-label={`Range, ${size}`}>
          <SegmentItem value="day">Day</SegmentItem>
          <SegmentItem value="week">Week</SegmentItem>
          <SegmentItem value="month">Month</SegmentItem>
        </Segment>
      ))}
    </div>
  )
}

/**
 * Shapes. With thin lines between short words, upright for a narrow strip, and with the accent when the icon switches
 * something on.
 */
export function Segment_Shapes() {
  const views = [
    { value: "list", icon: LeftToRightListBulletIcon, flip: true },
    { value: "grid", icon: GridViewIcon, flip: false },
    { value: "settings", icon: Settings01Icon, flip: false },
  ]
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Segment separators defaultValue="day" aria-label="Range, with lines">
        <SegmentItem value="day">Day</SegmentItem>
        <SegmentItem value="week">Week</SegmentItem>
        <SegmentItem value="month">Month</SegmentItem>
      </Segment>
      <Segment variant="outline" orientation="vertical" defaultValue="list" aria-label="View, upright">
        {views.map((view) => (
          <SegmentItem key={view.value} value={view.value} aria-label={view.value}>
            <Icon flip={view.flip} icon={view.icon} />
          </SegmentItem>
        ))}
      </Segment>
      <Segment variant="outline" size="sm" tone="interactive" defaultValue="grid" aria-label="View, with the accent">
        {views.map((view) => (
          <SegmentItem key={view.value} value={view.value} aria-label={view.value}>
            <Icon flip={view.flip} icon={view.icon} />
          </SegmentItem>
        ))}
      </Segment>
    </div>
  )
}

/** A setting with few answers. The raised choice slides to where people click. Words on a soft track, icons in a frame. */
export function Segment_Choices() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Segment defaultValue="day" aria-label="Range">
        <SegmentItem value="day">Day</SegmentItem>
        <SegmentItem value="week">Week</SegmentItem>
        <SegmentItem value="month">Month</SegmentItem>
      </Segment>
      <Segment size="xs" defaultValue="all" aria-label="Filter">
        <SegmentItem value="all">All</SegmentItem>
        <SegmentItem value="waiting">Waiting</SegmentItem>
        <SegmentItem value="ready">Ready</SegmentItem>
      </Segment>
      <Segment variant="outline" defaultValue="list" aria-label="View">
        <SegmentItem value="list" aria-label="List">
          <Icon flip icon={LeftToRightListBulletIcon} />
        </SegmentItem>
        <SegmentItem value="grid" aria-label="Grid">
          <Icon icon={GridViewIcon} />
        </SegmentItem>
      </Segment>
    </div>
  )
}

/** An icon and a word. The icon is found faster, the word leaves no doubt. Write the word right behind the icon. */
export function Segment_Icons() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Segment defaultValue="list" aria-label="View, with icons and words">
        <SegmentItem value="list">
          <Icon flip icon={LeftToRightListBulletIcon} /> List
        </SegmentItem>
        <SegmentItem value="grid">
          <Icon icon={GridViewIcon} /> Grid
        </SegmentItem>
      </Segment>
      <Segment variant="outline" size="sm" defaultValue="grid" aria-label="View, small, with icons and words">
        <SegmentItem value="list">
          <Icon flip icon={LeftToRightListBulletIcon} /> List
        </SegmentItem>
        <SegmentItem value="grid">
          <Icon icon={GridViewIcon} /> Grid
        </SegmentItem>
      </Segment>
    </div>
  )
}

/** In text and on its own. Links inside a sentence are underlined; standing alone they need not be. */
export function Link_Uses() {
  return (
    <div className="flex flex-col gap-3 text-sm">
      <p>
        The order follows the <Link href="#Link">service checklist</Link> and the rates of this year.
      </p>
      <Link href="#Link" variant="muted">
        See all 24 orders
      </Link>
    </div>
  )
}

/** For a selection. It floats at the bottom of a page and leaves when nothing is selected. */
export function ActionBar_Selection() {
  const [open, setOpen] = React.useState(true)
  return (
    <div className="relative flex h-18 items-center justify-center">
      {!open && (
        <Button variant="outline" onClick={() => setOpen(true)}>
          Select 3 orders
        </Button>
      )}
      <ActionBarLayer>
        <ActionBar label="Selected orders" open={open}>
          <ActionBarSelection count={3} onClear={() => setOpen(false)} />
          <ActionBarSeparator />
          <ActionBarGroup>
            <Button variant="ghost" size="icon" aria-label="Edit">
              <Icon icon={PencilEdit02Icon} />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Move the date">
              <Icon icon={Calendar03Icon} />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Download">
              <Icon icon={Download04Icon} />
            </Button>
          </ActionBarGroup>
          <ActionBarSeparator />
          <Button variant="ghost" size="icon" aria-label="Delete">
            <Icon icon={Delete02Icon} />
          </Button>
        </ActionBar>
      </ActionBarLayer>
    </div>
  )
}

/** With labels. They disappear one by one when the bar gets narrow. */
export function ActionBar_Labels() {
  return (
    <div className="@container flex justify-center">
      <ActionBar label="Canvas tools">
        <ActionBarButton icon={<Icon icon={Search01Icon} />}>Find</ActionBarButton>
        <ActionBarButton icon={<Icon icon={Add01Icon} />}>Add a step</ActionBarButton>
        <ActionBarButton icon={<Icon icon={Download04Icon} />}>Export</ActionBarButton>
      </ActionBar>
    </div>
  )
}
