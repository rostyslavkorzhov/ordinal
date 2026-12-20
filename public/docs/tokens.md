# Tokens

Every value has a name, and the name says what the value is for. There are three levels.

| Level     | Example                              | Where it is                                         | Who uses it                        |
| --------- | ------------------------------------ | --------------------------------------------------- | ---------------------------------- |
| Palette   | `neutral-200`                        | Greys and a blue of our own, the rest from Tailwind | Only the next level                |
| Meaning   | `border`, `muted-foreground`         | `tokens/source.mjs`                                 | Components and your app            |
| Component | `--surface-hover`, `--sidebar-width` | The component itself                                | That component and what lies in it |

Use the middle level. `bg-muted` is right in both themes and follows when somebody changes the system. `bg-neutral-100`
does neither.

## How to read a name

A name starts with the thing, then the kind, then the state. `foreground` is always the text or the icon on it.

- `interactive`: the accent.
- `interactive-soft`: a pale ground in the accent. It means that something is chosen.
- `interactive-soft-hover`: the same ground under the pointer.
- `interactive-foreground`: words in the accent, such as a link. They can be read on that ground, too.

## Which ground

The greys are pure: there is no blue in them, in light or in dark.

| For                                      | Token                        |
| ---------------------------------------- | ---------------------------- |
| The page, cards, widgets, paper          | `background`, `card`         |
| The frame around the page                | `desk`, `sidebar`            |
| Columns of a board, pale cards           | `subtle`                     |
| Menus, popovers, dialogs                 | `popover`                    |
| Tiles, tracks, the desk behind paper     | `muted`                      |
| The heading of a group of rows, a lane   | `band`                       |
| A row under the pointer                  | `row-hover`                  |
| The open page, tab or record             | `row-current`                |
| What is chosen                           | `interactive-soft`           |
| A value that can be changed              | `pill`, `pill-hover`         |
| Buttons, fields and answers with an edge | `control`, `control-hover`   |
| A grey field                             | `field`, `field-hover`       |
| Today, this minute                       | `now`, with `now-foreground` |
| A word that was found or marked          | `highlight`                  |

On a dark page it is turned around: the page is the darkest ground, and what lies above it is lighter.

A row has no ground until the pointer is on it, it is open or it is chosen. These greys and the ones of pills are
see-through, so they fit on a page, on a card and in a menu. If an app wants a ground under every row, it sets
`--row: var(--band)` on the list or on the whole page.

## Which grey

| For                          | Text                  | Surface              | Line            |
| ---------------------------- | --------------------- | -------------------- | --------------- |
| What people came for         | `foreground`          | `background`, `card` | `strong-border` |
| What explains it             | `muted-foreground`    | `muted`              | `border`        |
| What is only there if needed | `subtle-foreground`   | `subtle`             | `subtle-border` |
| What cannot be used now      | `disabled-foreground` | `field-off`          | `border`        |

## Hues

Eighteen hues mark categories: a stage, a tag, a person. Components take them as `color`. In your own parts, one class
sets the hue and the others use it.

```tsx
<Badge color="amber">Waiting</Badge>

<span className="hue-amber rounded-sm bg-hue-soft px-1.5 text-hue-soft-foreground">Waiting</span>
```

| For                                       | Fill     | Text or icon      |
| ----------------------------------------- | -------- | ----------------- |
| Chips and badges                          | `soft`   | `soft-foreground` |
| Areas that lie on lines, as in a calendar | `tint`   | `tint-foreground` |
| Faces without a picture                   | `soft`   | `soft-foreground` |
| A label in the full colour                | `fill`   | white             |
| Dots and bars                             | `solid`  |                   |
| A wash over a larger area                 | `subtle` | `foreground`      |
| Icons on a plain surface                  |          | `icon`            |

The same thing has the same hue everywhere. Keep the list in one file of your app.

## Colours of a chart

One kind of thing is blue, and what it is compared with is grey. Several kinds take `chart-1` to `chart-5` in this
order: blue, orange, teal, violet, pink. Neighbours in it can be told apart by people who see red and green alike.
`ordinalui/lib/tokens` has the same five as hues in `chartOrder`, and in `chartColors` what to draw a hue with. A legend
uses the same colours. Never start again after the fifth: put the rest into “Other”. Red is for what is too much. A
stage or a result keeps the colour it has everywhere else.

## Surfaces that answer

A quiet button takes its hover colour from the surface it lies on. Menus, bars and messages set `--surface-hover`,
`--surface-active` and `--surface-hover-foreground` for everything in them. On a coloured area of your own, set
`data-status-surface` to `success` or `warning`.

## The colour behind a part

Some parts cut a gap around themselves: the dot on a face, faces that overlap, a point on a line. The gap has to have
the colour of what lies behind. Pages, cards, popups and bars say which one that is with `--ground`, and the parts use
`bg-ground`, `ring-ground` or `border-ground`. A surface of your own should say it too.

```tsx
<div className="rounded-xl bg-muted p-4 [--ground:var(--muted)]">
  <AvatarGroup>…</AvatarGroup>
</div>
```

## In the dark

Components do not know which theme they are in. What differs is a token with two values, so `bg-control` is white on a
light page and a see-through grey on a dark one. Do the same in your app. A `dark:` class has to be repeated for every
state: `dark:bg-field` also beats `aria-pressed:bg-muted`, and then a pressed button in the dark looks like any other.

## One part in the other theme

Everything inside a part with the class `light` is light, also on a dark page. That is for a sheet people check before
they print it. What is printed is always dark on white. The class `dark` does the opposite, for a dark part on a light
page.

```tsx
<DocumentSheet className="light">…</DocumentSheet>
```

A menu opens at the end of the page, outside that part. Give its content the same class, for example
`<SelectContent className="light">`.

## Change a value

For the whole system, edit `tokens/source.mjs` and run `npm run tokens`. That writes the stylesheets, the list for code
and the two files for Figma.

The accent is a scale: the main button, the focus, links and what is chosen all name a step of `blue`. Its eleven steps
stand at the top of that file. Change them, and the whole system follows.

For one app, set the variable after the import.

```css
@import "tailwindcss";
@import "ordinalui/tailwind.css";

:root {
  --radius: 8px;
  --border: var(--color-neutral-300);
}
.dark {
  --border: var(--color-neutral-700);
}
```

## In Figma

Import `tokens/figma/light.tokens.json` and `tokens/figma/dark.tokens.json` as two modes of one collection. The names
are the same as in the code.
