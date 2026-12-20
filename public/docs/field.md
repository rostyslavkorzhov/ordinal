# Field

Label, control, help and error as one unit, in a form or in a record.

```tsx
import {
  FieldSet,
  FieldLegend,
  FieldGroup,
  Field,
  FieldContent,
  FieldLabel,
  FieldTitle,
  FieldDescription,
  FieldSeparator,
  FieldError,
  FieldControl,
  FieldMark,
  FieldInlineText,
} from "ordinalui/field"
```

## Do

- One column. Put two fields next to each other only when they belong together, such as first and last name.
- Write the error as a way out: "Add the part after the @ sign".

## Avoid

- A placeholder instead of a label. It is gone as soon as somebody types.

## Accessibility

- Tie the label to the control with `htmlFor` and `id`. The help and the error tie themselves, and errors are read out when they appear.
- Set `aria-invalid` on the control together with `invalid` on the field.

## Parts

- `FieldSet`: Questions that belong together, under one heading. Screen readers say the heading with each of them. Takes everything `<fieldset>` takes.
- `FieldLegend`: The heading of a FieldSet. Put it first. Takes everything `<legend>` takes.
- `FieldGroup`: Stacks fields. `density="form"` leaves 20px between them, `record` 4px for label-beside-value lists, `flush` none. `labelWidth` sets the label column for inline fields. `columns={2}` sets them in pairs as soon as the group is 576px wide. Takes everything `<div>` takes.
- `Field`: One question: label, control, and what there is to say about it. Takes everything `<div>` takes.
- `FieldContent`: Label and help of a checkbox or a switch, one above the other, next to the control. Takes everything `<div>` takes.
- `FieldLabel`: `required` adds the red asterisk, `hint` an info mark with a tooltip, `locked` a small lock. In an inline field a label that is too long is cut off, and the same mark then shows all of it. Takes everything `Label` takes.
- `FieldTitle`: Looks like a label without pointing at a control. Takes everything `<div>` takes.
- `FieldDescription`: What it is for, or what is allowed. `tone` is for a check that just ran: the name is free, the limit is close. Takes everything `<p>` takes.
- `FieldSeparator`: A line between two fields, with a word in the middle if there is one: "or". Takes everything `<div>` takes.
- `FieldError`: What is wrong. Pass children, or the `errors` array of your form library. Duplicates are shown once. Takes everything `<div>` takes.
- `FieldControl`: Gives a control room for small marks at its end: where the value comes from, that it is locked, that there is a draft to bring back. `tone="warning"` outlines a value people should look at, without calling it wrong. Takes everything `<div>` takes.
- `FieldMark`: One 20px mark with its explanation. With `onClick` it is a button, such as "Bring back what I typed". Takes everything `<button>` takes.
- `FieldInlineText`: The value of a read-only or click-to-edit field. It lines up with inputs of the same row. Takes everything `<button>` takes.

### FieldLegend

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"legend" \| "label"` | `"legend"` | `label` is as small as the label of a field. |

### FieldGroup

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `density` | `"form" \| "record" \| "flush"` | `"form"` |  |
| `labelWidth` | `string` | `"8rem"` |  |
| `columns` | `1 \| 2` | `1` |  |

### Field

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `orientation` | `"vertical" \| "horizontal" \| "responsive" \| "inline"` | `"vertical"` | `vertical`: Label above the control. For forms. `horizontal`: Control and label on one line. For checkboxes and switches. With a text under the label the control moves up. `responsive`: Vertical when narrow, label beside the control from 448px. `inline`: A 32px row with a muted 13px label in a fixed column. For records and panels. |
| `invalid` | `boolean` |  | For your own rules. What people see is the red edge of the control, with `aria-invalid`, and the FieldError under it. |
| `disabled` | `boolean` |  |  |
| `highlight` | `Hue` |  | Tints the control: somebody else changed this value. Say who or what nearby. |

### FieldLabel

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `required` | `boolean` |  |  |
| `hint` | `React.ReactNode` |  |  |
| `hintLabel` | `string` | `"More information"` | The name of the info mark. |
| `locked` | `boolean` |  |  |
| `lockedLabel` | `string` | `"Locked"` | The name of the lock. |

### FieldDescription

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `tone` | `"default" \| "success" \| "warning"` | `"default"` |  |

### FieldError

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `errors` | `Array<{ message?: string } \| undefined>` | `[]` |  |

### FieldControl

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `marks` | `React.ReactNode` |  |  |
| `tone` | `"default" \| "warning"` | `"default"` |  |

### FieldMark

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `label` (required) | `string` |  | What the mark means. Shown in a tooltip and read out. |

### FieldInlineText

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `placeholder` | `string` |  |  |

## Samples

### Form

Label above, help below, the error in place of the help.

```tsx
"use client"

import * as React from "react"
import { Button } from "ordinalui/button"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "ordinalui/field"
import { Input } from "ordinalui/input"
import { Switch } from "ordinalui/switch"

export function FieldFormExample() {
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
```

### Record

Labels in a 128px column, values you can edit where they stand.

```tsx
"use client"

import * as React from "react"
import {
  Field,
  FieldGroup,
  FieldInlineText,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "ordinalui/field"

export function FieldRecordExample() {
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
```

### A value with a history

A mark inside the field says where the value comes from or that it changed.

```tsx
import { Alert02Icon, MagicWand01Icon } from "@hugeicons/core-free-icons"
import { Field, FieldControl, FieldDescription, FieldLabel, FieldMark } from "ordinalui/field"
import { Icon } from "ordinalui/icon"
import { Input } from "ordinalui/input"

export function FieldMarksExample() {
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
```

### Parts of a long form

A title without a control heads a few switches; a line with a word splits two ways to go on.

```tsx
import { Checkbox } from "ordinalui/checkbox"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  FieldTitle,
} from "ordinalui/field"
import { Input } from "ordinalui/input"
import { Label } from "ordinalui/label"

export function FieldSectionsExample() {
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
```

### Two columns

Short fields share a row when the form is at least 576px wide.

```tsx
import { Field, FieldGroup, FieldLabel } from "ordinalui/field"
import { Input } from "ordinalui/input"

export function FieldColumnsExample() {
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
```

### Labels

A hint sits behind the mark. A label that is cut off can be read in full there too.

```tsx
import { Field, FieldGroup, FieldLabel } from "ordinalui/field"
import { Input } from "ordinalui/input"
import { Label } from "ordinalui/label"

export function FieldLabelsExample() {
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
```

### Changed by someone else

The hue of the person marks the value they are working on.

```tsx
import { Field, FieldDescription, FieldGroup, FieldLabel } from "ordinalui/field"
import { Input } from "ordinalui/input"

export function FieldHighlightExample() {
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
```
