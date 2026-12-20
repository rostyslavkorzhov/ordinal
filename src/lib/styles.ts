/**
 * The rules that repeat across components, written once.
 * Change the focus ring, the menu item or the control sizes here and every component follows.
 */

/** Solid border plus a 3px ring at 30%. */
export const focusRing = "outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"

/** A wrong value has a red edge, a right one a green edge. The ring comes with the focus, like everywhere, in the same colour. */
export const invalidRing = "aria-invalid:border-destructive aria-invalid:ring-(--wrong-glow)"
export const validRing = "data-valid:border-success-foreground data-valid:ring-(--right-glow)"

/** For a frame around a field and other things: it lights up when the field in it has the focus. */
export const focusInside = "focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30"

/**
 * What buttons and toggles have in common before they get a size and a colour: one centred line nobody can select.
 * Switched off, they are half as strong. A field that is pale as a whole sets --pale to 1 for the buttons in it.
 */
export const pressable = [
  "inline-centered cursor-pointer font-medium whitespace-nowrap transition-all select-none",
  "disabled:pointer-events-none disabled:opacity-(--pale,50%) [&_svg]:pointer-events-none",
].join(" ")

/** Every field that is switched off lies on grey. */
export const fieldOff = "disabled:bg-field-off"

/** What the fields people type into have in common: a quiet hint, and what they look like when they are switched off. */
export const typable = `border transition-colors placeholder:text-subtle-foreground disabled:opacity-50 ${fieldOff}`

/**
 * A checkbox or a radio button without its shape. Empty, it is white, so that it stands out on a grey row. It can be hit 8px
 * above and below it and 12px to its sides.
 */
export const tickBox = [
  "peer hit-sides shrink-0 cursor-pointer border border-small-border bg-control duration-quick ease-out",
  "transition-[color,background-color,border-color,box-shadow] data-disabled:cursor-not-allowed data-disabled:opacity-50",
  "aria-invalid:chosen:border-destructive aria-invalid:chosen:bg-destructive aria-invalid:chosen:text-destructive-foreground",
].join(" ")

/** A link in running text, for parts that take any content. */
export const linksInside = "[&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground"

/** The same for one line of help under a field or a title: only the links right inside it. */
export const linksBelow = "*:[a]:underline *:[a]:underline-offset-4 *:[a]:hover:text-foreground"

/** A form around the parts of a dialog, a sheet or a card takes no part in their layout. The distances stay. */
export const formInside = "*:[form]:contents"

/** Over the page, and out of the way of the pointer as soon as it closes. */
export const layer = "fixed z-50 outline-none data-closed:pointer-events-none"

/** The page behind a dialog, a sheet or a menu that comes up from the bottom: a little darker, and out of focus. */
export const scrim = `${layer} inset-0 bg-overlay backdrop-blur-xs`

/** Heights shared by buttons, inputs, selects and toggles: 24, 28, 32 and 36px. */
export const controlSize = {
  xs: "h-6 rounded-sm text-xs icons-12",
  sm: "h-7 rounded-md text-xs icons-16",
  default: "h-8 rounded-lg text-sm icons-16",
  lg: "h-9 rounded-lg text-sm icons-16",
} as const

/** Clickable surfaces. Ghost reads --surface-hover so the surface underneath can retune it. */
export const actionSurface = {
  outline: "border-input bg-control lit:text-foreground hover:bg-control-hover aria-expanded:bg-control-hover",
  ghost:
    "hover:bg-(--surface-hover) hover:text-(--surface-hover-foreground) aria-expanded:bg-(--surface-active) aria-expanded:text-(--surface-hover-foreground)",
} as const

/**
 * A pill: the ground of a value that can be changed. Chips, selects and everything else that opens what the value could be
 * share it. A colour lies on the ground of the page, so that it stays the same on a row that is selected.
 */
export const pillSurface = {
  default: "border-transparent tinted text-foreground [--tint:var(--pill)] pill-lit:[--tint:var(--pill-hover)]",
  colored:
    "border-transparent bg-background tinted text-hue-soft-foreground [--tint:var(--hue-soft)] pill-lit:[--tint:var(--hue-soft-hover)]",
} as const

/** The track of a segment, and the choice that is raised in it. Tabs can look like one, too. */
export const segmentTrack = "bg-segment p-0.5"
export const segmentThumb = "bg-segment-thumb ring-1 ring-segment-thumb-border"

/** Surfaces people type into. */
export const fieldSurface = {
  outline: "border-input bg-control",
  base: "border-border bg-field",
  subtle: "border-transparent bg-field",
  ghost: "border-transparent bg-transparent",
  /** Only the words. Whatever is around them shows the focus. */
  inline: "rounded-none border-0 bg-transparent ring-0!",
} as const

/** Ghost controls inside a popup highlight with the accent instead of the muted fill. */
export const popupScope =
  "[--surface-active:var(--accent)] [--surface-hover-foreground:var(--surface-hover-foreground-default)] [--surface-hover:var(--accent)]"

/**
 * Every floating surface: 12px radius, so that the 8px of a row 4px inside it run parallel; a thin ring and a wide, soft
 * shadow.
 */
export const popupSurface = `z-50 rounded-xl ground-popover text-popover-foreground shadow-floating ring-1 ring-popover-border outline-none ${popupScope}`

/** Pins a positioned popup to the bottom edge of the screen, whatever its trigger does. */
export const drawerPositioner =
  "fixed! inset-x-0! top-auto! bottom-0! isolate z-50 w-full! transform-none! outline-none"

/** The surface of a menu or a popover that comes up from the bottom edge of a phone. */
export const drawerSurface =
  "max-h-[80dvh] w-full max-w-none min-w-0 overflow-x-hidden overflow-y-auto overscroll-contain rounded-t-3xl border-t ground-popover text-popover-foreground outline-none [--available-height:80dvh] [--available-width:100vw]"

export const menuScroll =
  "max-h-(--available-height) overflow-x-hidden overflow-y-auto [scrollbar-color:var(--popover-border)_transparent] [scrollbar-width:thin] data-closed:overflow-hidden"

/** Icon, words and tick, side by side. `menu-row` in base.css gives them their colours. */
export const menuItemLayout = [
  "hstack menu-row gap-2",
  "icons-16 [&_svg]:pointer-events-none",
  // With a second line, the icon and the tick stay next to the first one.
  "has-data-[slot=menu-item-description]:items-start has-data-[slot=menu-item-description]:[&>:is(svg,[data-slot$=indicator],[data-slot$=checkbox])]:mt-0.5",
].join(" ")

/** One row in any menu: 32px high, 8px from the edge, 8px radius, highlighted with the accent. */
export const menuItem = [
  menuItemLayout,
  "relative min-h-8 cursor-pointer rounded-md py-1.5 ps-2 pe-3 text-sm font-medium outline-none select-none",
  "focus:bg-accent focus:text-accent-foreground data-highlighted:bg-accent data-highlighted:text-accent-foreground",
  "data-disabled:cursor-not-allowed data-disabled:opacity-50",
].join(" ")

/**
 * The small button at the end of a row in a searchable list. Show it with `flex` on the highlighted row. Elsewhere it is
 * not only invisible but gone, so that the Tab key goes from the search to the button of that row.
 */
export const menuItemAction =
  "absolute inset-y-0 end-2 hidden items-center transition-opacity starting:opacity-0 focus-within:flex has-[>[aria-expanded=true]]:flex has-[>[data-popup-open]]:flex [@media(hover:none)]:flex"

export const menuItemDestructive =
  "data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive-soft data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:data-highlighted:bg-destructive-soft data-[variant=destructive]:data-highlighted:text-destructive data-[variant=destructive]:[&>svg:not([class*='text-'])]:text-destructive"

export const menuLabel = "px-2 py-1 small-print font-medium"
export const menuSeparator = "pointer-events-none -mx-1 my-1 border-t border-popover-border"
export const menuShortcut = "ms-auto small-print"

/** The tick at the end of a selected row. */
export const menuCheck = "pointer-events-none absolute end-3 centered size-4"
