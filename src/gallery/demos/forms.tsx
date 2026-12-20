import * as React from "react"
import {
  BankIcon,
  Calendar03Icon,
  CreditCardIcon,
  Mail01Icon,
  Search01Icon,
  Store01Icon,
} from "@hugeicons/core-free-icons"
import type { DateRange } from "react-day-picker"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox, CheckboxGroup } from "@/components/ui/checkbox"
import { ChoiceCard } from "@/components/ui/choice-card"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSearch,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldInlineText,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Icon } from "@/components/ui/icon"
import { ClearableInput, Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { NumberField } from "@/components/ui/number-field"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { StageRing } from "@/components/ui/stage-ring"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { people, stages, steps, type Stage } from "@/components/samples/data"

/** Variants. Outlined on a page, filled inside a panel, bare inside a table. */
export function Input_Variants() {
  return (
    <div className="grid max-w-xl gap-3 sm:grid-cols-2">
      <Input placeholder="Outline" aria-label="Outline" />
      <Input variant="base" placeholder="Base" aria-label="Base" />
      <Input variant="subtle" placeholder="Subtle" aria-label="Subtle" />
      <Input variant="ghost" placeholder="Ghost" aria-label="Ghost" />
      <Input aria-invalid defaultValue="Not an address" aria-label="Invalid" />
      <Input disabled defaultValue="Locked" aria-label="Disabled" />
    </div>
  )
}

/** Clear button. It appears with the first letter. */
export function Input_Clearable() {
  const [value, setValue] = React.useState("Halden")
  return (
    <ClearableInput
      className="max-w-xs"
      value={value}
      onValueChange={setValue}
      placeholder="Search customers"
      aria-label="Search customers"
    />
  )
}

/** A file. The button of the browser in the same clothes. For more than one file use a drop area. */
export function Input_File() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="input-file">Photo of the damage</FieldLabel>
      <Input id="input-file" type="file" accept="image/*" />
      <FieldDescription>A phone offers its camera here.</FieldDescription>
    </Field>
  )
}

/** Icons, units and buttons. One border around everything that belongs together. */
export function InputGroup_Addons() {
  return (
    <div className="grid max-w-xl gap-3 sm:grid-cols-2">
      <InputGroup>
        <InputGroupAddon>
          <Icon icon={Search01Icon} />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search orders" aria-label="Search orders" />
      </InputGroup>
      <InputGroup>
        <InputGroupInput defaultValue="248" inputMode="decimal" aria-label="Price" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>EUR</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup className="sm:col-span-2">
        <InputGroupAddon>
          <Icon icon={Mail01Icon} />
        </InputGroupAddon>
        <InputGroupInput placeholder="name@example.com" type="email" aria-label="Email" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="secondary">Invite</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

/** Steppers. Beside each other, stacked, or none. Arrow keys work in all of them. */
export function NumberField_Steppers() {
  return (
    <div className="flex flex-wrap gap-3">
      <NumberField defaultValue={4} min={0} aria-label="Quantity" />
      <NumberField className="w-32" defaultValue={12} min={0} controls="stacked" aria-label="Hours" />
      <NumberField
        className="w-28"
        defaultValue={248}
        controls="none"
        format={{ style: "currency", currency: "EUR" }}
        aria-label="Price"
      />
    </div>
  )
}

/** Long text. It grows with what you write. */
export function Textarea_Grows() {
  return <Textarea className="max-w-md" placeholder="What did the customer notice?" aria-label="Notes" />
}

/** One of a known list. Every item can carry a second line. */
export function Select_Basic() {
  const items = { standard: "Standard", touring: "Touring", cargo: "Cargo" }
  return (
    <Select defaultValue="touring" items={items}>
      <SelectTrigger className="w-56" aria-label="Checklist">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Checklists</SelectLabel>
          <SelectItem value="standard" description="Brakes, gears, tyres">
            Standard
          </SelectItem>
          <SelectItem value="touring" description="Standard plus racks and lights">
            Touring
          </SelectItem>
          <SelectItem value="cargo" description="Standard plus battery and frame">
            Cargo
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

/**
 * As a pill. For a value in a row, a card or the facts of a record: it looks like the value, and opens what the value could
 * be instead. No arrow is needed, the round shape says it.
 */
export function Select_Pill() {
  const [stage, setStage] = React.useState<Stage>("progress")
  const option = (id: Stage) => (
    <>
      <StageRing value={stages[id].at} color={stages[id].color} /> {stages[id].label}
    </>
  )
  return (
    <Select value={stage} onValueChange={(next) => next && setStage(next)}>
      <SelectTrigger variant="pill" color={stages[stage].color} aria-label="Stage">
        <SelectValue>{option}</SelectValue>
      </SelectTrigger>
      <SelectContent width="content">
        {steps.map((id) => (
          <SelectItem key={id} value={id}>
            {option(id)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/** The system's own list. The best choice on a phone, and in a dense form. */
export function NativeSelect_Basic() {
  return (
    <NativeSelect defaultValue="tomasz" aria-label="Mechanic">
      {people.map((person) => (
        <NativeSelectOption key={person.id} value={person.id}>
          {person.name}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  )
}

const names = people.map((person) => person.name)

/** Search in a list. Type in the field itself, or open a button and search inside. */
export function Combobox_Single() {
  return (
    <div className="flex flex-wrap gap-3">
      <Combobox items={names}>
        <ComboboxInput className="w-56" placeholder="Choose a person" aria-label="Person" showClear />
        <ComboboxContent>
          <ComboboxEmpty title="Nobody by that name" />
          <ComboboxList>
            {(name: string) => (
              <ComboboxItem key={name} value={name}>
                {name}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <Combobox items={names} defaultValue={names[1]}>
        <ComboboxTrigger className="w-56" aria-label="Mechanic">
          <ComboboxValue />
        </ComboboxTrigger>
        <ComboboxContent>
          <ComboboxSearch placeholder="Search people…" />
          <ComboboxEmpty title="Nobody by that name" />
          <ComboboxList>
            {(name: string) => (
              <ComboboxItem key={name} value={name}>
                {name}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

/** Several. Choices become chips; Backspace removes the last one. */
export function Combobox_Multiple() {
  const anchor = useComboboxAnchor()
  return (
    <Combobox multiple items={names} defaultValue={[names[0], names[3]]}>
      <ComboboxChips ref={anchor} className="max-w-sm">
        <ComboboxValue>
          {(value: string[]) => (
            <>
              {value.map((name) => (
                <ComboboxChip key={name}>{name}</ComboboxChip>
              ))}
              <ComboboxChipsInput placeholder={value.length ? "" : "Add people"} aria-label="People" />
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty title="Nobody by that name" />
        <ComboboxList>
          {(name: string) => (
            <ComboboxItem key={name} value={name}>
              {name}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

/** States. The third state means: some of what is below is checked. */
export function Checkbox_States() {
  return (
    <div className="flex items-center gap-4">
      <Checkbox aria-label="Off" />
      <Checkbox defaultChecked aria-label="On" />
      <Checkbox indeterminate aria-label="Partly" />
      <Checkbox disabled aria-label="Disabled" />
      <Checkbox aria-invalid aria-label="Required and empty" />
      <Checkbox aria-invalid defaultChecked aria-label="Wrong choice" />
    </div>
  )
}

/** A list of them. The label is part of the target. */
export function Checkbox_Group() {
  return (
    <CheckboxGroup defaultValue={["brakes", "lights"]} aria-label="Checked parts">
      {[
        ["brakes", "Brakes"],
        ["gears", "Gears"],
        ["lights", "Lights and reflectors"],
      ].map(([value, label]) => (
        <label key={value} className="flex w-fit cursor-pointer items-center gap-2 text-sm">
          <Checkbox value={value} />
          {label}
        </label>
      ))}
    </CheckboxGroup>
  )
}

/** One of a few. Use Segment when the answers are single words. */
export function RadioGroup_Basic() {
  return (
    <RadioGroup defaultValue="call" aria-label="How to reach the customer">
      {[
        ["call", "Call"],
        ["message", "Send a message"],
        ["none", "Wait for them to come in"],
      ].map(([value, label]) => (
        <label key={value} className="flex w-fit cursor-pointer items-center gap-2 text-sm">
          <RadioGroupItem value={value} />
          {label}
        </label>
      ))}
    </RadioGroup>
  )
}

/** Choices that need explaining. The whole card is the target. */
export function ChoiceCard_Payment() {
  return (
    <RadioGroup defaultValue="card" aria-label="Payment" className="grid max-w-2xl gap-3 sm:grid-cols-3">
      <ChoiceCard
        control={<RadioGroupItem value="card" />}
        icon={<Icon icon={CreditCardIcon} />}
        title="By card"
        description="Paid when the bike is collected"
      />
      <ChoiceCard
        control={<RadioGroupItem value="transfer" />}
        icon={<Icon icon={BankIcon} />}
        title="By transfer"
        description="Due within 14 days"
      />
      <ChoiceCard
        control={<RadioGroupItem value="account" />}
        icon={<Icon icon={Store01Icon} />}
        title="On account"
        description="Once a month, for companies"
      />
    </RadioGroup>
  )
}

/** Takes effect at once. If there is a save button, use a checkbox. The small one is for rows in a popover. */
export function Switch_Basic() {
  return (
    <div className="flex items-center gap-4">
      <Switch defaultChecked aria-label="On" />
      <Switch aria-label="Off" />
      <Switch disabled aria-label="Disabled" />
      <Switch size="sm" defaultChecked aria-label="Small, on" />
      <Switch size="sm" aria-label="Small, off" />
    </div>
  )
}

/** A value where the direction matters more than the exact number. The thumb moves by arrow keys too. */
export function Slider_Basic() {
  return (
    <div className="grid max-w-sm gap-6">
      <Slider
        defaultValue={0.4}
        label="Deposit"
        showValue
        format={{ style: "percent", maximumFractionDigits: 0 }}
        max={1}
        step={0.05}
      />
      <Slider defaultValue={[20, 70]} label="Price range" showValue />
    </div>
  )
}

/** One-time code. Paste works, and phones offer the code from the message. */
export function InputOtp_Code() {
  return (
    <InputOTP maxLength={6} aria-label="Code">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  )
}

/** Form. Label above, help below, the error in place of the help. */
export function Field_Form() {
  const [email, setEmail] = React.useState("priya@")
  const wrong = !/^\S+@\S+\.\S+$/.test(email)
  return (
    <form className="max-w-sm" onSubmit={(event) => event.preventDefault()}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="f-name" required>
            Name
          </FieldLabel>
          <Input id="f-name" defaultValue="Priya Nair" />
        </Field>
        <Field invalid={wrong}>
          <FieldLabel htmlFor="f-mail">Email</FieldLabel>
          <Input
            id="f-mail"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={wrong}
            aria-describedby="f-mail-help"
          />
          {wrong ? (
            <FieldError id="f-mail-help">Add the part after the @ sign</FieldError>
          ) : (
            <FieldDescription id="f-mail-help">Only used for this order</FieldDescription>
          )}
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="f-sms">Text when ready</FieldLabel>
            <FieldDescription>One message, on the day</FieldDescription>
          </FieldContent>
          <Switch id="f-sms" defaultChecked />
        </Field>
        <Button type="submit" className="self-start">
          Save customer
        </Button>
      </FieldGroup>
    </form>
  )
}

/** Record. Labels in a 128px column, values you can edit where they stand. */
export function Field_Record() {
  const [note, setNote] = React.useState("")
  return (
    <FieldSet className="max-w-md">
      <FieldLegend>Order</FieldLegend>
      <FieldGroup density="record">
        <Field orientation="inline">
          <FieldLabel>Customer</FieldLabel>
          <FieldInlineText>Halden Couriers</FieldInlineText>
        </Field>
        <Field orientation="inline">
          <FieldLabel locked>Number</FieldLabel>
          <FieldInlineText>WO-1042</FieldInlineText>
        </Field>
        <Field orientation="inline">
          <FieldLabel>Note</FieldLabel>
          <FieldInlineText placeholder="Add a note" onClick={() => setNote("Call before 5 pm")}>
            {note}
          </FieldInlineText>
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}

/** One day, or a range. A range needs two clicks; the days between them fill while the pointer moves. */
export function Calendar_Modes() {
  const [day, setDay] = React.useState<Date | undefined>(new Date(2026, 8, 18))
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: new Date(2026, 8, 7),
    to: new Date(2026, 8, 11),
  })
  return (
    <div className="flex flex-wrap gap-6">
      <Calendar mode="single" defaultMonth={day} selected={day} onSelect={setDay} className="rounded-xl border" />
      <Calendar
        mode="range"
        defaultMonth={range?.from}
        selected={range}
        onSelect={setRange}
        className="rounded-xl border"
      />
    </div>
  )
}

/** Date picker. A button that looks like a field, with the calendar in a popover. */
export function Calendar_Picker() {
  const [open, setOpen] = React.useState(false)
  const [day, setDay] = React.useState<Date | undefined>(new Date(2026, 8, 18))
  return (
    <Field className="max-w-56">
      <FieldLabel htmlFor="c-due">Due date</FieldLabel>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button id="c-due" variant="outline" className="justify-between font-normal" />}>
          {day ? day.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long" }) : "Choose a day"}
          <Icon icon={Calendar03Icon} className="text-muted-foreground" />
        </PopoverTrigger>
        <PopoverContent align="start" className="w-auto p-1">
          <Calendar
            mode="single"
            defaultMonth={day}
            selected={day}
            onSelect={(next) => {
              setDay(next)
              setOpen(false)
            }}
          />
        </PopoverContent>
      </Popover>
    </Field>
  )
}

/** One question at a time. For setup, and when an assistant needs an answer. */
export function Questionnaire_Steps() {
  return (
    <Questionnaire className="max-w-md" onSubmit={(event) => event.preventDefault()}>
      <QuestionnaireProgress />
      <QuestionnaireItem name="size" required>
        <QuestionnaireTitle>How many people repair bikes?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="one">
            Just me
            <QuestionnaireChoiceDescription>One bench, one calendar</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="few">
            Two to five
            <QuestionnaireChoiceDescription>Shared calendar and stock</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireItem name="stock" required>
        <QuestionnaireTitle>Do you keep parts in stock?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="yes">Yes</QuestionnaireChoice>
          <QuestionnaireChoice value="no">We order per repair</QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )
}
