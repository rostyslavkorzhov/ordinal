# Pagination

Moves through numbered pages.

```tsx
import {
  Pagination,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "ordinalui/pagination"
```

## Do

- Use it where people come back to a certain page.

## Avoid

- Long lists of records. `onMore` of the `data-table` loads them while people scroll.

## Accessibility

- The page that is shown is marked as the current one.

## Parts

- `Pagination`: A row of pages. Every part inside is an entry of the list, so there is nothing to wrap. Takes everything `<nav>` takes.
- `PaginationLink`: One page, by its number. The one that is shown has a grey ground, like the active tab. Takes everything `<a>` takes.
- `PaginationPrevious`: Takes everything `<a>` takes.
- `PaginationNext`: Takes everything `<a>` takes.
- `PaginationEllipsis`: Stands for the pages that are left out. Takes everything `<li>` takes.

### PaginationLink

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `current` | `boolean` | `false` | This page is the one that is shown. |
| `size` | `"3xs" \| "2xs" \| "xs" \| "sm" \| "default" \| "lg" \| "xl" \| "icon-3xs" \| "icon-2xs" \| "icon-xs" \| "icon-sm" \| "icon" \| "icon-lg" \| "icon-xl"` | `"icon"` | 16, 20, 24, 28, 32, 36 and 44px high. The `icon` sizes are squares of the same height. |

### PaginationPrevious

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `current` | `boolean` |  | This page is the one that is shown. |
| `text` | `string` | `"Previous"` | The word next to the arrow. |

### PaginationNext

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `current` | `boolean` |  | This page is the one that is shown. |
| `text` | `string` | `"Next"` | The word next to the arrow. |

## Samples

### For results that people leave and come back to

A list they work through should scroll instead.

```tsx
import {
  Pagination,
  PaginationEllipsis,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "ordinalui/pagination"

export function PaginationBasicExample() {
  return (
    <Pagination className="mx-0 w-fit">
      <PaginationPrevious href="#Pagination" />
      <PaginationLink href="#Pagination">1</PaginationLink>
      <PaginationLink href="#Pagination" current>
        2
      </PaginationLink>
      <PaginationLink href="#Pagination">3</PaginationLink>
      <PaginationEllipsis />
      <PaginationNext href="#Pagination" />
    </Pagination>
  )
}
```
