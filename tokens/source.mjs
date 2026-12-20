// The single source of truth for every token. Run `npm run tokens` after editing.
// Colour values name a palette step ("neutral-200"), another token ("{border}"), either of them with an opacity
// ("green-500/15", "{foreground}/5"), or a literal "#ffcb00" or "oklch(…)". [name, light, dark, what it is for]

// Two scales of our own. The greys are pure: there is no other colour in them, so the blue of what is chosen is the only
// blue on a page. The other colours are Tailwind's.
export const paletteOverrides = {
  "neutral-50": ["oklch(98.4% 0 0)", "The quietest fill."],
  "neutral-100": ["oklch(97% 0 0)", "The frame around the work."],
  "neutral-200": ["oklch(94.3% 0 0)", "Thin lines."],
  "neutral-300": ["oklch(87% 0 0)", "Lines that have to be seen."],
  "neutral-400": ["oklch(60% 0 0)", "Placeholders."],
  "neutral-500": ["oklch(50.5% 0 0)", "Labels and resting icons."],
  "neutral-600": ["oklch(42% 0 0)", "Body copy that steps back."],
  "neutral-700": ["oklch(34% 0 0)", "Words in a menu."],
  "neutral-800": ["oklch(26.9% 0 0)", "The current item on a dark page."],
  "neutral-900": ["oklch(22.2% 0 0)", "Boards and menus on a dark page."],
  "neutral-950": ["oklch(20.5% 0 0)", "Words. Softer than black. The frame around a dark page."],
  "neutral-975": ["oklch(16.8% 0 0)", "The dark page."],
  "blue-50": ["oklch(96.6% 0.019 252)", "A selected row."],
  "blue-100": ["oklch(93.6% 0.035 252)", "An entry in a calendar."],
  "blue-200": ["oklch(88.2% 0.061 252.5)", "The same, hovered."],
  "blue-300": ["oklch(80.9% 0.107 252.5)", "Links on a dark page, hovered."],
  "blue-400": ["oklch(72% 0.158 252.8)", "Hover on a dark page."],
  "blue-500": ["oklch(63.4% 0.201 253.7)", "The one blue. Screens without Display P3 show #0089ff."],
  "blue-600": ["oklch(56.5% 0.2 255)", "Hover."],
  "blue-700": ["oklch(50% 0.185 255.8)", "Pressed."],
  "blue-800": ["oklch(43% 0.155 256)", "Words on a pale blue."],
  "blue-900": ["oklch(37.5% 0.125 256)", "Words on an entry in a calendar."],
  "blue-950": ["oklch(28% 0.07 258)", "A selected row on a dark page."],
}

export const color = {
  Surfaces: [
    ["background", "white", "neutral-975", "The page, and the panel the work lies on."],
    ["background-active", "neutral-200", "neutral-800", "Pressed or selected state on the page."],
    ["desk", "neutral-100", "neutral-950", "The frame of the window. The panel with the work lies on it."],
    ["card", "white", "neutral-975", "Cards and widgets. They have the colour of the page, and a thin line."],
    ["card-foreground", "{foreground}", "{foreground}", "Text on a card."],
    ["card-hover", "neutral-50", "neutral-950", "Hover on a clickable card."],
    ["popover", "white", "neutral-900", "Menus, popovers, dialogs."],
    ["popover-foreground", "neutral-700", "neutral-300", "Default text in a menu. Headings use foreground."],
    ["subtle", "neutral-50", "neutral-900", "The quietest fill: boards, side panels."],
    ["muted", "neutral-100", "neutral-800", "Tracks, tiles, quiet fills."],
    ["accent", "neutral-100", "oklch(30% 0 0)", "The highlighted item in a menu or list."],
    ["accent-foreground", "{foreground}", "{foreground}", "Text on the highlighted item."],
    ["overlay", "black/10", "black/40", "Over the page while a dialog is open. The page is blurred, too."],
    ["skeleton", "{foreground}/7", "{foreground}/8", "Loading placeholders."],
  ],
  Rows: [
    ["row", "{foreground}/3", "{foreground}/3.5", "The ground of a row. See-through, so it works on any surface."],
    ["row-hover", "{foreground}/5", "{foreground}/6", "A row under the pointer."],
    ["row-current", "{foreground}/7", "{foreground}/10", "The row whose record is open."],
    ["pill", "{foreground}/5", "{foreground}/8", "A value that can be changed."],
    ["pill-hover", "{foreground}/9", "{foreground}/13", "The same under the pointer, or with its menu open."],
    ["row-pill", "{background}", "{foreground}/8", "A pill on a row."],
    ["row-pill-hover", "neutral-200", "{foreground}/13", "The same under the pointer."],
  ],
  Text: [
    ["foreground", "neutral-950", "oklch(94.5% 0 0)", "Primary text and icons."],
    [
      "strong-foreground",
      "neutral-600",
      "oklch(80% 0 0)",
      "Text that steps back a little and is still read as a whole.",
    ],
    ["muted-foreground", "neutral-500", "oklch(71% 0 0)", "Labels, descriptions, resting icons."],
    ["subtle-foreground", "neutral-400", "oklch(62% 0 0)", "Placeholders, row numbers."],
    ["disabled-foreground", "oklch(80% 0 0)", "oklch(43% 0 0)", "Text on a disabled control."],
  ],
  Lines: [
    ["border", "neutral-200", "oklch(27.7% 0 0)", "Default line."],
    ["subtle-border", "neutral-100", "oklch(23.5% 0 0)", "Dividers inside a surface."],
    ["strong-border", "neutral-300", "oklch(38% 0 0)", "Hovered or dropped-on edges."],
    ["popover-border", "neutral-200", "oklch(31.5% 0 0)", "Edge and dividers of floating surfaces."],
    ["input", "oklch(90.5% 0 0)", "oklch(32.5% 0 0)", "Edge of inputs and outline controls."],
    ["small-border", "{input}", "{strong-border}", "Edge of small boxes: checkboxes, radio buttons, keys."],
    ["ring", "blue-500", "blue-500", "Focus ring. Used at 30% with a solid border."],
    ["grip", "oklch(74% 0 0)", "oklch(46% 0 0)", "Drag handles."],
  ],
  Actions: [
    ["primary", "blue-500", "blue-500", "The main action."],
    ["primary-hover", "oklch(59% 0.198 254.4)", "oklch(59% 0.198 254.4)", "The main action under the pointer."],
    ["primary-active", "oklch(55% 0.19 255)", "oklch(55% 0.19 255)", "The main action, pressed."],
    ["primary-foreground", "white", "white", "Text on the main action."],
    ["secondary", "neutral-100", "{muted}", "The supporting action."],
    ["secondary-strong", "neutral-200", "oklch(33% 0 0)", "A supporting action on a muted surface."],
    ["secondary-foreground", "{foreground}", "{foreground}", "Text on secondary fills."],
    ["control", "{background}", "{input}/30", "The ground of what has an edge: buttons, fields, answers, empty boxes."],
    ["control-hover", "{muted}", "{input}/50", "The same under the pointer, or with its menu open."],
    ["field", "{input}/30", "{input}/30", "The ground of a grey field."],
    ["field-hover", "{input}/50", "{input}/50", "The same under the pointer."],
    ["field-off", "{input}/50", "{input}/80", "A field that cannot be used now."],
    ["surface-hover-default", "{foreground}/5", "{foreground}/7", "Hover fill of ghost controls."],
    ["surface-active-default", "{foreground}/7", "{foreground}/10", "Open or pressed fill of ghost controls."],
    ["surface-hover-foreground-default", "{foreground}", "{foreground}", "Text of a hovered ghost control."],
    ["switch-off", "oklch(88.5% 0 0)", "oklch(37% 0 0)", "Switch track when off."],
    ["track", "{foreground}/8", "{foreground}/12", "The empty part of a bar that fills up, and of a slider."],
    ["segment", "{foreground}/5", "{foreground}/7", "The ground of a segment."],
    ["segment-thumb", "{background}", "{foreground}/9", "The choice that is raised in it."],
    [
      "segment-thumb-border",
      "{foreground}/6",
      "{foreground}/0",
      "The thin line around that choice. In the dark it needs none.",
    ],
  ],
  Interactive: [
    ["interactive", "blue-500", "blue-500", "The one accent: selection, progress, live state."],
    ["interactive-foreground", "oklch(52% 0.19 255.5)", "oklch(75% 0.13 252)", "Accent text."],
    ["interactive-hover-foreground", "blue-800", "blue-300", "Hovered accent text."],
    ["interactive-strong-foreground", "blue-800", "blue-200", "Accent text on a soft accent fill."],
    ["interactive-border", "blue-500", "blue-500", "Edge of a selected item."],
    ["interactive-hover-border", "blue-600", "blue-400", "Edge of a hovered selected item."],
    ["interactive-soft", "blue-50", "blue-950", "What is selected: rows, cards, days."],
    ["interactive-soft-hover", "oklch(94.8% 0.028 252)", "oklch(31% 0.08 258)", "Hovered selected row."],
    ["interactive-solid", "blue-500", "blue-500", "Checked boxes, switches and radios."],
    ["interactive-solid-foreground", "white", "white", "Mark on a checked control."],
    ["highlight", "blue-100", "blue-500/15", "Behind a word that was found or marked."],
  ],
  Status: [
    ["destructive", "red-600", "oklch(66% 0.2 25)", "Errors and irreversible actions."],
    ["destructive-foreground", "white", "white", "Text on a solid destructive fill."],
    ["destructive-soft", "{destructive}/10", "{destructive}/20", "Soft destructive fill."],
    ["destructive-soft-hover", "{destructive}/20", "{destructive}/30", "Hovered soft destructive fill."],
    ["destructive-soft-foreground", "red-700", "oklch(76% 0.15 22)", "Text on a soft destructive fill."],
    ["destructive-strong-foreground", "red-800", "red-300", "Hovered text on a soft destructive fill."],
    ["success", "green-500/15", "green-500/10", "Soft success fill."],
    ["success-hover", "green-500/25", "green-500/20", "Hovered soft success fill."],
    ["success-foreground", "oklch(50% 0.145 150)", "green-400", "Success text and icons."],
    ["success-strong-foreground", "green-800", "green-300", "Hovered success text."],
    ["warning", "yellow-400/20", "yellow-400/10", "Soft warning fill."],
    ["warning-hover", "yellow-400/30", "yellow-400/15", "Hovered soft warning fill."],
    ["warning-foreground", "oklch(51.5% 0.122 70)", "yellow-400", "Warning text."],
    ["warning-icon", "yellow-500", "yellow-500", "Warning icons and dots."],
    ["warning-strong-foreground", "yellow-800", "yellow-300", "Hovered warning text."],
    ["now", "red-600", "red-600", "Today and this minute, in a calendar, a plan and a schedule."],
    ["now-foreground", "white", "white", "The number of today."],
  ],
  Sidebar: [
    [
      "sidebar",
      "{desk}",
      "{desk}",
      "The ground of the sidebar. It lies on the desk, so no line is needed between them.",
    ],
    ["sidebar-foreground", "{foreground}", "{foreground}", "Sidebar text."],
    ["sidebar-accent", "oklch(94% 0 0)", "neutral-800", "Current or hovered sidebar item."],
    ["sidebar-accent-foreground", "{foreground}", "{foreground}", "Text of the current sidebar item."],
    ["sidebar-border", "{border}", "{border}", "Sidebar edge and dividers."],
    ["sidebar-ring", "{ring}", "{ring}", "Focus ring in the sidebar."],
  ],
  Contrast: [
    ["contrast", "neutral-900", "oklch(32% 0 0)", "The inverted surface: dark tooltips and bars."],
    ["contrast-foreground", "white/92", "white/92", "Text on the inverted surface."],
    ["contrast-subtle-foreground", "white/60", "white/60", "Secondary text on the inverted surface."],
    ["contrast-border", "white/16", "white/14", "Edges on the inverted surface."],
  ],
  Charts: [
    ["chart-1", "blue-500", "blue-500", "The first kind, and the only colour of a chart with one."],
    ["chart-2", "orange-500", "orange-500", "The second kind."],
    ["chart-3", "teal-500", "teal-600", "The third kind."],
    ["chart-4", "violet-500", "violet-500", "The fourth kind."],
    ["chart-5", "pink-400", "pink-500", "The fifth kind. Put more than five together as “Other”."],
    ["chart-neutral", "neutral-500/70", "{muted-foreground}/70", "Comparison series."],
    ["chart-neutral-muted", "neutral-500/40", "{muted-foreground}/40", "Second comparison series."],
    ["chart-neutral-soft", "neutral-500/25", "{muted-foreground}/25", "Forecast or inactive series."],
  ],
  Comments: [
    ["note", "#ffcb00", "#ffcb00", "The marker yellow behind commented text."],
    ["note-soft", "#ffcb00/12", "#ffcb00/12", "Text with a comment on it."],
    ["note-selected", "#ffcb00/25", "#ffcb00/25", "The comment that is open."],
    ["note-bar", "#ffcb00/64", "#ffcb00/64", "The bar and ring of a commented block."],
  ],
  Code: [
    ["code-comment", "neutral-500", "{muted-foreground}", "Comments."],
    ["code-keyword", "purple-700", "purple-400", "Keywords and operators."],
    ["code-string", "emerald-700", "emerald-400", "Strings, selectors and inserted lines."],
    ["code-number", "orange-700", "orange-300", "Numbers, literals and attributes."],
    ["code-function", "blue-700", "blue-400", "Functions, commands, links and headings."],
    ["code-property", "rose-700", "rose-400", "Properties, tags and deleted lines."],
    ["code-type", "amber-700", "amber-300", "Types and variables."],
  ],
}

// Eighteen hues for categories, people and statuses. A hue class sets all its roles at once.
const hue = (n, light, dark, o = {}) => ({
  light: {
    solid: `${n}-${light.solid}`,
    fill: `${n}-${light.fill}`,
    "solid-strong": `${n}-700`,
    icon: `${n}-${o.iconLight ?? light.solid}`,
    subtle: `${n}-50`,
    soft: `${n}-${light.solid}/${light.soft}`,
    "soft-hover": `${n}-${light.solid}/${light.hover}`,
    // Where step 700 is too light for small words on the soft fill, the hue has a darker one.
    "soft-foreground": o.words ?? `${n}-700`,
    tint: `${n}-100`,
    "tint-hover": `${n}-200`,
    "tint-foreground": `${n}-900`,
  },
  dark: {
    solid: `${n}-${dark.solid}`,
    fill: `${n}-${light.fill}`,
    "solid-strong": `${n}-700`,
    icon: `${n}-${o.iconDark ?? dark.solid}`,
    subtle: `${n}-${light.solid}/5`,
    soft: `${n}-${light.solid}/${dark.soft}`,
    "soft-hover": `${n}-${light.solid}/${dark.hover}`,
    "soft-foreground": `${n}-400`,
    tint: `${n}-900`,
    "tint-hover": `${n}-800`,
    "tint-foreground": `${n}-200`,
  },
})
export const hues = {
  // Grey says nothing. Its soft fill is the one of a pill without a colour.
  gray: {
    light: {
      solid: "neutral-500",
      fill: "neutral-500",
      "solid-strong": "neutral-700",
      icon: "neutral-500",
      subtle: "neutral-50",
      soft: "{pill}",
      "soft-hover": "{pill-hover}",
      "soft-foreground": "neutral-700",
      tint: "neutral-200",
      "tint-hover": "neutral-300",
      "tint-foreground": "neutral-900",
    },
    dark: {
      solid: "neutral-400",
      fill: "neutral-500",
      "solid-strong": "neutral-500",
      icon: "oklch(71% 0 0)",
      subtle: "{foreground}/4",
      soft: "{pill}",
      "soft-hover": "{pill-hover}",
      "soft-foreground": "oklch(80% 0 0)",
      tint: "oklch(32% 0 0)",
      "tint-hover": "oklch(37% 0 0)",
      "tint-foreground": "oklch(90% 0 0)",
    },
  },
  red: hue("red", { solid: 500, fill: 500, soft: 15, hover: 25 }, { solid: 500, soft: 10, hover: 20 }),
  orange: hue(
    "orange",
    { solid: 500, fill: 600, soft: 15, hover: 25 },
    { solid: 500, soft: 10, hover: 20 },
    { words: "oklch(52% 0.18 38.4)" }
  ),
  amber: hue(
    "amber",
    { solid: 400, fill: 600, soft: 20, hover: 30 },
    { solid: 400, soft: 10, hover: 15 },
    { iconLight: 600, iconDark: 400, words: "oklch(50% 0.125 55)" }
  ),
  yellow: hue(
    "yellow",
    { solid: 400, fill: 600, soft: 20, hover: 30 },
    { solid: 500, soft: 10, hover: 15 },
    { iconLight: 600, iconDark: 500, words: "oklch(51.5% 0.122 70)" }
  ),
  lime: hue("lime", { solid: 400, fill: 600, soft: 20, hover: 30 }, { solid: 500, soft: 10, hover: 15 }),
  green: hue(
    "green",
    { solid: 500, fill: 600, soft: 15, hover: 25 },
    { solid: 500, soft: 10, hover: 20 },
    { words: "oklch(50% 0.145 150)" }
  ),
  emerald: hue("emerald", { solid: 500, fill: 600, soft: 15, hover: 25 }, { solid: 500, soft: 10, hover: 20 }),
  // Darker in the dark than the others. At 500 it would be the lightest colour of a chart, and look like more than it is.
  teal: hue(
    "teal",
    { solid: 500, fill: 600, soft: 15, hover: 25 },
    { solid: 600, soft: 10, hover: 20 },
    { iconDark: 500 }
  ),
  cyan: hue("cyan", { solid: 400, fill: 600, soft: 20, hover: 30 }, { solid: 500, soft: 10, hover: 15 }),
  sky: hue("sky", { solid: 500, fill: 600, soft: 15, hover: 25 }, { solid: 500, soft: 10, hover: 20 }),
  blue: hue("blue", { solid: 500, fill: 500, soft: 15, hover: 25 }, { solid: 500, soft: 15, hover: 25 }),
  indigo: hue("indigo", { solid: 500, fill: 500, soft: 15, hover: 25 }, { solid: 500, soft: 15, hover: 25 }),
  violet: hue("violet", { solid: 500, fill: 500, soft: 15, hover: 25 }, { solid: 500, soft: 15, hover: 25 }),
  purple: hue("purple", { solid: 500, fill: 500, soft: 15, hover: 25 }, { solid: 500, soft: 15, hover: 25 }),
  fuchsia: hue("fuchsia", { solid: 400, fill: 500, soft: 15, hover: 25 }, { solid: 500, soft: 10, hover: 20 }),
  pink: hue("pink", { solid: 400, fill: 500, soft: 15, hover: 25 }, { solid: 500, soft: 10, hover: 20 }),
  rose: hue("rose", { solid: 400, fill: 500, soft: 15, hover: 25 }, { solid: 500, soft: 10, hover: 20 }),
}
/**
 * The order in which a chart takes its colours. A chart with three kinds of things takes the first three. Neighbours stay
 * apart for people who see red and green alike, and no status of the system is in it twice.
 */
export const chartOrder = ["blue", "orange", "teal", "violet", "pink"]
export const hueRoles = {
  solid: "Dots, bars, solid badges.",
  fill: "Avatar fills that carry white text.",
  "solid-strong": "A darker solid for emphasis.",
  icon: "Icons on a plain surface.",
  subtle: "The faintest wash.",
  soft: "Soft chip and badge fill.",
  "soft-hover": "Hovered soft fill.",
  "soft-foreground": "Text on a soft fill.",
  tint: "A full fill that lets nothing through, for entries in a calendar.",
  "tint-hover": "Hovered tint.",
  "tint-foreground": "Text on a tint.",
}

// [name, light, dark, note]. Colours inside shadows are black at the given opacity. What lies on the page has none.
export const shadow = [
  [
    "floating",
    "0 2px 4px black/4, 0 14px 32px -8px black/16",
    "0 2px 4px black/20, 0 14px 32px -8px black/48",
    "Menus, popovers, bars that float above the page.",
  ],
  [
    "raised",
    "0 4px 12px -2px black/6, 0 24px 56px -12px black/22",
    "0 4px 12px -2px black/30, 0 24px 56px -12px black/60",
    "Dialogs and dragged items.",
  ],
  [
    "pin-edge-left",
    "1px 0 0 0 black/5, 6px 0 12px -4px black/8",
    "1px 0 0 0 black/30, 6px 0 12px -4px black/40",
    "Edge of columns pinned to the left.",
  ],
  [
    "pin-edge-right",
    "-1px 0 0 0 black/5, -6px 0 12px -4px black/8",
    "-1px 0 0 0 black/30, -6px 0 12px -4px black/40",
    "Edge of columns pinned to the right.",
  ],
]

// [name, px, line height px or null, tracking em, note]. The larger the letters, the closer they stand.
export const text = [
  ["4xs", 8, 12, 0, "Initials in the smallest avatar."],
  ["3xs", 10, 16, 0, "Initials, tiny badges."],
  ["2xs", 12, 16, -0.003, "Small badges, chart ticks."],
  ["xs", 13, 16, -0.006, "Pills, compact controls, captions, column heads."],
  ["sm", 14, 20, -0.006, "The interface default."],
  ["md", 15, null, -0.009, "Long-form body copy."],
  ["base", 16, 24, -0.011, "Website copy, titles of dialogs."],
  ["lg", 18, 24, -0.014, "The title of a record."],
  ["xl", 20, 28, -0.017, "Section titles, lead paragraphs."],
  ["2xl", 26, 32, -0.022, "Titles of a page, figures."],
  ["3xl", 30, 36, -0.022, "Large figures."],
  ["4xl", 36, 40, -0.024, "Rarely used. Prefer a display size."],
]
export const weight = [
  ["normal", 400, "Values, body copy."],
  ["book", 450, "Pills and the rows of a tree."],
  ["medium", 500, "Controls, labels, the names of records."],
  ["semibold", 600, "Titles. The heaviest weight in normal use."],
  ["bold", 700, "Only inside user content."],
]
// [size px, medium line px, medium tracking em, regular line px, regular tracking em]
export const display = [
  [72, 76, -0.034, 80, -0.032],
  [64, 70, -0.032, 72, -0.03],
  [56, 62, -0.03, 64, -0.028],
  [48, 56, -0.028, 58, -0.026],
  [40, 48, -0.026, 50, -0.024],
]

/**
 * Offsets in px from the 10px base radius. Where a browser can draw squircles, every corner is 1.5 times as large: a
 * squircle hugs its corner, so it needs that much to look as soft as a round one. What lies 4px inside another corner
 * takes the radius two steps down: a menu has 12, its rows have 8.
 */
export const radius = [
  ["2xs", -6, "Chips inside a button."],
  ["xs", -5, "Keyboard keys, links."],
  ["sm", -4, "Checkboxes, tiles, badges."],
  ["md", -2, "Compact buttons, menu items, sidebar items."],
  ["lg", 0, "Buttons, inputs, rows."],
  ["xl", 2, "Menus, popovers, the panel with the work."],
  ["2xl", 4, "Cards, alerts, the command menu."],
  ["3xl", 8, "Widgets, dialogs, windows."],
  ["4xl", 14, "Website panels, outer frames."],
]
export const squircle = { curve: 1.5, scale: 1.5 }

// Multiples of the 4px unit, named by the place they are used.
export const spacing = [
  ["page-top", 8, "Space above a page title."],
  ["header-row", 11.5, "Height of the top bar."],
  ["shell-glyph", 3.5, "Icon size in the shell."],
  ["shell-glyph-gap", 2, "Gap between shell icon and label."],
  ["shell-mark", 5, "Workspace mark in the sidebar."],
  ["sidebar-row-inset", 1.75, "Inline padding of a sidebar item, without its border."],
  ["sidebar-sub-indent", 7.25, "Where nested sidebar labels start."],
  ["sidebar-guide", 3.5, "Where the nesting guide line sits."],
  ["sidebar-sub-step", 5.5, "Extra indent per nesting level."],
]
/** The column of a website: the space beside it, and how wide it gets. */
export const site = { gutter: "1.5rem", width: "1352px" }

export const duration = [
  ["micro", 80, "Presses and toggles."],
  ["quick", 150, "Hover and colour changes."],
  ["fast", 250, "Menus, panels, disclosure."],
  ["medium", 350, "Larger panels."],
  ["slow", 400, "Page-level moves."],
  ["very-slow", 500, "Marketing reveals."],
]
export const easing = [
  ["smooth-out", "cubic-bezier(0.22, 1, 0.36, 1)", "The default for anything that moves."],
  ["bounce", "cubic-bezier(0.34, 1.36, 0.64, 1)", "A small overshoot."],
  ["bounce-strong", "cubic-bezier(0.34, 3.85, 0.64, 1)", "A playful overshoot. Use once per screen at most."],
  [
    "bounce-double",
    "linear(0, 0.3469 5%, 0.619 10%, 0.8218 15%, 0.9629 20%, 1.0512 25%, 1.0971 30%, 1.1116 35%, 1.1059 40%, 1.0904 45%, 1.075 50%, 1.0682 55%, 1.0258 60%, 1.0041 65%, 0.9974 70%, 0.9984 75%, 1 80%, 1)",
    "A spring that settles twice. The switch thumb uses it.",
  ],
]
/** In px. Menus, dialogs and sheets have their own in src/lib/motion.ts. */
export const distance = [
  ["tiny", 2, "The arrow of a link under the pointer."],
  ["micro", 4, "A face that rises under the pointer."],
  ["medium", 12, "The drawing of an empty page that settles."],
]

// [name, shorthand, keyframes, what it is for]. Every one of them is off for people who ask for less motion.
export const animation = [
  [
    "spinner-ray",
    "spinner-ray 0.75s linear infinite",
    "from { opacity: 1; } to { opacity: 0; }",
    "The rays of the spinner.",
  ],
  [
    "progress-indeterminate",
    "progress-indeterminate 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite",
    "from { width: 33.333%; margin-inline-start: -33.333%; } to { width: 33.333%; margin-inline-start: 100%; }",
    "A progress bar without a known end.",
  ],
  [
    "mark-sweep",
    "mark-sweep var(--tw-duration, var(--duration-quick)) var(--tw-ease, var(--ease-smooth-out)) backwards",
    "0% { opacity: 0.36; } 60% { opacity: 1; filter: brightness(var(--mark-sweep-peak)); }",
    "Bars of a small chart light up one after the other.",
  ],
  [
    "mark-sweep-idle",
    "mark-sweep var(--tw-duration, var(--duration-quick)) var(--tw-ease, var(--ease-smooth-out)) backwards, mark-shimmer 3.2s linear infinite",
    "",
    "Sweep in once, then shimmer.",
  ],
  [
    "tile-pulse",
    "tile-pulse 0.28s cubic-bezier(0.4, 0, 0.2, 1)",
    "45% { scale: 1.06; }",
    "The tiles of an empty state on hover.",
  ],
  [
    "ghost-settle",
    "ghost-settle var(--duration-very-slow) var(--ease-smooth-out) backwards",
    "0% { opacity: 0; translate: 0 var(--distance-medium); }",
    "Placeholder rows drop into place.",
  ],
  [
    "ghost-stretch",
    "ghost-stretch 0.7s var(--ease-smooth-out) backwards",
    "0% { scale: 0 1; }",
    "Placeholder bars grow from the start edge.",
  ],
  [
    "caret-in",
    "caret-in var(--duration-quick) var(--ease-smooth-out)",
    "0% { opacity: 0; }",
    "The cursor after text that is still arriving.",
  ],
  [
    "signature",
    "signature 1.2s var(--ease-in-out) both",
    "0% { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; }",
    "A signature draws itself.",
  ],
  [
    "site-marquee",
    "site-marquee var(--marquee-duration, 60s) linear infinite",
    "to { transform: translateX(calc(-50% * var(--marquee-direction, 1))); }",
    "Pictures that pass by on a website.",
  ],
]

// Keyframes used by more than one animation, or set from code.
export const keyframes = [
  ["mark-shimmer", "0%, 8%, to { filter: brightness(1); } 4% { filter: brightness(var(--mark-sweep-peak)); }"],
  [
    "dissolve-out",
    "0% { opacity: 1; filter: blur(0); transform: translateY(0); } to { opacity: 0; filter: blur(1px); transform: translateY(12px); }",
  ],
  ["dissolve-glow", "0% { opacity: 0; } 15% { opacity: 0.42; } to { opacity: 0; }"],
]
