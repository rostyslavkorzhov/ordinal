# Header

The bar at the top, with menus and a sheet on phones.

```tsx
import { SiteHeader, SiteNav, SiteNavLink, SiteNavMenu } from "ordinalui/site/header"
```

## Do

- Five links at most, and one button.

## Accessibility

- On phones the menu is a sheet with the same links.

## Parts

- `SiteHeader`: The 72px bar. Over a hero it is see-through. Once the page has scrolled past `solidAfter` pixels, what passes under it blurs away, a little at first and more towards the top, so there is no line between the bar and the page. Give it the `dark` class while it sits on a dark hero. Takes everything `<header>` takes.
- `SiteNav`: Put SiteNavLink and SiteNavMenu inside. Takes everything `NavigationMenu` takes.
- `SiteNavLink`: Takes everything `NavigationMenuLink` takes.
- `SiteNavMenu`

### SiteHeader

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `logo` (required) | `React.ReactNode` |  |  |
| `nav` | `React.ReactNode` |  |  |
| `actions` | `React.ReactNode` |  |  |
| `menu` | `React.ReactNode` |  | What the menu button shows on a phone. Usually the same links as `nav`. |
| `menuLabel` | `string` | `"Menu"` | The name of the menu button and of what it opens. |
| `solidAfter` | `number` | `8` |  |
| `position` | `"fixed" \| "sticky" \| "static"` | `"fixed"` | `static` scrolls away with the page. |

### SiteNavMenu

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `label` (required) | `string` |  | The name of the menu on the bar. |

## Samples

### The bar

72 pixels high and see-through until the page scrolls under it.

```tsx
import { Bicycle01Icon } from "@hugeicons/core-free-icons"
import { SiteHeader, SiteNav, SiteNavLink, SiteNavMenu } from "ordinalui/site/header"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"
import { NavigationMenuLink } from "ordinalui/navigation-menu"

const logo = (
  <a href="#SiteHeader" className="flex items-center gap-2 rounded-sm text-base font-semibold">
    <span className="flex size-7 items-center justify-center rounded-md bg-foreground text-background">
      <Icon icon={Bicycle01Icon} />
    </span>
    Fernhill
  </a>
)

export function SiteHeaderBarExample({
  position = "static",
  className,
}: {
  position?: "static" | "fixed"
  className?: string
}) {
  return (
    <SiteHeader
      position={position}
      className={className}
      logo={logo}
      nav={
        <SiteNav>
          <SiteNavMenu label="Services">
            <ul className="grid w-80 gap-1">
              {[
                ["Full service", "Everything cleaned, set and checked"],
                ["Repairs", "Most are ready the same day"],
                ["Fitting", "Find the right size and position"],
              ].map(([title, text]) => (
                <li key={title}>
                  <NavigationMenuLink href="#SiteHeader" className="flex-col items-start gap-0.5">
                    <span className="text-sm font-medium">{title}</span>
                    <span className="text-xs text-muted-foreground">{text}</span>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </SiteNavMenu>
          <SiteNavLink href="#SiteHeader">Prices</SiteNavLink>
          <SiteNavLink href="#SiteHeader">For companies</SiteNavLink>
          <SiteNavLink href="#SiteHeader">Journal</SiteNavLink>
        </SiteNav>
      }
      actions={<Button size="sm">Book a slot</Button>}
      menu={["Services", "Prices", "For companies", "Journal"].map((label) => (
        <a key={label} href="#SiteHeader" className="rounded-md px-2 py-2 hover:bg-muted">
          {label}
        </a>
      ))}
    />
  )
}
```
