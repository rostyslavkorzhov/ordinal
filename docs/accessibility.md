# Accessibility

What the components do by themselves, what is left for you, and where the system knowingly falls short.

## What you get

- Everything works with the keyboard. The keys of each component are on its page.
- What has the focus gets a blue edge with a pale glow. In rows, cells and boxes that scroll, the line lies inside. It
  is there for everybody who uses the keyboard.
- Menus, dialogs and popovers hold the focus while they are open and give it back when they close.
- Results that appear by themselves are read out: messages, errors, the number of rows, a card that was moved.
- Nothing moves for people who have asked for less motion.
- A stage can be told without its colour: its ring is dotted, closes, and gets a tick.
- Text can be made twice as large, and the page can be 320px wide, without losing anything.

Every sample in the documentation is checked by machine on a wide screen, on a phone in dark colours, from right to left and
in high contrast, each time with its popups open. One of the tests gives the focus to everything that can take it, and
looks whether it can be seen.

## What is left for you

- A button with only an icon needs an `aria-label`. Say what it does, not what it shows: “Delete”, not “Bin”.
- A field needs a label. Tie it with `htmlFor` and `id`, or use `aria-label` when the label is not visible.
- Headings count down without a gap. `Heading` takes the look from `size` and the level from `as`.
- Never say something with colour alone. Add a word or a sign.
- What is chosen needs more than its pale blue ground: a ticked box, `aria-selected` or `aria-current`.
- Lists that show the first hundred of many rows have to say so.

## Colours below the recommended contrast

Text that people read is above the values that WCAG 2 recommends for level AA. These pairs are not, and that is a
decision: the blue is the one that was chosen for this system, and a field is also told by its label and its place.
Where level AA is required, change the token. Nothing else has to change. For the blue, `primary` with the step
`blue-700` is enough.

<!-- contrast -->

| What                     | Token                    | Light   | Dark     | Recommended |
| ------------------------ | ------------------------ | ------- | -------- | ----------- |
| Placeholders and hints   | `subtle-foreground`      | 3.9 : 1 | 5.2 : 1  | 4.5 : 1     |
| Titles in a sidebar      | `subtle-foreground`      | 3.6 : 1 | 4.9 : 1  | 4.5 : 1     |
| White on red             | `destructive-foreground` | 4.7 : 1 | 3.4 : 1  | 4.5 : 1     |
| White on the main button | `primary-foreground`     | 3.4 : 1 | 3.4 : 1  | 4.5 : 1     |
| Edges of fields          | `input`                  | 1.3 : 1 | 1.5 : 1  | 3.0 : 1     |
| A switch that is off     | `switch-off`             | 1.4 : 1 | 1.8 : 1  | 3.0 : 1     |
| The warning sign         | `warning-icon`           | 1.9 : 1 | 10.0 : 1 | 3.0 : 1     |
| Orange in a chart        | `chart-2`                | 2.8 : 1 | 6.6 : 1  | 3.0 : 1     |
| Teal in a chart          | `chart-3`                | 2.4 : 1 | 5.2 : 1  | 3.0 : 1     |
| Pink in a chart          | `chart-5`                | 2.7 : 1 | 5.3 : 1  | 3.0 : 1     |

<!-- /contrast -->

## On paper

What is printed is dark on white, also from a dark page. The grounds of rows are not printed by most browsers, so a list
gets thin lines there.

## Touch

Small controls react in a larger area than they show. The utilities `hit-area-1` to `hit-area-3` add 4, 8 or 12 pixels
on every side, `touch-area-*` only on touch screens.

## High contrast

Windows can replace all colours with a few that people have chosen themselves. Fills and shadows are gone then.
`src/styles/forced-colors.css` draws edges, lines between rows, chosen items, handles and the focus again with the
colours of the system.

In your own parts, never let a fill alone say what is chosen. Where a colour is the information, as in a chart or a
swatch, keep it with the class `forced-color-adjust-none`.
