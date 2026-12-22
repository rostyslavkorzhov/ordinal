import * as React from "react"
import {
  Alert02Icon,
  BicycleIcon,
  Calendar03Icon,
  Cancel01Icon,
  Coins01Icon,
  DeliveryTruck01Icon,
  File01Icon,
  Folder01Icon,
  Image01Icon,
  Invoice01Icon,
  Location01Icon,
  MagicWand01Icon,
  Mail01Icon,
  Package01Icon,
  Search01Icon,
  Settings01Icon,
  Shield01Icon,
  Task01Icon,
  Upload01Icon,
  UserIcon,
  UserMultiple02Icon,
  WarehouseIcon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { ColorPicker, HuePicker } from "@/components/ui/color-picker"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemText,
  ComboboxList,
  ComboboxStatus,
} from "@/components/ui/combobox"
import { Copyable, CopyButton } from "@/components/ui/copyable"
import { DropArea } from "@/components/ui/drop-area"
import { EffortPicker } from "@/components/ui/effort"
import { EmptyDescription, EmptyHeader, EmptyMedia, EmptyTiles, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldControl, FieldDescription, FieldError, FieldLabel, FieldMark } from "@/components/ui/field"
import { Icon } from "@/components/ui/icon"
import { IconPicker, type PickerIcon } from "@/components/ui/icon-picker"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { NumberField } from "@/components/ui/number-field"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { TimePicker } from "@/components/ui/time-picker"
import { UnitInput } from "@/components/ui/unit-input"
import { people } from "@/components/samples/data"
import { hues, type Hue } from "@/lib/tokens"

/** Any colour. Drag in the field, use the arrow keys or type the value. */
export function ColorPicker_Free() {
  const [color, setColor] = React.useState("#615fff")
  return (
    <div className="flex flex-wrap items-start gap-8">
      <ColorPicker className="w-64" value={color} onValueChange={setColor} />
      <ColorPicker className="w-64" defaultValue="#f6339a" alpha />
      <Popover>
        <PopoverTrigger render={<Button variant="outline" />}>
          <span className="size-4 rounded-sm" style={{ background: color }} /> {color}
        </PopoverTrigger>
        <PopoverContent>
          <ColorPicker value={color} onValueChange={setColor} />
        </PopoverContent>
      </Popover>
    </div>
  )
}

/** One of the set. Labels and tags only take a hue of the system, so dark mode always works. */
export function ColorPicker_Hues() {
  const [hue, setHue] = React.useState<Hue>("indigo")
  return (
    <div className="flex flex-wrap items-start gap-10">
      <HuePicker value={hue} onValueChange={setHue} aria-label="Colour of the label" />
      <HuePicker value={hue} onValueChange={setHue} options={hues.slice(0, 6)} columns={6} aria-label="Short list" />
    </div>
  )
}

/** As a list. Type a time in any common way or take one from the list. */
export function TimePicker_List() {
  const [start, setStart] = React.useState("08:30")
  const [end, setEnd] = React.useState("")
  return (
    <div className="flex flex-wrap gap-4">
      <Field className="w-40">
        <FieldLabel htmlFor="time-start">Start</FieldLabel>
        <TimePicker id="time-start" value={start} onValueChange={setStart} />
      </Field>
      <Field className="w-40">
        <FieldLabel htmlFor="time-end">End</FieldLabel>
        <TimePicker id="time-end" value={end} onValueChange={setEnd} min={start} openAt={start} step={15} />
      </Field>
    </div>
  )
}

/** In columns. For exact minutes. With twelve hours it adds a column for the half of the day. */
export function TimePicker_Columns() {
  const [time, setTime] = React.useState("14:05")
  return (
    <div className="flex flex-wrap gap-4">
      <TimePicker
        className="w-40"
        aria-label="Pick-up, 24 hours"
        appearance="columns"
        step={5}
        value={time}
        onValueChange={setTime}
      />
      <TimePicker
        className="w-40"
        aria-label="Pick-up, 12 hours"
        appearance="columns"
        hourCycle={12}
        step={5}
        value={time}
        onValueChange={setTime}
      />
      <TimePicker className="w-40" aria-label="Pick-up, fixed" value={time} onValueChange={setTime} disabled />
    </div>
  )
}

/** Within opening hours. What cannot be read, such as "25:00", and what is outside of `min` and `max` stays as it was typed and is marked. */
export function TimePicker_Limits() {
  const [time, setTime] = React.useState("10:30")
  const [wrong, setWrong] = React.useState(false)
  return (
    <Field className="w-64" invalid={wrong}>
      <FieldLabel htmlFor="time-visit">Visit</FieldLabel>
      <TimePicker
        id="time-visit"
        value={time}
        onValueChange={setTime}
        min="08:00"
        max="18:00"
        onInvalidChange={setWrong}
      />
      {wrong ? (
        <FieldError>This is not a time we are open. Write one from 8:00 to 18:00.</FieldError>
      ) : (
        <FieldDescription>We are open from 8:00 to 18:00.</FieldDescription>
      )}
    </Field>
  )
}

/** A number with its unit. Changing the unit converts the number. */
export function UnitInput_Length() {
  const [length, setLength] = React.useState<number | null>(1250)
  const [unit, setUnit] = React.useState("mm")
  const [pressure, setPressure] = React.useState<number | null>(4.5)
  return (
    <div className="flex flex-wrap gap-4">
      <Field className="w-52">
        <FieldLabel htmlFor="unit-length">Length of the cable</FieldLabel>
        <UnitInput
          id="unit-length"
          value={length}
          onValueChange={setLength}
          unit={unit}
          onUnitChange={setUnit}
          units={[
            { value: "mm", label: "mm", factor: 1, digits: 0 },
            { value: "cm", label: "cm", factor: 10, digits: 1 },
            { value: "m", label: "m", factor: 1000, digits: 3 },
          ]}
        />
      </Field>
      <Field className="w-52">
        <FieldLabel htmlFor="unit-pressure">Tyre pressure</FieldLabel>
        <UnitInput
          id="unit-pressure"
          value={pressure}
          onValueChange={setPressure}
          step={0.5}
          min={0}
          max={8}
          unit="bar"
          units={[{ value: "bar", label: "bar", factor: 1, digits: 1 }]}
        />
      </Field>
    </div>
  )
}

/** In two languages. Both fields hold the same weight. What can be two numbers, such as "1,25" in English, stays as it was typed and is marked. */
export function UnitInput_Languages() {
  const [weight, setWeight] = React.useState<number | null>(850)
  const [unit, setUnit] = React.useState("g")
  const [wrong, setWrong] = React.useState<Record<string, boolean>>({})
  return (
    <div className="flex flex-wrap gap-4">
      {[
        { locale: "en", label: "Weight in English", example: "1,250.5 g" },
        { locale: "de", label: "Weight in German", example: "1.250,5 g" },
      ].map(({ locale, label, example }) => (
        <Field key={locale} className="w-52" invalid={wrong[locale]}>
          <FieldLabel htmlFor={`unit-${locale}`}>{label}</FieldLabel>
          <UnitInput
            id={`unit-${locale}`}
            locale={locale}
            value={weight}
            onValueChange={setWeight}
            unit={unit}
            onUnitChange={setUnit}
            units={[
              { value: "g", factor: 1, digits: 1 },
              { value: "kg", factor: 1000, digits: 4 },
            ]}
            min={0}
            onInvalidChange={(invalid) => setWrong((now) => ({ ...now, [locale]: invalid }))}
          />
          {wrong[locale] ? (
            <FieldError>This weight is not clear. Write it as {example} or 12 kg.</FieldError>
          ) : (
            <FieldDescription>Try {example} or 12 kg</FieldDescription>
          )}
        </Field>
      ))}
    </div>
  )
}

const icons: PickerIcon[] = [
  { name: "Bicycle", icon: BicycleIcon, keywords: "bike cycle" },
  { name: "Wrench", icon: Wrench01Icon, keywords: "repair tool" },
  { name: "Box", icon: Package01Icon, keywords: "part stock" },
  { name: "Van", icon: DeliveryTruck01Icon, keywords: "delivery" },
  { name: "Warehouse", icon: WarehouseIcon, keywords: "storage" },
  { name: "Calendar", icon: Calendar03Icon, keywords: "date" },
  { name: "Money", icon: Coins01Icon, keywords: "price" },
  { name: "Invoice", icon: Invoice01Icon, keywords: "bill" },
  { name: "File", icon: File01Icon, keywords: "document" },
  { name: "Folder", icon: Folder01Icon, keywords: "" },
  { name: "Place", icon: Location01Icon, keywords: "map" },
  { name: "Mail", icon: Mail01Icon, keywords: "message" },
  { name: "Person", icon: UserIcon, keywords: "user" },
  { name: "Team", icon: UserMultiple02Icon, keywords: "people" },
  { name: "Task", icon: Task01Icon, keywords: "to do" },
  { name: "Shield", icon: Shield01Icon, keywords: "safe" },
  { name: "Search", icon: Search01Icon, keywords: "find" },
  { name: "Gear", icon: Settings01Icon, keywords: "settings" },
]

/** Symbol and colour of a record. Search by name or by what it stands for. */
export function IconPicker_Basic() {
  const [name, setName] = React.useState("Bicycle")
  const [color, setColor] = React.useState<Hue>("indigo")
  const picked = icons.find((icon) => icon.name === name) ?? icons[0]
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" size="lg" />}>
        <span
          className={`hue-${color} flex icons-14 size-6 items-center justify-center rounded-sm bg-hue-soft text-hue-soft-foreground`}
        >
          <Icon icon={picked.icon} />
        </span>
        {picked.name}
      </PopoverTrigger>
      <PopoverContent variant="flush" className="w-auto">
        <IconPicker
          icons={icons}
          value={name}
          onValueChange={setName}
          color={color}
          onColorChange={setColor}
          colors={hues.slice(0, 8)}
        />
      </PopoverContent>
    </Popover>
  )
}

/** Drop or choose. The whole area is one button. While a file hangs over it, it turns blue. */
export function DropArea_Files() {
  const [files, setFiles] = React.useState<string[]>([])
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <DropArea
        accept="image/*,.pdf"
        onFiles={(added) => setFiles([...new Set([...files, ...added.map((file) => file.name)])])}
      >
        <EmptyHeader>
          <EmptyTiles
            size="sm"
            left={<Icon icon={Image01Icon} />}
            center={<Icon icon={Upload01Icon} />}
            right={<Icon icon={File01Icon} />}
          />
          <EmptyTitle>Drop photos of the damage here</EmptyTitle>
          <EmptyDescription>Or click to choose them. Pictures and PDFs.</EmptyDescription>
        </EmptyHeader>
      </DropArea>
      <div aria-live="polite">
        {files.length > 0 && (
          <AttachmentGroup className="flex-wrap">
            {files.map((file) => (
              <Attachment key={file}>
                <AttachmentMedia>
                  <Icon icon={File01Icon} />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>{file}</AttachmentTitle>
                </AttachmentContent>
                <AttachmentActions>
                  <AttachmentAction
                    aria-label={`Remove ${file}`}
                    onClick={() => setFiles(files.filter((other) => other !== file))}
                  >
                    <Icon icon={Cancel01Icon} />
                  </AttachmentAction>
                </AttachmentActions>
              </Attachment>
            ))}
          </AttachmentGroup>
        )}
      </div>
    </div>
  )
}

/** One file. A new one takes the place of the old one. The second area is closed for now. */
export function DropArea_Single() {
  const [file, setFile] = React.useState("")
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
      <DropArea multiple={false} accept=".csv" onFiles={([added]) => setFile(added.name)}>
        <EmptyHeader>
          <EmptyMedia>
            <Icon icon={Upload01Icon} />
          </EmptyMedia>
          <EmptyTitle>{file || "Choose a price list"}</EmptyTitle>
          <EmptyDescription>{file ? "Click to take another one." : "A CSV file."}</EmptyDescription>
        </EmptyHeader>
      </DropArea>
      <DropArea disabled onFiles={() => {}}>
        <EmptyHeader>
          <EmptyMedia>
            <Icon icon={Upload01Icon} />
          </EmptyMedia>
          <EmptyTitle>Closed for changes</EmptyTitle>
          <EmptyDescription>The order has been paid.</EmptyDescription>
        </EmptyHeader>
      </DropArea>
    </div>
  )
}

/** Values people need elsewhere. The button shows on hover and focus and says when it worked. */
export function Copyable_Values() {
  return (
    <dl className="grid max-w-md grid-cols-[7rem_minmax(0,1fr)] items-baseline gap-y-2 text-sm">
      <dt className="text-muted-foreground">Frame number</dt>
      <dd>
        <Copyable value="HX-8841-K" />
      </dd>
      <dt className="text-muted-foreground">Phone</dt>
      <dd>
        <Copyable value="+49 30 5550 142" href="tel:+49305550142" />
      </dd>
      <dt className="text-muted-foreground">Address</dt>
      <dd>
        <Copyable multiline value="Harbour Street 14, 2nd yard, 10115 Halden" />
      </dd>
      <dt className="self-center text-muted-foreground">On its own</dt>
      <dd>
        <CopyButton variant="outline" size="sm" value="WO-1042">
          Copy the number
        </CopyButton>
      </dd>
    </dl>
  )
}

/** How much the work takes. The dots grow with the level. */
export function Effort_Levels() {
  const [value, setValue] = React.useState("medium")
  return (
    <EffortPicker
      className="max-w-72"
      value={value}
      onValueChange={setValue}
      levels={[
        { value: "small", label: "Small", description: "Under an hour, one person." },
        { value: "medium", label: "Medium", description: "Half a day, one stand." },
        { value: "large", label: "Large", description: "A day or more, needs a plan." },
      ]}
    />
  )
}

/** A value with a history. A mark inside the field says where the value comes from or that it changed. */
export function Field_Marks() {
  return (
    <div className="grid max-w-2xl gap-5 sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="mark-price">Price</FieldLabel>
        <FieldControl
          marks={
            <FieldMark label="Filled in from the price list">
              <Icon icon={MagicWand01Icon} />
            </FieldMark>
          }
        >
          <Input id="mark-price" defaultValue="€248.00" />
        </FieldControl>
        <FieldDescription>From the list of October.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="mark-hours">Hours</FieldLabel>
        <FieldControl
          tone="warning"
          marks={
            <FieldMark label="Higher than usual" className="text-warning-icon">
              <Icon icon={Alert02Icon} />
            </FieldMark>
          }
        >
          <Input id="mark-hours" defaultValue="9.5" />
        </FieldControl>
        <FieldDescription>A full service usually takes 3.5 hours.</FieldDescription>
      </Field>
    </div>
  )
}

/** With more to say. Each person has a second line. The list loads when it opens, so its outline comes first. */
export function Combobox_Details() {
  const [loading, setLoading] = React.useState(false)
  return (
    <Combobox
      items={people.map((person) => person.name)}
      onOpenChange={(open) => {
        if (!open) return
        setLoading(true)
        setTimeout(() => setLoading(false), 700)
      }}
    >
      <ComboboxInput className="w-full max-w-72" placeholder="Who takes it over?" aria-label="Who takes it over?" />
      <ComboboxContent>
        {loading ? (
          <ComboboxStatus state="loading" rows={people.length} />
        ) : (
          <>
            <ComboboxEmpty title="Nobody has that name" description="Invite them in the settings first." />
            <ComboboxList>
              {(name: string) => (
                <ComboboxItem key={name} value={name}>
                  <ComboboxItemText description={people.find((person) => person.name === name)?.role}>
                    {name}
                  </ComboboxItemText>
                </ComboboxItem>
              )}
            </ComboboxList>
          </>
        )}
      </ComboboxContent>
    </Combobox>
  )
}

/** Loading and clearing. A list that is still on its way, and a choice that can be taken back. */
export function Select_Extras() {
  const [value, setValue] = React.useState<string | null>("mill")
  const shops = { harbour: "Harbour Street", mill: "Mill Lane" }
  return (
    <div className="flex flex-wrap gap-4">
      <Select value={value} onValueChange={setValue} items={shops}>
        <SelectTrigger className="w-52" aria-label="Shop" onClear={() => setValue(null)}>
          <SelectValue placeholder="Any shop" />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(shops).map(([id, name]) => (
            <SelectItem key={id} value={id}>
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select disabled>
        <SelectTrigger className="w-52" aria-label="Price list" loading>
          <SelectValue placeholder="Loading the lists…" />
        </SelectTrigger>
      </Select>
      <Select items={shops}>
        <SelectTrigger className="w-64" aria-label="Shop with a note">
          <SelectValue placeholder="With descriptions" />
        </SelectTrigger>
        <SelectContent
          aside={
            <p className="w-48 p-3 text-xs text-muted-foreground">Orders stay in the shop where they were taken in.</p>
          }
        >
          <SelectItem value="harbour" description="Open until 18:00">
            Harbour Street
          </SelectItem>
          <SelectItem value="mill" description="Opens in October">
            Mill Lane
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}

const states = ["At rest", "Filled", "Wrong", "Read only", "Disabled"] as const
type State = (typeof states)[number]

const controls: { name: string; render: (state: State, id: string) => React.ReactNode }[] = [
  {
    name: "Input",
    render: (state, id) => (
      <Input
        id={id}
        aria-label={`Input, ${state}`}
        placeholder="Name"
        defaultValue={state === "At rest" ? undefined : "Mara Ellison"}
        aria-invalid={state === "Wrong" || undefined}
        readOnly={state === "Read only"}
        disabled={state === "Disabled"}
      />
    ),
  },
  {
    name: "With an addon",
    render: (state) => (
      <InputGroup>
        <InputGroupAddon>€</InputGroupAddon>
        <InputGroupInput
          aria-label={`With an addon, ${state}`}
          placeholder="0.00"
          defaultValue={state === "At rest" ? undefined : "248.00"}
          aria-invalid={state === "Wrong" || undefined}
          readOnly={state === "Read only"}
          disabled={state === "Disabled"}
        />
      </InputGroup>
    ),
  },
  {
    name: "Number field",
    render: (state) => (
      <NumberField
        aria-label={`Number field, ${state}`}
        defaultValue={state === "At rest" ? undefined : 4}
        aria-invalid={state === "Wrong" || undefined}
        readOnly={state === "Read only"}
        disabled={state === "Disabled"}
      />
    ),
  },
  {
    name: "Select",
    render: (state) => (
      <Select
        defaultValue={state === "At rest" ? undefined : "mill"}
        readOnly={state === "Read only"}
        disabled={state === "Disabled"}
        items={{ harbour: "Harbour Street", mill: "Mill Lane" }}
      >
        <SelectTrigger className="w-full" aria-label={`Select, ${state}`} aria-invalid={state === "Wrong" || undefined}>
          <SelectValue placeholder="Shop" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="harbour">Harbour Street</SelectItem>
          <SelectItem value="mill">Mill Lane</SelectItem>
        </SelectContent>
      </Select>
    ),
  },
  {
    name: "Textarea",
    render: (state) => (
      <Textarea
        aria-label={`Textarea, ${state}`}
        rows={2}
        placeholder="Note"
        defaultValue={state === "At rest" ? undefined : "Squeaks when it rains."}
        aria-invalid={state === "Wrong" || undefined}
        readOnly={state === "Read only"}
        disabled={state === "Disabled"}
      />
    ),
  },
  {
    name: "Checkbox",
    render: (state) => (
      <Checkbox
        aria-label={`Checkbox, ${state}`}
        defaultChecked={state !== "At rest"}
        aria-invalid={state === "Wrong" || undefined}
        readOnly={state === "Read only"}
        disabled={state === "Disabled"}
      />
    ),
  },
  {
    name: "Radio",
    render: (state) => (
      <RadioGroup
        aria-label={`Radio, ${state}`}
        defaultValue={state === "At rest" ? undefined : "a"}
        readOnly={state === "Read only"}
        disabled={state === "Disabled"}
      >
        <RadioGroupItem value="a" aria-label="Option" aria-invalid={state === "Wrong" || undefined} />
      </RadioGroup>
    ),
  },
  {
    name: "Switch",
    render: (state) => (
      <Switch
        aria-label={`Switch, ${state}`}
        defaultChecked={state !== "At rest"}
        aria-invalid={state === "Wrong" || undefined}
        readOnly={state === "Read only"}
        disabled={state === "Disabled"}
      />
    ),
  },
  {
    name: "Slider",
    // It only offers what is allowed, so it cannot be wrong.
    render: (state) =>
      state === "Wrong" ? (
        <span className="text-xs text-muted-foreground">Never wrong</span>
      ) : (
        <Slider
          aria-label={`Slider, ${state}`}
          defaultValue={[state === "At rest" ? 0 : 40]}
          disabled={state === "Disabled" || state === "Read only"}
        />
      ),
  },
]

/** Every state of every control. Hover, press and tab through them to see the rest. */
export function FieldStates_All() {
  return (
    <div className="w-full overflow-x-auto p-1">
      <table className="w-full min-w-200 table-fixed text-start text-sm">
        <thead>
          <tr className="text-xs text-muted-foreground [&_th]:pb-3 [&_th]:text-start [&_th]:font-normal">
            <th scope="col" className="w-28">
              Control
            </th>
            {states.map((state) => (
              <th key={state} scope="col">
                {state}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {controls.map((control) => (
            <tr key={control.name}>
              <th scope="row" className="py-2 text-start font-medium">
                {control.name}
              </th>
              {states.map((state) => (
                <td key={state} className="py-2 pe-4 align-middle">
                  {control.render(state, `state-${control.name}-${state}`.replaceAll(" ", "-").toLowerCase())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** In a form. The message replaces the hint, names the problem and says how to fix it. */
export function FieldStates_Messages() {
  return (
    <div className="grid max-w-2xl gap-5 sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="message-hint">Phone</FieldLabel>
        <Input id="message-hint" placeholder="+49 30 5550 142" />
        <FieldDescription>We only call when the bike is ready.</FieldDescription>
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="message-error">Phone</FieldLabel>
        <Input id="message-error" defaultValue="5550" aria-invalid aria-describedby="message-error-text" />
        <FieldError id="message-error-text">That number is too short. Add the area code.</FieldError>
      </Field>
    </div>
  )
}

const sizes = ["xs", "sm", "default", "lg"] as const

/** Sizes line up. The same size gives the same height on every control, so a row of them is straight. */
export function FieldStates_Sizes() {
  return (
    <div className="flex flex-col gap-4">
      {sizes.map((size) => (
        <div key={size} className="flex flex-wrap items-center gap-2">
          <span className="w-16 text-xs text-muted-foreground">{size}</span>
          <Input size={size} className="w-40" aria-label={`Input ${size}`} placeholder="Name" />
          <Select items={{ a: "Harbour Street" }} defaultValue="a">
            <SelectTrigger size={size} className="w-44" aria-label={`Select ${size}`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="a">Harbour Street</SelectItem>
            </SelectContent>
          </Select>
          <Button size={size} variant="outline">
            Cancel
          </Button>
          <Button size={size}>Save</Button>
        </div>
      ))}
    </div>
  )
}
