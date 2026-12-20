import * as React from "react"
import {
  Calendar03Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  File01Icon,
  Package01Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Chip, ChipLabel, ChipOpenLink, ChipRemove, ChipStack, ChipTile } from "@/components/ui/chip"
import { Count } from "@/components/ui/count"
import { Dot } from "@/components/ui/dot"
import { Icon } from "@/components/ui/icon"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Mention, MentionLabel } from "@/components/ui/mention"
import { StageRing } from "@/components/ui/stage-ring"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { orders, people, stages, steps } from "@/components/samples/data"
import { Hills } from "@/components/samples/hills"
import { hues } from "@/lib/tokens"

/** Variants. Grey says what something is. Colour says how it is doing. */
export function Badge_Variants() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="solid">New</Badge>
      <Badge>Draft</Badge>
      <Badge variant="outline">Internal</Badge>
      <Badge variant="success">Ready</Badge>
      <Badge variant="warning">Due today</Badge>
      <Badge variant="destructive">Overdue</Badge>
      <Badge>
        <Icon data-icon="inline-start" icon={Clock01Icon} />2 h left
      </Badge>
    </div>
  )
}

/** Hues. All 18, tuned for both themes. Pick them by what a value means and keep the mapping. */
export function Badge_Hues() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {hues.map((hue) => (
        <Badge key={hue} color={hue}>
          {hue}
        </Badge>
      ))}
    </div>
  )
}

/**
 * Values. A pill is a value you can open, change or remove: a status, a person, a customer, a date, a part. What is only
 * read is a badge or plain text.
 */
export function Chip_Values() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Chip color="amber" render={<button type="button" />}>
        <StageRing value={1} color="amber" />
        <ChipLabel>In progress</ChipLabel>
      </Chip>
      <Chip render={<button type="button" />}>
        <Avatar data-icon="inline-start" size="xs" color={people[1].color}>
          <AvatarFallback>{people[1].initials}</AvatarFallback>
        </Avatar>
        <ChipLabel>{people[1].name}</ChipLabel>
      </Chip>
      <Chip>
        <ChipTile color="violet">H</ChipTile>
        <ChipLabel>Halden Couriers</ChipLabel>
        <ChipOpenLink href="#Chip" aria-label="Open Halden Couriers" />
      </Chip>
      <Chip render={<button type="button" />}>
        <Icon data-icon="inline-start" icon={Calendar03Icon} />
        <ChipLabel>Tomorrow</ChipLabel>
      </Chip>
      <Chip>
        <Icon data-icon="inline-start" icon={Package01Icon} />
        <ChipLabel>11 speed chain</ChipLabel>
        <ChipRemove aria-label="Remove 11 speed chain" />
      </Chip>
    </div>
  )
}

/**
 * Looks and sizes. The soft ground is the one to take. A thin line is for a place that is still empty, the darker ground
 * for a grey page, and the blue one for the filter that is on.
 */
export function Chip_Looks() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Chip render={<button type="button" />}>Workshop</Chip>
        <Chip variant="outline" render={<button type="button" />}>
          Add a label
        </Chip>
        <Chip variant="secondary" render={<button type="button" />}>
          Harbour Street
        </Chip>
        <Chip variant="ghost" render={<button type="button" />}>
          Nobody
        </Chip>
        <Chip variant="solid" render={<button type="button" />}>
          Mine
        </Chip>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {(["sm", "default", "md", "lg"] as const).map((size) => (
          <Chip key={size} size={size} color="violet" render={<button type="button" />}>
            <StageRing value={2} color="violet" />
            <ChipLabel>Test ride</ChipLabel>
          </Chip>
        ))}
      </div>
    </div>
  )
}

/** Compact. Where there is little room only the picture stays, and the pointer brings up the words. */
export function Chip_Compact() {
  const { person } = orders[0]
  const stage = stages[orders[0].stage]
  return (
    <div className="flex flex-col gap-2">
      {[false, true].map((compact) => (
        <div key={String(compact)} className="flex items-center gap-1.5">
          <Chip color={stage.color} compact={compact}>
            <StageRing value={stage.at} color={stage.color} />
            <ChipLabel>{stage.label}</ChipLabel>
          </Chip>
          <Chip compact={compact}>
            <Avatar data-icon="inline-start" size="xs" color={person.color}>
              <AvatarFallback>{person.initials}</AvatarFallback>
            </Avatar>
            <ChipLabel>{person.name}</ChipLabel>
          </Chip>
          <Chip compact={compact}>
            <ChipTile color="violet">H</ChipTile>
            <ChipLabel>Halden Couriers</ChipLabel>
          </Chip>
          <Chip compact={compact}>
            <Icon data-icon="inline-start" icon={Package01Icon} />
            <ChipLabel>11 speed chain</ChipLabel>
          </Chip>
        </div>
      ))}
    </div>
  )
}

/** Opens and goes. Only the words are the link, so the chip has room for a button of its own. */
export function Chip_Link() {
  const [names, setNames] = React.useState(["Halden Couriers", "Riverside School"])
  return (
    <div className="flex flex-wrap items-center gap-2">
      {names.map((name) => (
        <Chip key={name}>
          <ChipTile color="violet">{name[0]}</ChipTile>
          <ChipLabel render={<a href="#Chip" />}>{name}</ChipLabel>
          <ChipRemove aria-label={`Remove ${name}`} onClick={() => setNames(names.filter((other) => other !== name))} />
        </Chip>
      ))}
      <Chip variant="ghost">
        <ChipLabel render={<a href="#Chip" />}>Mara Ellison</ChipLabel>
      </Chip>
    </div>
  )
}

/** Many. The rest folds into a number, so a cell never grows a second line. */
export function Chip_Stack() {
  return (
    <ChipStack max={2}>
      <Chip>Brakes</Chip>
      <Chip>Wheels</Chip>
      <Chip>Drivetrain</Chip>
      <Chip>Fork</Chip>
    </ChipStack>
  )
}

/** Numbers. Next to a tab, on a button, at the end of a menu row. */
export function Count_Sizes() {
  return (
    <div className="flex items-center gap-4">
      <Count value={4} />
      <Count value={12} size="sm" />
      <Count value={3} variant="default" />
      <Count value={128} max={99} variant="secondary" />
    </div>
  )
}

/** Status dots. Always next to a word, never alone: colour is not a label. */
export function Dot_Status() {
  return (
    <div className="flex items-center gap-4 text-sm">
      <span className="flex items-center gap-1.5">
        <Dot color="emerald" /> On time
      </span>
      <span className="flex items-center gap-1.5">
        <Dot color="amber" /> At risk
      </span>
      <span className="flex items-center gap-1.5">
        <Dot color="red" /> Late
      </span>
    </div>
  )
}

/** Steps of a piece of work. Dotted while it waits, a ring that closes while it runs, a tick when it is done. */
export function StageRing_Steps() {
  return (
    <div className="flex flex-wrap items-center gap-5 text-sm">
      {steps.map((step) => (
        <span key={step} className="flex items-center gap-1.5">
          <StageRing value={stages[step].at} color={stages[step].color} /> {stages[step].label}
        </span>
      ))}
    </div>
  )
}

/** More steps and sizes. Say how many there are with `max`. Alone, the ring needs a `label`. */
export function StageRing_More() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      {[0, 1, 2, 3, 4, 5, 6].map((value) => (
        <StageRing key={value} value={value} max={6} color="violet" label={`${value} of 6 steps done`} />
      ))}
      <StageRing value={2} max={3} color="emerald" label="2 of 3 checks passed" className="size-5" />
    </div>
  )
}

/** Keys. In menus, tooltips and help text. */
export function Kbd_Keys() {
  return (
    <div className="flex items-center gap-4 text-sm text-muted-foreground">
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
      <span>
        Press <Kbd>Esc</Kbd> to close
      </span>
    </div>
  )
}

/** Sizes and shapes. Round for people, square for companies and things. */
export function Avatar_Sizes() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {(["xs", "sm", "default", "lg", "xl"] as const).map((size, i) => (
        <Avatar key={size} size={size} color={people[i].color} aria-label={people[i].name}>
          <AvatarFallback>{people[i].initials}</AvatarFallback>
        </Avatar>
      ))}
      <Avatar aria-label="Gesa Roth">
        <AvatarFallback>GR</AvatarFallback>
        <AvatarBadge />
      </Avatar>
      <Avatar shape="square" color="violet" aria-label="Halden Couriers">
        <AvatarFallback>H</AvatarFallback>
      </Avatar>
      <Avatar shape="square" size="lg" aria-label="The workshop">
        <AvatarFallback>
          <Icon icon={Wrench01Icon} />
        </AvatarFallback>
      </Avatar>
    </div>
  )
}

/** Groups. They overlap less the smaller they are, and the rest becomes a number. With `interactive` they rise under the pointer. */
export function Avatar_Group() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <AvatarGroup interactive max={3}>
        {people.map((person) => (
          <Tooltip key={person.id}>
            <TooltipTrigger render={<button type="button" className="rounded-full focus-glow" />}>
              <Avatar color={person.color} aria-label={person.name}>
                <AvatarFallback>{person.initials}</AvatarFallback>
              </Avatar>
            </TooltipTrigger>
            <TooltipContent>{person.name}</TooltipContent>
          </Tooltip>
        ))}
      </AvatarGroup>
      {(["sm", "xs"] as const).map((size) => (
        <AvatarGroup key={size} max={3}>
          {people.map((person) => (
            <Avatar key={person.id} size={size} color={person.color} aria-label={person.name}>
              <AvatarFallback>{person.initials}</AvatarFallback>
            </Avatar>
          ))}
        </AvatarGroup>
      ))}
      <AvatarGroup>
        {people.slice(0, 2).map((person) => (
          <Avatar key={person.id} color={person.color} aria-label={person.name}>
            <AvatarFallback>{person.initials}</AvatarFallback>
          </Avatar>
        ))}
        <AvatarGroupCount>+12</AvatarGroupCount>
      </AvatarGroup>
    </div>
  )
}

/** On a picture. `clip` cuts the gaps out, so they show what lies behind. */
export function Avatar_Clipped() {
  return (
    <div className="relative w-full max-w-sm overflow-hidden rounded-2xl">
      <Hills seed={4} />
      <AvatarGroup edge="clip" className="absolute start-3 bottom-3">
        {people.slice(0, 4).map((person) => (
          <Avatar key={person.id} color={person.color} aria-label={person.name}>
            <AvatarFallback>{person.initials}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
    </div>
  )
}

/** Kinds. Plain, quiet, for the person who should read it, and a file. */
export function Mention_Kinds() {
  return (
    <p className="max-w-md text-sm leading-7">
      <Mention variant="interactive" render={<button type="button" />}>
        <MentionLabel>@Priya</MentionLabel>
      </Mention>{" "}
      the plan for{" "}
      <Mention render={<a href="#Mention" />}>
        <Icon data-icon="inline-start" icon={CheckmarkCircle02Icon} />
        <MentionLabel>WO-1041</MentionLabel>
      </Mention>{" "}
      is in{" "}
      <Mention variant="attachment" render={<button type="button" />}>
        <Icon data-icon="inline-start" icon={File01Icon} />
        <MentionLabel>Checklist.pdf</MentionLabel>
      </Mention>
      , as agreed in{" "}
      <Mention variant="muted">
        <MentionLabel>the meeting on Monday</MentionLabel>
      </Mention>
      .
    </p>
  )
}

/** In a sentence. A person, a record or a setting that the text points to. */
export function Mention_Inline() {
  return (
    <p className="max-w-md text-sm leading-6">
      <Mention>
        <MentionLabel>@Amara</MentionLabel>
      </Mention>{" "}
      can you check{" "}
      <Mention>
        <Icon icon={CheckmarkCircle02Icon} />
        <MentionLabel>WO-1041</MentionLabel>
      </Mention>{" "}
      before the customer arrives?
    </p>
  )
}
