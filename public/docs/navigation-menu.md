# Navigation menu

Links of a website, with panels that open below.

```tsx
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "ordinalui/navigation-menu"
```

## Do

- Use it on a website for what does not fit on one line.

## Avoid

- An app. That is the `sidebar`.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Enter` `Space` `↓` | Opens the panel. |
| `←` `→` | The entry before and after. |
| `Esc` | Closes the panel. |

## Parts

- `NavigationMenu`: The bar. All panels open in one surface under it, which moves and changes its size from one to the next. Takes everything `Base UI NavigationMenu.Root` takes.
- `NavigationMenuList`
- `NavigationMenuItem`
- `NavigationMenuTrigger`: Takes everything `Base UI NavigationMenu.Trigger` takes.
- `NavigationMenuContent`: A panel. It slides in from the side of the entry the pointer has come from, and the last one leaves to the other. Takes everything `Base UI NavigationMenu.Content` takes.
- `NavigationMenuLink`: Takes everything `Base UI NavigationMenu.Link` takes.

### NavigationMenu

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `align` | `Align` | `"start"` | Which edge of the trigger it lines up with. |

### NavigationMenuLink

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `inBar` | `boolean` | `false` | For a link in the bar itself. It looks like its neighbours that open a panel. |

## Samples

### For a website header

Panels open under the bar and share one surface.

```tsx
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "ordinalui/navigation-menu"

export function NavigationMenuBasicExample() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Services</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-80 gap-1">
              {[
                ["Full service", "Everything cleaned, set and checked"],
                ["Repairs", "Most are ready the same day"],
                ["Fitting", "Find the right size and position"],
              ].map(([title, text]) => (
                <li key={title}>
                  <NavigationMenuLink href="#NavigationMenu" className="flex-col items-start gap-0.5">
                    <span className="text-sm font-medium">{title}</span>
                    <span className="text-xs text-muted-foreground">{text}</span>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#NavigationMenu" inBar>
            Prices
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
```
