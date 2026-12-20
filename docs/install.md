# Install

One npm package with a finished stylesheet. Let your agent set it up, or do it yourself in three steps.

## With an agent

Give this prompt to the tool that writes code with you. The package brings its own documentation, so the agent reads the
version you have installed.

```prompt
Set up the Ordinal design system in this project. Install the npm package `ordinalui`, then read `node_modules/ordinalui/dist/llms.txt` and follow it. Build the interface with its components from now on. When it works, show me a page with a button.
```

## By hand

You need React 19.2 or newer. Tailwind CSS is optional. If your project has it, it must be 4.1.18 or newer.

### 1. Add the package

```bash
npm install ordinalui
```

### 2. Load the styles

**Without Tailwind**, import the finished stylesheet once, where your app starts. It brings the fonts, the tokens and
everything the components use. Your own CSS wins wherever it says something else.

```tsx
import "ordinalui/styles.css"
```

**With Tailwind**, write two lines into your main CSS file instead. Then you can use the tokens as classes, too:
`bg-card`, `text-muted-foreground`, `icons-16`.

```css
@import "tailwindcss";
@import "ordinalui/tailwind.css";
```

The components look the same both ways. The samples in this documentation place them with Tailwind classes, such as
`flex gap-2`. Without Tailwind you write that part in your own CSS.

### 3. Use a component

```tsx
import { Button } from "ordinalui/button"
import { Card, CardContent, CardHeader, CardTitle } from "ordinalui/card"

export function Order() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Order 1042</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Confirm</Button>
      </CardContent>
    </Card>
  )
}
```

That is all. Every component is a file of its own, so an app only carries what it uses.

## Dark mode, tooltips and messages

Wrap your app once:

```tsx
import { Toaster } from "ordinalui/sonner"
import { ThemeProvider } from "ordinalui/theme-provider"
import { TooltipProvider } from "ordinalui/tooltip"

export function App({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <TooltipProvider>
        {children}
        <Toaster />
      </TooltipProvider>
    </ThemeProvider>
  )
}
```

`ThemeProvider` puts the class `dark` on `<html>`, follows the system until somebody chooses, and remembers the choice.
`TooltipProvider` lets the second tooltip open at once when the first one is already open. `Toaster` is the place where
messages appear, and you only need it if you send some.

`useTheme` is for the switch in your app. `theme` is what was chosen, `resolved` is what people see, and `setTheme` takes
`"light"`, `"dark"` or `"system"`.

```tsx
import { Switch } from "ordinalui/switch"
import { useTheme } from "ordinalui/theme-provider"

export function DarkMode() {
  const { resolved, setTheme } = useTheme()
  return (
    <Switch
      aria-label="Dark mode"
      checked={resolved === "dark"}
      onCheckedChange={(on) => setTheme(on ? "dark" : "light")}
    />
  )
}
```

For languages that are read from the right, see [Right to left](right-to-left.md).

## Next.js

Every component says for itself whether it needs the browser, so all of them can be used in server components. Samples
you copy start with `"use client"` where that is necessary.

Import `ordinalui/styles.css` in `app/layout.tsx`, or write the two lines for Tailwind into `app/globals.css` in place of
what is there. Take the fonts from `next/font` out of the layout. The styles bring both fonts.

For dark mode use the package `next-themes` instead of our `ThemeProvider`. It sets the class before the page is drawn, so
nothing flashes. Its `useTheme` has the same names, only `resolved` is called `resolvedTheme`.

```bash
npm install next-themes
```

```tsx
// app/layout.tsx
import { ThemeProvider } from "next-themes"
import { TooltipProvider } from "ordinalui/tooltip"

import "./globals.css"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class">
          <TooltipProvider>{children}</TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
```

A few things are good to know:

- A server has another clock and often another time zone. Calendars, schedules and the timeline therefore draw their
  dates in the browser. Give them a height, then nothing jumps.
- Make dates that mean a whole day in a client component. A midnight that comes from a server can be the evening before.
- `Intl.NumberFormat` with `notation: "compact"` and a currency needs `minimumFractionDigits: 0`. Otherwise the server
  writes €8.0k and the browser €8k.
- Short names of months differ, too: in British English a server writes 17 Sept, and Safari writes 17 Sep. Take
  `month: "long"`, or names of your own.

## What is in the package

| Import                                  | What is in it                                                          |
| --------------------------------------- | ---------------------------------------------------------------------- |
| `ordinalui/button`, `ordinalui/card`, … | Everything for an app                                                  |
| `ordinalui/site/hero`, …                | Everything for a website                                               |
| `ordinalui/theme-provider`              | Light, dark, or like the system                                        |
| `ordinalui/direction-provider`          | For languages that are read from the right                             |
| `ordinalui/lib/utils`, …                | Shared rules: `cn`, sizes, surfaces, motion, dates, the list of tokens |
| `ordinalui/hooks/use-mobile`, …         | Small helpers the components share                                     |
| `ordinalui/samples/data`, …             | Invented orders and people for the samples                             |

Icons come from `@hugeicons/core-free-icons`, and the marks in a chart of your own from `recharts`. Both arrive with the
package, but what your own code imports belongs into your own `package.json`:

```bash
npm install @hugeicons/core-free-icons recharts
```

## Make it yours

- One place: pass `className`. With Tailwind, a class you pass wins over the one it contradicts.
- One app: set a variable after the import, see [Tokens](tokens.md).
- One component everywhere: wrap it in a component of your own and use that.

`CHANGELOG.md` in the package says what a new version brings and what you have to change.
