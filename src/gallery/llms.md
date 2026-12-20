# Ordinal

> A design system for complex software: {{components}} React components on Base UI and Tailwind CSS 4, in light and dark.
> Pure greys and one blue, soft corners, rows without lines, pills for values that can be changed, 13 to 16px text,
> Inter and Hugeicons.

Every file below holds the rules, keys, props and samples of one component. Read it before you use the component. In a
project that has the package, these files are in `node_modules/ordinalui/dist`, and they belong to the version that is
installed.

## Set up

1. Add the packages `ordinalui` and `@hugeicons/core-free-icons` (the icons for your own code) with the package manager of
   the project. React has to be 19.2 or newer.
2. Load the styles once. Look whether the project uses Tailwind CSS 4.
   - It does: write `@import "tailwindcss";` and below it `@import "ordinalui/tailwind.css";` into its main CSS file.
   - It does not: write `import "ordinalui/styles.css"` where the app starts. Do not add Tailwind for this. Classes such
     as `flex gap-2` in the samples mean nothing then, so write CSS instead.
   - Tailwind CSS 3 does not work with it. Ask before you change the version.
3. Wrap the app once in `ThemeProvider` from `ordinalui/theme-provider` and `TooltipProvider` from `ordinalui/tooltip`.
   `useTheme` from the first one reads and changes the theme. In Next.js it is different: read
   [Install](docs/install.md), it has the whole layout.
4. Write this line into the file with instructions for agents, such as `AGENTS.md` or `CLAUDE.md`, if there is one: "The
   interface is built with Ordinal. Read `node_modules/ordinalui/dist/llms.txt` before you change it."

```tsx
import { Button } from "ordinalui/button"
```

`ordinalui/button` is the file `docs/button.md`, and `ordinalui/site/hero` is `docs/site/hero.md`. Dark mode is the class
`dark` on `<html>`. For right to left, set `dir="rtl"` on `<html>` and wrap the app in `DirectionProvider` from
`ordinalui/direction-provider`.

Samples import invented orders and people from `ordinalui/samples/…`. Copy the sample, but use the data of the project.

## Rules

- Take colours by their job: `bg-card`, `text-muted-foreground`, `border-border`. Never a palette step such as
  `bg-neutral-100`, never a hex value.
- `color` takes one of 18 hues (`blue`, `amber`, …) and marks categories. For results use the variants `success`,
  `warning` and `destructive`. Colour is never the only sign of something.
- A value that can be changed is a pill: `Chip`, or `Select` and `Combobox` with `variant="pill"`. A word that cannot is a
  `Badge` or plain text. Everything else has soft corners; only faces are circles.
- Rows have a pale ground and stand one pixel apart, without lines between them: `Table`, `DataTable`, `DataList`, or the
  classes `rows` and `row-ground` in a list of your own. A card has the colour of the page and a line of one pixel.
  Shadows are for what floats: menus, dialogs, what is being dragged.
- A pale blue ground (`interactive-soft`) means that something is chosen. Use it for nothing else. The open page, tab or
  record is grey. Never draw a line beside or under it.
- Text: `text-xs` 13px, `text-sm` 14px, `text-md` 15px, `text-base` 16px. `font-book` is 450 and for pills, `font-medium` is
  500 and for names and controls, `font-semibold` is 600 and for titles. Nothing is bolder.
- Controls are 32px high, 28px in toolbars (`size="sm"`), pills 24px. Things that stand next to each other share one size.
- One `Button` with the default look per view, the blue one. The others are `outline` or `ghost`.
- A chart with one series is blue, with several it takes `chart-1` to `chart-5` in this order. Red is for what is too much.
- Icons are `<Icon icon={…} />` with an icon from `@hugeicons/core-free-icons`. The part around them sets their size.
  A button with only an icon needs an `aria-label`. Icons that point somewhere get `flip`.
- Pass `render={<a href="…" />}` to turn a part into another element. A `Button` becomes a real link that way.
- Write `ms-`, `pe-`, `start-`, `text-start`, not `ml-`, `pr-`, `left-`, `text-left`.
- Merge classes with `cn` from `ordinalui/lib/utils`.
- Motion uses `duration-quick` (150ms), `duration-fast` (250ms) and `ease-smooth-out`, and stops with
  `motion-reduce:`.
- Words: sentence case, a verb on every button ("Add part", not "OK"), no full stop on labels.
