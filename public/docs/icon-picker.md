# Icon picker

A searchable grid of icons with a row of colours.

```tsx
import { IconPicker } from "ordinalui/icon-picker"
```

## Do

- Give every icon a few `keywords`, so that "bike" finds "cargo".

## Keyboard

| Keys | What they do |
| --- | --- |
| `↓` | From the search into the icons. |
| `←` `→` `↑` `↓` | Moves between the icons. |
| `Enter` | Picks the icon. |

## Parts

- `IconPicker`: A searchable grid of icons, with a row of hues when `onColorChange` is set. Put it in a flush popover. Takes everything `<div>` takes.

### IconPicker

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `icons` (required) | `PickerIcon[]` |  |  |
| `value` | `string` |  |  |
| `onValueChange` (required) | `(name: string) => void` |  |  |
| `color` | `Hue` |  | One of the 18 hues. |
| `onColorChange` | `(color: Hue) => void` |  |  |
| `colors` | `readonly Hue[]` |  | The hues people can choose. All 18 unless it is set. |
| `columns` | `number` | `8` |  |
| `placeholder` | `string` | `"Search icons"` |  |
| `label` | `string` | `"Icons"` | The name of the button. |

## Types

### PickerIcon

| Field | Type |  |
| --- | --- | --- |
| `name` (required) | `string` |  |
| `icon` (required) | `IconSvgElement` |  |
| `keywords` | `string` | Other words people may search for. |

## Samples

### Symbol and colour of a record

Search by name or by what it stands for.

```tsx
"use client"

import * as React from "react"
import {
  BicycleIcon,
  Calendar03Icon,
  Coins01Icon,
  DeliveryTruck01Icon,
  File01Icon,
  Folder01Icon,
  Invoice01Icon,
  Location01Icon,
  Mail01Icon,
  Package01Icon,
  Search01Icon,
  Settings01Icon,
  Shield01Icon,
  Task01Icon,
  UserIcon,
  UserMultiple02Icon,
  WarehouseIcon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"
import { IconPicker, type PickerIcon } from "ordinalui/icon-picker"
import { Popover, PopoverContent, PopoverTrigger } from "ordinalui/popover"
import { hues, type Hue } from "ordinalui/lib/tokens"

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

export function IconPickerBasicExample() {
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
```
