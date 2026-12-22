import * as React from "react"
import {
  Add01Icon,
  ArrowDown01Icon,
  ArrowRight01Icon,
  Calendar03Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Copy01Icon,
  CreditCardIcon,
  Delete02Icon,
  Download01Icon,
  File01Icon,
  FilterIcon,
  Flag02Icon,
  Folder01Icon,
  InboxIcon,
  MoreHorizontalIcon,
  Note01Icon,
  Package01Icon,
  PencilEdit02Icon,
  PrinterIcon,
  Search01Icon,
  Settings01Icon,
  Share08Icon,
  Tag01Icon,
  UserAdd01Icon,
  UserMultiple02Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import { ActionBar, ActionBarFold, ActionBarSelection, ActionBarSeparator } from "@/components/ui/action-bar"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@/components/ui/button-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Chip, ChipOverflowCount } from "@/components/ui/chip"
import {
  Combobox,
  ComboboxActions,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxFooter,
  ComboboxFooterItem,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemValue,
  ComboboxLabel,
  ComboboxList,
  ComboboxSearch,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"
import {
  Command,
  CommandEmpty,
  CommandFooter,
  CommandFooterItem,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPreview,
  CommandSeparator,
  CommandStatus,
} from "@/components/ui/command"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldSeparator, FieldTitle } from "@/components/ui/field"
import { Icon, type IconSvgElement } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupTextarea } from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import {
  MenuEmpty,
  MenuItemMark,
  MenuItemText,
  MenuItemValue,
  menuSearchInput,
  MenuSearchRow,
  MenuStatus,
} from "@/components/ui/menu-parts"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar"
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "@/components/ui/native-select"
import { PageBody, PageHeader, PageHeaderTitle } from "@/components/ui/page"
import {
  Popover,
  PopoverBar,
  PopoverBarActions,
  PopoverBarBack,
  PopoverBody,
  PopoverClose,
  PopoverContent,
  PopoverFooter,
  PopoverItem,
  PopoverSubview,
  PopoverSubviewBody,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuIcon,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuToggle,
  SidebarProvider,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsBar, TabsContent, TabsCount, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipTrigger, TruncatedText, TruncationTooltip } from "@/components/ui/tooltip"
import { Text } from "@/components/ui/typography"
import { menuItem, popupSurface } from "@/lib/styles"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"
import { money, orders, people, stages, type Order, type Person, type Stage } from "@/components/samples/data"
import { Face, StageMark } from "@/components/samples/order-pills"

/** Narrow places. What does not fit moves into a menu, so the bar never wraps. Put the most used action first. */
export function ActionBar_Fold() {
  const actions = [
    { label: "Assign", icon: <Icon icon={UserMultiple02Icon} /> },
    { label: "Change date", icon: <Icon icon={Calendar03Icon} /> },
    { label: "Print labels", icon: <Icon icon={PrinterIcon} /> },
    { label: "Export", icon: <Icon icon={Download01Icon} /> },
    { label: "Delete", icon: <Icon icon={Delete02Icon} />, destructive: true },
  ].map((action) => ({ ...action, onSelect: () => {} }))
  return (
    <div className="flex flex-col items-start gap-4">
      {["w-full max-w-2xl", "w-full max-w-sm"].map((width) => (
        <div key={width} className={width}>
          <ActionBar label="Selected orders" className="max-w-full">
            <ActionBarSelection count={3} onClear={() => {}} />
            <ActionBarSeparator />
            <ActionBarFold actions={actions} />
          </ActionBar>
        </div>
      ))}
    </div>
  )
}

/** Text and lines inside a group. A separator is only needed between grey buttons, which have no border. */
export function ButtonGroup_Parts() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ButtonGroup aria-label="Send the offer">
        <Button>Send offer</Button>
        <Button size="icon" aria-label="Other ways to send">
          <Icon icon={ArrowDown01Icon} />
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Keep the offer">
        <Button variant="secondary">Save draft</Button>
        <ButtonGroupSeparator />
        <Button variant="secondary" size="icon" aria-label="Other ways to keep it">
          <Icon icon={ArrowDown01Icon} />
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Zoom">
        <ButtonGroupText>Zoom</ButtonGroupText>
        <Button variant="outline">50%</Button>
        <Button variant="outline">100%</Button>
      </ButtonGroup>
    </div>
  )
}

const portrait = (from: string, to: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><linearGradient id="g" x2="0" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient><path fill="url(#g)" d="M0 0h40v40H0z"/><circle cx="20" cy="16" r="7" fill="#fff" fill-opacity=".85"/><path d="M6 40a14 14 0 0 1 28 0z" fill="#fff" fill-opacity=".85"/></svg>`)}`

/** Pictures and marks. Initials show until the picture is there, and stay when it never comes. */
export function Avatar_Picture() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="lg" aria-label="Ines Moreau">
        <AvatarImage src={portrait("#8fb3ff", "#3a5bd9")} />
        <AvatarFallback>IM</AvatarFallback>
      </Avatar>
      <Avatar size="lg" color="emerald" aria-label="Tomasz Reid, available">
        <AvatarImage src={portrait("#8fd6b4", "#1f8a5b")} />
        <AvatarFallback>TR</AvatarFallback>
        <AvatarBadge />
      </Avatar>
      <Avatar size="lg" color="amber" aria-label="Amara Okafor">
        <AvatarImage src="data:image/png;base64,broken" />
        <AvatarFallback>AO</AvatarFallback>
      </Avatar>
      <Avatar size="lg" shape="square" color="violet" aria-label="Fernhill Cycles">
        <AvatarFallback>F</AvatarFallback>
      </Avatar>
    </div>
  )
}

/** Counting by hand. For when the number of hidden chips comes from somewhere else, such as a server. */
export function Chip_Overflow() {
  return (
    <div className="flex items-center gap-1">
      <Chip>City bike</Chip>
      <Chip>Riverside School</Chip>
      <ChipOverflowCount value={12} />
    </div>
  )
}

const places = [
  { value: "Harbour Street", items: ["Stand 1", "Stand 2", "Wheel bench"] },
  { value: "Mill Lane", items: ["Stand A", "Stand B", "Battery bench"] },
]

/** Groups and a footer. Labels stay above their matches while people type; the footer never scrolls away. */
export function Combobox_Groups() {
  return (
    <Combobox items={places}>
      <ComboboxInput className="w-64" placeholder="Choose a place" aria-label="Place" showClear />
      <ComboboxContent>
        <ComboboxEmpty title="No place by that name" />
        <ComboboxList>
          {(group: (typeof places)[number], index: number) => (
            <React.Fragment key={group.value}>
              {index > 0 && <ComboboxSeparator />}
              <ComboboxGroup items={group.items}>
                <ComboboxLabel>{group.value}</ComboboxLabel>
                <ComboboxCollection>
                  {(place: string) => (
                    <ComboboxItem key={place} value={place}>
                      {place}
                    </ComboboxItem>
                  )}
                </ComboboxCollection>
              </ComboboxGroup>
            </React.Fragment>
          )}
        </ComboboxList>
        <ComboboxFooter>
          <ComboboxFooterItem>
            <Icon icon={Add01Icon} /> Add a place
          </ComboboxFooterItem>
        </ComboboxFooter>
      </ComboboxContent>
    </Combobox>
  )
}

const jobLabels = { urgent: "Urgent", warranty: "Warranty", fleet: "Fleet", school: "School", trade: "Trade-in" }

/** Several answers from a button. Boxes in front, a button to change each label, and one to add another. */
export function Combobox_Labels() {
  const [picked, setPicked] = React.useState(["warranty", "fleet"])
  const names = jobLabels as Record<string, string>
  return (
    <Combobox
      multiple
      items={Object.keys(names)}
      itemToStringLabel={(label) => names[label]}
      value={picked}
      onValueChange={setPicked}
    >
      <ComboboxTrigger className="w-56" aria-label="Labels">
        {picked.length ? picked.map((label) => names[label]).join(", ") : "No label"}
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxSearch placeholder="Find a label" aria-label="Find a label" />
        <ComboboxEmpty title="No such label" />
        <ComboboxList>
          {(label: string) => (
            <ComboboxItem
              key={label}
              value={label}
              indicator="checkbox"
              action={
                <Button variant="ghost" size="icon-xs" aria-label={`Change ${names[label]}`}>
                  <Icon icon={PencilEdit02Icon} />
                </Button>
              }
            >
              {names[label]}
            </ComboboxItem>
          )}
        </ComboboxList>
        <ComboboxFooter>
          <ComboboxFooterItem>
            <Icon icon={Add01Icon} /> Add a label
          </ComboboxFooterItem>
        </ComboboxFooter>
      </ComboboxContent>
    </Combobox>
  )
}

/** What a row can hold. A face or a colour in front, a value at the end. From a small button the list is as wide as its rows. */
export function Combobox_Rows() {
  const [person, setPerson] = React.useState<Person | null>(people[1])
  const [stage, setStage] = React.useState<Stage | null>("progress")
  const open = (count: (order: Order) => boolean) => orders.filter(count).length
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Combobox items={people} itemToStringLabel={(one: Person) => one.name} value={person} onValueChange={setPerson}>
        <ComboboxTrigger variant="pill" aria-label="Mechanic">
          {person && <Face person={person} />}
          {person ? person.name : "Nobody"}
        </ComboboxTrigger>
        <ComboboxContent width="content">
          <ComboboxSearch placeholder="Find a person" aria-label="Find a person" />
          <ComboboxEmpty title="Nobody by that name" />
          <ComboboxList>
            {(one: Person) => (
              <ComboboxItem key={one.id} value={one}>
                <Avatar size="sm" color={one.color} aria-hidden>
                  <AvatarFallback>{one.initials}</AvatarFallback>
                </Avatar>
                <span className="truncate">{one.name}</span>
                <ComboboxItemValue>{open((order) => order.person.id === one.id)}</ComboboxItemValue>
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <Combobox
        items={Object.keys(stages) as Stage[]}
        itemToStringLabel={(one) => stages[one].label}
        value={stage}
        onValueChange={setStage}
      >
        <ComboboxTrigger variant="pill" color={stage ? stages[stage].color : undefined} aria-label="Stage">
          {stage && <StageMark stage={stage} />}
          {stage ? stages[stage].label : "Any stage"}
        </ComboboxTrigger>
        <ComboboxContent width="content">
          <ComboboxSearch placeholder="Find a stage" aria-label="Find a stage" />
          <ComboboxEmpty title="No such stage" />
          <ComboboxList>
            {(one: Stage) => (
              <ComboboxItem key={one} value={one}>
                <StageMark stage={one} />
                {stages[one].label}
                <ComboboxItemValue>{open((order) => order.stage === one)}</ComboboxItemValue>
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

/** All or none. The strip above the list says how many are picked, and takes everything or nothing. */
export function Combobox_All() {
  const names = jobLabels as Record<string, string>
  const all = Object.keys(names)
  const [picked, setPicked] = React.useState(["urgent"])
  return (
    <Combobox multiple items={all} itemToStringLabel={(one) => names[one]} value={picked} onValueChange={setPicked}>
      <ComboboxTrigger className="w-56" aria-label="Labels to show">
        {picked.length === all.length ? "All labels" : picked.map((one) => names[one]).join(", ") || "No label"}
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxSearch placeholder="Find a label" aria-label="Find a label" />
        <ComboboxActions>
          <span role="status" className="ps-2 text-xs text-muted-foreground tabular-nums">
            {picked.length} of {all.length}
          </span>
          <span className="flex gap-0.5">
            <Button variant="ghost" size="xs" disabled={picked.length === all.length} onClick={() => setPicked(all)}>
              All
            </Button>
            <Button variant="ghost" size="xs" disabled={picked.length === 0} onClick={() => setPicked([])}>
              None
            </Button>
          </span>
        </ComboboxActions>
        <ComboboxEmpty title="No such label" />
        <ComboboxList>
          {(one: string) => (
            <ComboboxItem key={one} value={one} indicator="checkbox">
              {names[one]}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

const jobColors: Record<string, Hue> = {
  urgent: "red",
  warranty: "blue",
  fleet: "violet",
  school: "amber",
  trade: "emerald",
}

/** Three heights, for a table, a form and a page of its own. In the list each label looks the way it does in the field. */
export function Combobox_Sizes() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      {(["sm", "default", "lg"] as const).map((size) => (
        <LabelsField key={size} size={size} name={{ sm: "Small", default: "Default", lg: "Large" }[size]} />
      ))}
    </div>
  )
}

function LabelsField({ size, name }: { size: "sm" | "default" | "lg"; name: string }) {
  const anchor = useComboboxAnchor()
  const names = jobLabels as Record<string, string>
  return (
    <Combobox
      multiple
      items={Object.keys(names)}
      itemToStringLabel={(one) => names[one]}
      defaultValue={["urgent", "fleet"]}
    >
      <ComboboxChips ref={anchor} size={size}>
        <ComboboxValue>
          {(value: string[]) => (
            <>
              {value.map((one) => (
                <ComboboxChip key={one} color={jobColors[one]} removeLabel={`Remove ${names[one]}`}>
                  {names[one]}
                </ComboboxChip>
              ))}
              <ComboboxChipsInput aria-label={`Labels, ${name.toLowerCase()}`} />
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty title="No such label" />
        <ComboboxList>
          {(one: string) => (
            <ComboboxItem key={one} value={one}>
              <Chip color={jobColors[one]}>{names[one]}</Chip>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

const stands = places.flatMap((place) => place.items)

/** Heights of the field. 24, 28, 32 and 36px, like the buttons and fields next to it. The arrow and the cross follow. */
export function Combobox_Heights() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      {(["xs", "sm", "default", "lg"] as const).map((size) => (
        <Combobox key={size} items={stands}>
          <ComboboxInput size={size} placeholder="Choose a stand" aria-label={`Stand, ${size}`} showClear />
          <ComboboxContent>
            <ComboboxEmpty title="No stand by that name" />
            <ComboboxList>
              {(stand: string) => (
                <ComboboxItem key={stand} value={stand}>
                  {stand}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      ))}
    </div>
  )
}

/** Parts of a long form. A title without a control heads a few switches; a line with a word splits two ways to go on. */
export function Field_Sections() {
  return (
    <FieldGroup className="max-w-sm">
      <Field>
        <FieldLabel htmlFor="sections-mail">E-mail</FieldLabel>
        <Input id="sections-mail" type="email" placeholder="name@example.com" autoComplete="off" />
      </Field>
      <FieldSeparator>or</FieldSeparator>
      <Field>
        <FieldTitle>Tell me by message</FieldTitle>
        <FieldDescription>Only when something changes.</FieldDescription>
        <div className="flex flex-col gap-2 pt-1">
          {["The bike is ready", "The price changed"].map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <Checkbox id={`sections-${i}`} defaultChecked={i === 0} />
              <Label htmlFor={`sections-${i}`} className="font-normal">
                {label}
              </Label>
            </div>
          ))}
        </div>
      </Field>
    </FieldGroup>
  )
}

/** A longer text with its own tools. The whole frame is one field, and a click anywhere in it starts writing. */
export function InputGroup_Text() {
  return (
    <InputGroup className="max-w-md">
      <InputGroupTextarea placeholder="Write a note for the mechanic…" aria-label="Note" rows={3} />
      <InputGroupAddon align="block-end">
        <InputGroupButton size="icon-xs" aria-label="Attach a file">
          <Icon icon={File01Icon} />
        </InputGroupButton>
        <Text size="xs" tone="muted" className="ms-auto">
          0 of 500
        </Text>
        <InputGroupButton variant="default" size="xs">
          Save
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}

/** With groups. The phone shows its own picker, headings included. */
export function NativeSelect_Groups() {
  return (
    <NativeSelect className="w-56" aria-label="Place" defaultValue="stand-1">
      {places.map((group) => (
        <NativeSelectOptGroup key={group.value} label={group.value}>
          {group.items.map((item) => (
            <NativeSelectOption key={item} value={item.toLowerCase().replaceAll(" ", "-")}>
              {item}
            </NativeSelectOption>
          ))}
        </NativeSelectOptGroup>
      ))}
    </NativeSelect>
  )
}

/** Own words, and questions people may skip. The message appears when someone goes on without an answer. */
export function Questionnaire_Open() {
  return (
    <Questionnaire className="max-w-md" onSubmit={(event) => event.preventDefault()}>
      <QuestionnaireProgress />
      <QuestionnaireItem name="problem" required>
        <QuestionnaireTitle>What is wrong with it?</QuestionnaireTitle>
        <QuestionnaireDescription>One sentence is enough.</QuestionnaireDescription>
        <QuestionnaireInput placeholder="It squeaks when I brake" aria-label="Your answer" />
        <QuestionnaireError>Write a few words, so we know what to look for.</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="wishes" multiple>
        <QuestionnaireTitle>Anything else while it is here?</QuestionnaireTitle>
        <QuestionnaireDescription>Choose as many as you like.</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="wash">Wash it</QuestionnaireChoice>
          <QuestionnaireChoice value="lights">Check the lights</QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )
}

/** With groups. A line separates the one choice that is not like the others. */
export function Select_Groups() {
  return (
    <Select defaultValue="Stand 2">
      <SelectTrigger className="w-56" aria-label="Place">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {places.map((group) => (
          <SelectGroup key={group.value}>
            <SelectLabel>{group.value}</SelectLabel>
            {group.items.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
        <SelectSeparator />
        <SelectItem value="none">No place yet</SelectItem>
      </SelectContent>
    </Select>
  )
}

const pressure = ["Soft", "Comfortable", "Firm", "Hard"]

/** Steps, words and ranges. Dots show where the handle can stop. Screen readers hear the word, not the number. */
export function Slider_Steps() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <Slider
        label="Tyre pressure"
        defaultValue={1}
        max={3}
        steps
        valueText={(value) => pressure[value]}
        marks={pressure.map((label, value) => ({ value, label }))}
      />
      <Slider label="Price from and to" showValue defaultValue={[60, 240]} max={400} step={10} />
      <Slider label="Volume" tone="neutral" defaultValue={40} />
      <Slider label="Locked" defaultValue={70} disabled />
    </div>
  )
}

const questions = [
  {
    tone: "destructive",
    icon: Delete02Icon,
    button: "Delete",
    title: "Delete three orders?",
    text: "Their photos and messages go too. This cannot be undone.",
    action: "Delete orders",
  },
  {
    tone: "warning",
    icon: CreditCardIcon,
    button: "Change price",
    title: "Change an accepted price?",
    text: "Halden Couriers said yes to €248. They will be asked again.",
    action: "Change and ask",
  },
  {
    tone: "success",
    icon: CheckmarkCircle02Icon,
    button: "Hand over",
    title: "Hand the bike over?",
    text: "The order closes and the invoice goes out.",
    action: "Hand over",
  },
] as const

/** Tones. The colour repeats what the words already say. On phones the question comes up from below. */
export function AlertDialog_Tones() {
  return (
    <div className="flex flex-wrap gap-2">
      {questions.map((question) => (
        <AlertDialog key={question.tone}>
          <AlertDialogTrigger render={<Button variant="outline" />}>{question.button}</AlertDialogTrigger>
          <AlertDialogContent size="sm" presentation={question.tone === "success" ? "dialog" : "responsive"}>
            <AlertDialogHeader>
              <AlertDialogMedia tone={question.tone}>
                <Icon icon={question.icon} />
              </AlertDialogMedia>
              <AlertDialogTitle>{question.title}</AlertDialogTitle>
              <AlertDialogDescription>{question.text}</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction variant={question.tone === "destructive" ? "destructive" : "default"}>
                {question.action}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      ))}
    </div>
  )
}

/** Everything a menu can hold. A heading, ticks, one of several, and a second level. */
export function ContextMenu_Choices() {
  const [photos, setPhotos] = React.useState(true)
  const [stage, setStage] = React.useState("progress")
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-28 max-w-md items-center justify-center rounded-2xl border border-dashed border-strong-border text-sm text-muted-foreground">
        Right click, or press and hold
      </ContextMenuTrigger>
      <ContextMenuContent className="w-56">
        <ContextMenuGroup>
          <ContextMenuLabel>WO-1042</ContextMenuLabel>
          <ContextMenuItem>
            <Icon icon={Copy01Icon} /> Duplicate
          </ContextMenuItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger>
              <Icon icon={Tag01Icon} /> Stage
            </ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuRadioGroup value={stage} onValueChange={setStage}>
                <ContextMenuRadioItem value="waiting">Waiting</ContextMenuRadioItem>
                <ContextMenuRadioItem value="progress">In progress</ContextMenuRadioItem>
                <ContextMenuRadioItem value="done">Ready</ContextMenuRadioItem>
              </ContextMenuRadioGroup>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem checked={photos} onCheckedChange={setPhotos}>
          Show photos
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">
          <Icon icon={Delete02Icon} /> Delete
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

/** Ticks and second levels. The same rows as in every other menu. */
export function Menubar_Choices() {
  const [grid, setGrid] = React.useState(true)
  const [zoom, setZoom] = React.useState("100")
  return (
    <Menubar className="w-fit">
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarLabel>Plan</MenubarLabel>
            <MenubarCheckboxItem checked={grid} onCheckedChange={setGrid}>
              Show the grid
            </MenubarCheckboxItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Zoom</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
                <MenubarRadioItem value="50">50%</MenubarRadioItem>
                <MenubarRadioItem value="100">100%</MenubarRadioItem>
                <MenubarRadioItem value="200">200%</MenubarRadioItem>
              </MenubarRadioGroup>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarItem>
            Full screen <MenubarShortcut>⌃⌘F</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Help</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Keyboard shortcuts</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}

/** Several views in one popover. The second one slides over the first. Arrow left or the button goes back. */
export function Popover_Views() {
  const [view, setView] = React.useState<"list" | "person">("list")
  const [person, setPerson] = React.useState(people[1])
  return (
    <Popover onOpenChange={(open) => open && setView("list")}>
      <PopoverTrigger render={<Button variant="outline" />}>
        <Icon data-icon="inline-start" icon={FilterIcon} />
        {person.name}
      </PopoverTrigger>
      <PopoverContent variant="flush" align="start">
        <div className="p-1">
          <PopoverItem onClick={() => setView("person")}>
            <Icon icon={UserMultiple02Icon} /> Mechanic
            <MenuItemValue>{person.name}</MenuItemValue>
            <Icon flip icon={ArrowRight01Icon} />
          </PopoverItem>
          <PopoverItem>
            <Icon icon={Calendar03Icon} /> Due
            <MenuItemValue>This week</MenuItemValue>
          </PopoverItem>
        </div>
        {view === "person" && (
          <PopoverSubview onBack={() => setView("list")}>
            <PopoverBar>
              <PopoverBarBack onClick={() => setView("list")} />
              <PopoverTitle>Mechanic</PopoverTitle>
              <PopoverBarActions>
                <Button variant="ghost" size="xs" onClick={() => setPerson(people[1])}>
                  Reset
                </Button>
              </PopoverBarActions>
            </PopoverBar>
            <PopoverSubviewBody>
              {people.map((one) => (
                <PopoverItem
                  key={one.id}
                  data-current={one === person || undefined}
                  onClick={() => {
                    setPerson(one)
                    setView("list")
                  }}
                >
                  <Avatar size="xs" color={one.color}>
                    <AvatarFallback>{one.initials}</AvatarFallback>
                  </Avatar>
                  {one.name}
                </PopoverItem>
              ))}
            </PopoverSubviewBody>
          </PopoverSubview>
        )}
      </PopoverContent>
    </Popover>
  )
}

/** A task with an end. The middle scrolls, the buttons stay. Closing without saving is always possible. */
export function Popover_Footer() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Choose parts</PopoverTrigger>
      <PopoverContent variant="flush" align="start" className="w-64">
        <PopoverBar>
          <PopoverTitle>Parts on this order</PopoverTitle>
        </PopoverBar>
        <PopoverBody>
          {["Chain, 11 speed", "Cassette 11–34", "Brake pads", "Inner tube 28″", "Grip tape", "Saddle clamp"].map(
            (part, i) => (
              <Label key={part} className="flex h-8 items-center gap-2 rounded-sm px-2 font-normal hover:bg-accent">
                <Checkbox defaultChecked={i < 2} />
                {part}
              </Label>
            )
          )}
        </PopoverBody>
        <PopoverFooter className="mx-0 mb-0 justify-end">
          <PopoverClose render={<Button variant="ghost" size="sm" />}>Cancel</PopoverClose>
          <PopoverClose render={<Button size="sm" />}>Save</PopoverClose>
        </PopoverFooter>
      </PopoverContent>
    </Popover>
  )
}

/** Text without room. It opens only where something is cut off, so nothing is said twice. */
export function Tooltip_Shortened() {
  return (
    <ul className="grid w-full max-w-64 grid-cols-1 gap-2 text-sm">
      {orders.slice(0, 4).map((order) => (
        <li key={order.id} className="flex items-baseline gap-3">
          <TruncatedText className="flex-1">{order.title}</TruncatedText>
          <span className="shrink-0 text-muted-foreground tabular-nums">{money(order.total)}</span>
        </li>
      ))}
    </ul>
  )
}

/** Text on two lines. Name the element that cuts, then anything can be the trigger. */
export function Tooltip_Lines() {
  const text = React.useRef<HTMLSpanElement>(null)
  return (
    <TruncationTooltip targetRef={text} axis="vertical">
      <TooltipTrigger render={<Button variant="outline" className="h-auto max-w-60 justify-start py-2 text-start" />}>
        <Icon icon={Note01Icon} className="mt-0.5 self-start" />
        <span ref={text} className="line-clamp-2 whitespace-normal">
          The customer rides to work every day and needs the bike back by Friday evening, with lights that work.
        </span>
      </TooltipTrigger>
      <TooltipContent className="max-w-64">
        The customer rides to work every day and needs the bike back by Friday evening, with lights that work.
      </TooltipContent>
    </TruncationTooltip>
  )
}

/** On every side. An arrow helps when several small controls stand close together. */
export function Tooltip_Sides() {
  return (
    <div className="flex flex-wrap gap-2">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger render={<Button variant="outline" size="sm" />}>{side}</TooltipTrigger>
          <TooltipContent side={side} arrow>
            Share <Kbd>S</Kbd>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}

/** A list with a preview. The right side follows the highlighted row. A row under the list never scrolls away. */
export function Command_Preview() {
  const [value, setValue] = React.useState(orders[0].id)
  const order = orders.find((one) => one.id === value) ?? orders[0]
  return (
    <Command value={value} onValueChange={setValue} className="w-full max-w-2xl rounded-2xl border">
      <CommandInput placeholder="Find an order…" />
      <div className="flex h-72 min-h-0">
        <CommandList className="max-h-none min-w-0 flex-1">
          <CommandGroup heading="Open">
            {orders.slice(0, 4).map((one) => (
              <CommandItem key={one.id} value={one.id} keywords={[one.title, one.customer]}>
                <Icon icon={Wrench01Icon} />
                <MenuItemText title={one.title} description={one.customer} />
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Ready">
            {orders.slice(5, 7).map((one) => (
              <CommandItem key={one.id} value={one.id} keywords={[one.title, one.customer]}>
                <Icon icon={Wrench01Icon} />
                <MenuItemText title={one.title} description={one.customer} />
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
        <CommandPreview>
          <Text weight="medium">{order.title}</Text>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-xs">
            <dt className="text-muted-foreground">Customer</dt>
            <dd>{order.customer}</dd>
            <dt className="text-muted-foreground">Mechanic</dt>
            <dd>{order.person.name}</dd>
            <dt className="text-muted-foreground">Total</dt>
            <dd>{money(order.total)}</dd>
          </dl>
        </CommandPreview>
      </div>
      <CommandFooter>
        <CommandFooterItem>
          <Icon icon={Add01Icon} /> New order
        </CommandFooterItem>
      </CommandFooter>
    </Command>
  )
}

/** Rows with a button. What was opened last stands first, and the cross takes it off the list. */
export function Command_Recent() {
  const [recent, setRecent] = React.useState(orders.slice(0, 3))
  const search = React.useRef<HTMLInputElement>(null)
  return (
    <Command className="w-full max-w-lg rounded-2xl border">
      <CommandInput ref={search} placeholder="Find an order or a page…" />
      <CommandList>
        <CommandEmpty />
        {recent.length > 0 && (
          <CommandGroup heading="Opened last">
            {recent.map((order) => (
              <CommandItem
                key={order.id}
                value={order.title}
                action={
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    aria-label={`Remove ${order.title}`}
                    onClick={() => {
                      setRecent(recent.filter((one) => one !== order))
                      search.current?.focus()
                    }}
                  >
                    <Icon icon={Cancel01Icon} />
                  </Button>
                }
              >
                <Icon icon={Wrench01Icon} /> {order.title}
              </CommandItem>
            ))}
          </CommandGroup>
        )}
        <CommandGroup heading="Go to">
          <CommandItem>
            <Icon icon={InboxIcon} /> Inbox
          </CommandItem>
          <CommandItem>
            <Icon icon={Calendar03Icon} /> Calendar
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}

/** While it searches, and when it fails. The list keeps its place, so nothing jumps when the results arrive. */
export function Command_Waiting() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {(["loading", "error"] as const).map((state) => (
        <Command key={state} className="rounded-2xl border">
          <CommandInput placeholder="Find an order…" />
          <CommandStatus state={state} onRetry={() => {}} />
        </Command>
      ))}
    </div>
  )
}

const menu = cn(popupSurface, "w-full max-w-64 p-1")

/** Rows. A second line explains, a colour stands for a state, and a quiet value says how it is set now. */
export function MenuParts_Rows() {
  return (
    <div className={cn(menu, "overflow-hidden p-0")}>
      <MenuSearchRow>
        <input aria-label="Search" placeholder="Search…" className={menuSearchInput} />
      </MenuSearchRow>
      <div className="p-1">
        <div className={menuItem}>
          <Icon icon={Share08Icon} />
          <MenuItemText title="Share with the customer" description="They can see the price, not the notes" />
        </div>
        <div className={menuItem}>
          <Icon icon={Calendar03Icon} />
          Due
          <MenuItemValue>18 Sept</MenuItemValue>
        </div>
        <div className={menuItem}>
          <MenuItemMark color="amber" />
          State
          <MenuItemValue>In progress</MenuItemValue>
        </div>
        <div className={menuItem}>
          <MenuItemMark color="red">
            <Icon icon={Flag02Icon} />
          </MenuItemMark>
          Priority
          <MenuItemValue>High</MenuItemValue>
        </div>
      </div>
    </div>
  )
}

/** Instead of rows. Loading, failed, nothing found and nothing there yet, the same in every list that opens. */
export function MenuParts_States() {
  return (
    <div className="grid items-start gap-4 sm:grid-cols-2">
      <div className={menu}>
        <MenuStatus state="loading" />
      </div>
      <div className={menu}>
        <MenuStatus state="error" onRetry={() => {}} />
      </div>
      <div className={menu}>
        <MenuStatus query="Tandem">
          <Button variant="outline" size="xs">
            Create “Tandem”
          </Button>
        </MenuStatus>
      </div>
      <div className={menu}>
        <MenuEmpty title="No saved views" description="Save one from the filter menu." />
      </div>
    </div>
  )
}

/** Rows. 48px with a picture and two lines, 32px for the one thing everybody starts with, 28px for the rest. A list of pages inside a page has 32px. */
export function Sidebar_Rows() {
  return (
    <SidebarProvider shortcut={null} className="min-h-0">
      <div className="grid w-full max-w-xl gap-6 sm:grid-cols-2">
        <SidebarMenu className="rounded-lg bg-sidebar p-2">
          <SidebarMenuItem>
            <SidebarMenuButton size="lg">
              <Avatar size="default" shape="square">
                <AvatarFallback variant="inverse">F</AvatarFallback>
              </Avatar>
              <span className="grid leading-tight">
                <span className="truncate">Fernhill Cycles</span>
                <span className="truncate text-xs font-normal text-muted-foreground">Mill Lane</span>
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton variant="outline">
              <Icon icon={Add01Icon} />
              <span>New order</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <Icon icon={InboxIcon} />
              <span>Inbox</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarMenu>
          {["Business", "People", "Locations"].map((page, i) => (
            <SidebarMenuItem key={page}>
              <SidebarMenuButton surface="panel" active={i === 0}>
                <span>{page}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </div>
    </SidebarProvider>
  )
}

/** Pages in pages. A row opens its page. Under the pointer its icon turns into an arrow that shows what is below. */
export function Sidebar_Pages() {
  const [page, setPage] = React.useState("brakes")
  const [open, setOpen] = React.useState(["handbook"])
  const row = (id: string, name: string, icon: IconSvgElement, depth: number, below?: React.ReactNode) => (
    <SidebarMenuItem>
      <SidebarMenuButton depth={depth} active={page === id} onClick={() => setPage(id)}>
        <SidebarMenuIcon>
          <Icon icon={icon} />
        </SidebarMenuIcon>
        <span>{name}</span>
      </SidebarMenuButton>
      {below && (
        <SidebarMenuToggle
          aria-label={`Pages in ${name}`}
          depth={depth}
          open={open.includes(id)}
          onClick={() => setOpen(open.includes(id) ? open.filter((other) => other !== id) : [...open, id])}
        />
      )}
      {below && open.includes(id) && <SidebarMenuSub depth={depth + 1}>{below}</SidebarMenuSub>}
    </SidebarMenuItem>
  )
  return (
    <SidebarProvider shortcut={null} className="min-h-0">
      <SidebarMenu className="w-64 rounded-lg bg-sidebar p-2">
        {row(
          "handbook",
          "Handbook",
          Folder01Icon,
          0,
          <>
            {row("first", "The first ten minutes", File01Icon, 1)}
            {row(
              "brakes",
              "Brakes",
              File01Icon,
              1,
              <>
                {row("pads", "Pads", File01Icon, 2)}
                {row("cables", "Cables", File01Icon, 2)}
              </>
            )}
          </>
        )}
        {row("prices", "Price lists", Package01Icon, 0)}
      </SidebarMenu>
    </SidebarProvider>
  )
}

/** A workspace. Rows can fold open, carry a button that shows on hover, and end in a footer that stays. */
export function Sidebar_Workspace() {
  const [open, setOpen] = React.useState(true)
  return (
    <div className="h-112 w-full overflow-hidden rounded-3xl border">
      <SidebarProvider shortcut={null} className="h-full min-h-0">
        <Sidebar collapsible="none" label="Workspace example" className="max-sm:hidden">
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <SidebarMenuIcon>
                    <Icon icon={Search01Icon} />
                  </SidebarMenuIcon>
                  <span>Search</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <SidebarMenuIcon>
                    <Icon icon={InboxIcon} />
                  </SidebarMenuIcon>
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Documents</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton aria-expanded={open} onClick={() => setOpen((on) => !on)}>
                    <SidebarMenuIcon>
                      <Icon
                        icon={ArrowRight01Icon}
                        className={cn(
                          "transition-transform duration-fast rtl:rotate-180",
                          open && "rotate-90 rtl:rotate-90"
                        )}
                      />
                    </SidebarMenuIcon>
                    <span>Contracts</span>
                  </SidebarMenuButton>
                  <SidebarMenuAction aria-label="Add to Contracts">
                    <Icon icon={Add01Icon} />
                  </SidebarMenuAction>
                  {open && (
                    <SidebarMenuSub>
                      {["Riverside School", "Halden Couriers"].map((name) => (
                        <SidebarMenuItem key={name}>
                          <SidebarMenuButton depth={1} active={name === "Halden Couriers"}>
                            <span>{name}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenuSub>
                  )}
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <SidebarMenuIcon>
                      <Icon icon={Package01Icon} />
                    </SidebarMenuIcon>
                    <span>Price lists</span>
                  </SidebarMenuButton>
                  <SidebarMenuAction aria-label="More for Price lists">
                    <Icon icon={MoreHorizontalIcon} />
                  </SidebarMenuAction>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
          <SidebarSeparator />
          <SidebarFooter className="pt-2">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <SidebarMenuIcon>
                    <Icon icon={UserAdd01Icon} />
                  </SidebarMenuIcon>
                  <span>Invite people</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <SidebarMenuIcon>
                    <Icon icon={Settings01Icon} />
                  </SidebarMenuIcon>
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <PageHeader>
            <PageHeaderTitle>Halden Couriers</PageHeaderTitle>
          </PageHeader>
          <PageBody>
            <Text tone="muted">The page sits next to the sidebar and takes the rest of the width.</Text>
          </PageBody>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}

/** With numbers and buttons. The tabs scroll when there are too many; what comes after them stays in view. */
export function Tabs_Bar() {
  return (
    <Tabs defaultValue="open" className="w-full max-w-lg">
      <TabsBar
        actions={
          <>
            <Button variant="ghost" size="icon-sm" aria-label="Add a view">
              <Icon icon={Add01Icon} />
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Edit views">
              <Icon icon={PencilEdit02Icon} />
            </Button>
          </>
        }
      >
        <TabsList>
          <TabsTrigger value="open">
            Open <TabsCount>24</TabsCount>
          </TabsTrigger>
          <TabsTrigger value="late">
            Late <TabsCount>3</TabsCount>
          </TabsTrigger>
          <TabsTrigger value="ready">
            Ready <TabsCount>8</TabsCount>
          </TabsTrigger>
        </TabsList>
      </TabsBar>
      <TabsContent value="open">24 orders are open.</TabsContent>
      <TabsContent value="late">3 orders are late.</TabsContent>
      <TabsContent value="ready">8 orders wait for their customers.</TabsContent>
    </Tabs>
  )
}
