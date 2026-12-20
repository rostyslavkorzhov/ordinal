# Breadcrumb

The path to the current page.

```tsx
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from "ordinalui/breadcrumb"
```

## Do

- Start with the list the record came from. The last entry is the page itself and not a link.

## Avoid

- More than four entries. Fold the middle into a menu behind three dots.

## Accessibility

- It is a landmark with the name "breadcrumb"; the last entry is marked as the current page.

## Parts

- `Breadcrumb`: The way back up, from the outermost place to this page. Takes everything `<nav>` takes.
- `BreadcrumbList`: One line of 13px text. Parents shrink first, down to 30px; the current page keeps its space. It starts 4px early, so that the first word lines up with what is below it and the ground of a hovered link reaches past the line. Takes everything `<ol>` takes.
- `BreadcrumbItem`: Takes everything `<li>` takes.
- `BreadcrumbLink`: A place further up. Takes everything `<a>` takes.
- `BreadcrumbPage`: This page. Takes everything `<span>` takes.
- `BreadcrumbSeparator`: A small arrow. Pass another sign as children. Takes everything `<li>` takes.
- `BreadcrumbEllipsis`: Stands in for hidden parents. Where people should still reach them, use a menu with a button instead. Takes everything `<span>` takes.

### BreadcrumbEllipsis

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `label` | `string` | `"More"` | What screen readers hear. |

## Samples

### Where you are

Every step but the last is a link.

```tsx
import { MoreHorizontalIcon, Wrench01Icon } from "@hugeicons/core-free-icons"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "ordinalui/breadcrumb"
import { Button } from "ordinalui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "ordinalui/dropdown-menu"
import { Icon } from "ordinalui/icon"

export function BreadcrumbPathExample() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#Breadcrumb">
            <Icon icon={Wrench01Icon} />
            <span>Orders</span>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="muted" size="icon-xs" aria-label="Levels in between" />}>
              <Icon icon={MoreHorizontalIcon} />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Harbour Street</DropdownMenuItem>
              <DropdownMenuItem>Halden Couriers</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>WO-1042</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
```

### In a list of results, where the path only says which is which

The dots stand for what is left out.

```tsx
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "ordinalui/breadcrumb"

export function BreadcrumbShortExample() {
  return (
    <ul className="flex flex-col gap-1">
      {[
        ["Harbour Street", "Full service"],
        ["Mill Lane", "Replace the bottom bracket"],
      ].map(([shop, title]) => (
        <li key={shop}>
          <Breadcrumb aria-label={`Path to ${title}`}>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#Breadcrumb">{shop}</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbEllipsis />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage aria-current={undefined}>{title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </li>
      ))}
    </ul>
  )
}
```
