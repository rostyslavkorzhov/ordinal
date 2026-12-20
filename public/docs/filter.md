# Filter

Conditions on a list, each one a pill: field, comparison, value and a cross.

```tsx
import {
  Filter,
  FilterItem,
  FilterField,
  FilterOperator,
  FilterValue,
  FilterRemove,
  FilterClear,
  FilterContent,
} from "ordinalui/filter"
```

## Do

- Keep every condition visible as a pill, and the button to add one at the end.
- Apply a change at once.

## Avoid

- A filter people cannot see. Mark it with `modified` or `locked`.

## Accessibility

- Each part of a condition is a button of its own. Name the group with `aria-label`, and the value when it shows only an icon.

## Parts

- `Filter`: The row of active filters. It wraps onto as many lines as it needs, 6px apart. Takes everything `<div>` takes.
- `FilterItem`: One condition: field, operator, value and a remove button. It is a pill like every value that can be changed, cut into its parts. `modified` marks a change nobody has saved yet, `inactive` a filter that is off, `locked` one that can't be changed. Takes everything `<div>` takes.
- `FilterField`: What the condition is about, with the field's icon in front. Takes everything `<div>` takes.
- `FilterOperator`: "is", "is not", "before"… One operator is shown as plain text, several as a list to pick from.
- `FilterValue`: The value. Use it as the trigger of the menu or popover that changes it. Takes everything `Button` takes.
- `FilterRemove`: Takes everything `Button` takes.
- `FilterClear`: Ends the row and removes every filter at once. Takes everything `Button` takes.
- `FilterContent`: The popover behind a value or an "Add filter" button. At least 256px wide, with no padding of its own. Takes everything `PopoverContent` takes.

### FilterItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"xs" \| "sm" \| "default"` | `"sm"` | 24, 28 and 32px high. |
| `modified` | `boolean` | `false` |  |
| `modifiedLabel` | `string` | `"Unsaved"` | What the yellow dot means. |
| `inactive` | `boolean` | `false` |  |
| `locked` | `boolean` | `false` |  |

### FilterOperator

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `options` (required) | `string[]` |  | The words people can choose from: "is", "is not". |
| `value` (required) | `string` |  |  |
| `onValueChange` | `(value: string) => void` |  |  |
| `aria-label` | `string` |  |  |

### FilterValue

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `placeholder` | `boolean` | `false` |  |

### FilterClear

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `size` | `"3xs" \| "2xs" \| "xs" \| "sm" \| "default" \| "lg" \| "xl" \| "icon-3xs" \| "icon-2xs" \| "icon-xs" \| "icon-sm" \| "icon" \| "icon-lg" \| "icon-xl"` | `"sm"` | 16, 20, 24, 28, 32, 36 and 44px high. The `icon` sizes are squares of the same height. |

## Samples

### Conditions

One pill for each, cut into the field, the comparison, the value and a cross. The comparison and the value open lists.

```tsx
"use client"

import * as React from "react"
import { Add01Icon, CheckmarkCircle02Icon, Store01Icon, UserIcon } from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { Dot } from "ordinalui/dot"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "ordinalui/dropdown-menu"
import {
  Filter,
  FilterClear,
  FilterField,
  FilterItem,
  FilterOperator,
  FilterRemove,
  FilterValue,
} from "ordinalui/filter"
import { Icon } from "ordinalui/icon"
import { orders, people, stages } from "ordinalui/samples/data"

const filterFields = {
  stage: { label: "Stage", icon: CheckmarkCircle02Icon, options: Object.values(stages) },
  person: { label: "Mechanic", icon: UserIcon, options: people.map(({ name }) => ({ label: name, color: undefined })) },
  customer: {
    label: "Customer",
    icon: Store01Icon,
    options: [...new Set(orders.map((order) => order.customer))].map((label) => ({ label, color: undefined })),
  },
}

type Condition = { field: keyof typeof filterFields; operator: string; value?: string }

export function FilterConditionsExample() {
  const [conditions, setConditions] = React.useState<Condition[]>([
    { field: "stage", operator: "is", value: "In progress" },
    { field: "person", operator: "is not", value: "Jonas Lind" },
  ])
  const unused = (["stage", "person", "customer"] as const).filter(
    (key) => !conditions.some(({ field }) => field === key)
  )
  const change = (field: Condition["field"], next: Partial<Condition>) =>
    setConditions((all) => all.map((condition) => (condition.field === field ? { ...condition, ...next } : condition)))
  return (
    <Filter>
      {conditions.map(({ field, operator, value }) => {
        const { label, icon, options } = filterFields[field]
        const color = options.find((option) => option.label === value)?.color
        return (
          <FilterItem key={field}>
            <FilterField>
              <Icon icon={icon} /> {label}
            </FilterField>
            <FilterOperator
              options={["is", "is not"]}
              value={operator}
              onValueChange={(operator) => change(field, { operator })}
            />
            <DropdownMenu>
              <DropdownMenuTrigger render={<FilterValue placeholder={!value} />}>
                {color && <Dot color={color} />}
                {value ?? "Choose"}
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuRadioGroup value={value} onValueChange={(value) => change(field, { value })}>
                  {options.map((option) => (
                    <DropdownMenuRadioItem key={option.label} value={option.label} closeOnClick>
                      {option.label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <FilterRemove
              onClick={() => setConditions((all) => all.filter((condition) => condition.field !== field))}
            />
          </FilterItem>
        )
      })}
      {unused.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="muted" size="sm" />}>
            <Icon icon={Add01Icon} /> Filter
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {unused.map((field) => (
              <DropdownMenuItem key={field} onClick={() => setConditions((all) => [...all, { field, operator: "is" }])}>
                <Icon icon={filterFields[field].icon} /> {filterFields[field].label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
      {conditions.length > 0 && <FilterClear onClick={() => setConditions([])} />}
    </Filter>
  )
}
```

### States

The amber dot marks a change nobody has saved, dashes a filter that is off, grey one you can't change.

```tsx
import { Calendar03Icon, Store01Icon, UserIcon } from "@hugeicons/core-free-icons"
import {
  Filter,
  FilterField,
  FilterItem,
  FilterOperator,
  FilterRemove,
  FilterValue,
} from "ordinalui/filter"
import { Icon } from "ordinalui/icon"

export function FilterStatesExample() {
  return (
    <Filter>
      <FilterItem modified>
        <FilterField>
          <Icon icon={UserIcon} />
          Mechanic
        </FilterField>
        <FilterOperator options={["is"]} value="is" />
        <FilterValue placeholder>Anyone</FilterValue>
        <FilterRemove />
      </FilterItem>
      <FilterItem inactive>
        <FilterField>
          <Icon icon={Store01Icon} />
          Shop
        </FilterField>
        <FilterOperator options={["is"]} value="is" />
        <FilterValue>Harbour</FilterValue>
        <FilterRemove />
      </FilterItem>
      <FilterItem locked>
        <FilterField>
          <Icon icon={Calendar03Icon} />
          Year
        </FilterField>
        <FilterOperator options={["is"]} value="is" />
        <FilterValue>2026</FilterValue>
      </FilterItem>
    </Filter>
  )
}
```

### A value of your own

Any control can sit behind a value: here a range of money.

```tsx
"use client"

import * as React from "react"
import { Invoice01Icon } from "@hugeicons/core-free-icons"
import {
  Filter,
  FilterContent,
  FilterField,
  FilterItem,
  FilterRemove,
  FilterValue,
} from "ordinalui/filter"
import { Icon } from "ordinalui/icon"
import { Popover, PopoverTrigger } from "ordinalui/popover"
import { Slider } from "ordinalui/slider"
import { money } from "ordinalui/samples/data"

export function FilterRangeExample() {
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
```
