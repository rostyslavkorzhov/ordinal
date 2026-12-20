# Footer

Columns of links and the small print.

```tsx
import {
  SiteFooter,
  SiteFooterColumn,
  SiteFooterGroup,
  SiteFooterLink,
} from "ordinalui/site/footer"
```

## Do

- Group the links under four headings at most.

## Accessibility

- It is a landmark. Every column is a list with its heading.

## Parts

- `SiteFooter`: Logo on the left, columns of links on the right, small print below. Takes everything `<footer>` takes.
- `SiteFooterColumn`: Stack two groups in one column by nesting them in a SiteFooterColumn. Takes everything `<div>` takes.
- `SiteFooterGroup`
- `SiteFooterLink`: Takes everything `<a>` takes.

### SiteFooter

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `logo` (required) | `React.ReactNode` |  |  |
| `legal` | `React.ReactNode` |  | Copyright and status, bottom left. |
| `aside` | `React.ReactNode` |  | Social links and the language, bottom right. |
| `navLabel` | `string` | `"Footer"` | The name of the list of links for screen readers. |

### SiteFooterGroup

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` (required) | `string` |  |  |

## Samples

### The end of the page

Columns of links, the address, and one line for the law.

```tsx
import { Bicycle01Icon } from "@hugeicons/core-free-icons"
import {
  SiteFooter,
  SiteFooterColumn,
  SiteFooterGroup,
  SiteFooterLink,
} from "ordinalui/site/footer"
import { Icon } from "ordinalui/icon"

const logo = (
  <a href="#SiteHeader" className="flex items-center gap-2 rounded-sm text-base font-semibold">
    <span className="flex size-7 items-center justify-center rounded-md bg-foreground text-background">
      <Icon icon={Bicycle01Icon} />
    </span>
    Fernhill
  </a>
)

export function SiteFooterColumnsExample() {
  const group = (title: string, links: string[]) => (
    <SiteFooterGroup title={title}>
      {links.map((label) => (
        <SiteFooterLink key={label} href="#SiteFooter">
          {label}
        </SiteFooterLink>
      ))}
    </SiteFooterGroup>
  )
  return (
    <SiteFooter
      logo={logo}
      legal={<span>© 2026 Fernhill Cycles, an invented workshop</span>}
      aside={
        <a href="#SiteFooter" className="text-xs text-foreground/80 hover:text-foreground">
          English
        </a>
      }
    >
      {group("Services", ["Full service", "Repairs", "Fitting", "Storage"])}
      {group("Bikes", ["Rental", "Cargo", "Children", "Second hand"])}
      <SiteFooterColumn>
        {group("Company", ["Team", "Jobs"])}
        {group("Help", ["Questions", "Contact"])}
      </SiteFooterColumn>
      {group("Legal", ["Terms", "Privacy", "Imprint"])}
    </SiteFooter>
  )
}
```
