# Next.js

Every component can stand in a server component. Three steps set up the layout, with dark mode that does not flash.

## Set it up

Every component says for itself whether it needs the browser. Samples you copy start with `"use client"` where that is
necessary.

### 1. Add the packages

`next-themes` takes the place of our `ThemeProvider`. It sets the class before the page is drawn, so nothing flashes.

```bash
npm install ordinalui next-themes
```

### 2. Load the styles

#### Without Tailwind

Import the finished stylesheet in `app/layout.tsx`, in place of `./globals.css`.

```tsx
import "ordinalui/styles.css"
```

#### With Tailwind

Replace what is in `app/globals.css` with two lines.

```css
@import "tailwindcss";
@import "ordinalui/tailwind.css";
```

### 3. Write the layout

Take the fonts from `next/font` out of it. The styles bring both fonts.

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

Take `useTheme` from `next-themes`, too. It has the same names as ours, only `resolved` is called `resolvedTheme`.

## Dates and numbers

A server has another clock and often another time zone.

- Calendars, schedules and the timeline draw their dates in the browser. Give them a height, then nothing jumps.
- Make dates that mean a whole day in a client component. A midnight that comes from a server can be the evening before.
- `Intl.NumberFormat` with `notation: "compact"` and a currency needs `minimumFractionDigits: 0`. Otherwise the server
  writes €8.0k and the browser €8k.
- Short names of months differ, too: in British English a server writes 17 Sept, and Safari writes 17 Sep. Take
  `month: "long"`, or names of your own.
