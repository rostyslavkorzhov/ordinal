# Right to left

Arabic, Hebrew, Persian and Urdu are read from the right. The whole layout turns around with them.

## Switch it on

It takes two things: the attribute for the styles and the provider for the arrow keys and popups.

```tsx
import { DirectionProvider } from "ordinalui/direction-provider"

document.documentElement.dir = "rtl"

export function App({ children }: { children: React.ReactNode }) {
  return <DirectionProvider direction="rtl">{children}</DirectionProvider>
}
```

## What turns and what does not

| Turns around                     | Stays                                 |
| -------------------------------- | ------------------------------------- |
| Layout, menus, tables, steps     | Charts and their axes, maps           |
| Arrows that mean forward or back | Clocks, ticks, signs for playing      |
| Progress bars and sliders        | Phone numbers, codes, addresses, keys |

## In your own parts

- Write `ms-2`, `pe-4`, `start-0`, `border-s`, `text-start`, not `ml-2`, `pr-4`, `left-0`, `border-l`, `text-left`.
- An icon that points somewhere gets `flip`: `<Icon flip icon={ArrowRight01Icon} />`.
- Sides are `inline-start` and `inline-end`. `left` and `right` mean exactly that and do not turn.
- Put codes and numbers with signs into `<bdo dir="ltr">`, so that they keep their order.
- Text that people have typed gets `dir="auto"` together with the class `text-match-parent`. It is read in its own
  direction and stands on the right side of the page.
- Where such a text is cut off after a few lines with `line-clamp`, put a `<bdi>` around the words instead. Then the
  three dots stay at the end of the line.
