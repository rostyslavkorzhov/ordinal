# Install

One npm package with a finished stylesheet. Let your agent set it up, or do it yourself in three steps.

## With an agent

Give this prompt to the tool that writes code with you. The package brings its own documentation, so the agent reads the
version you have.

```prompt
Set up the Ordinal design system in this project. Install the npm package `ordinalui`, then read `node_modules/ordinalui/dist/llms.txt` and follow it. Build the interface with its components from now on. When it works, show me a page with a button.
```

## By hand

You need React 19.2 or newer. Tailwind CSS is optional.

### 1. Add the package

```bash
npm install ordinalui
```

### 2. Load the styles

#### Without Tailwind

Import the finished stylesheet once, where your app starts. It brings the fonts, the tokens and everything the
components use. Your own CSS wins wherever it says something else.

```tsx
import "ordinalui/styles.css"
```

The samples in this documentation place things with Tailwind classes, such as `flex gap-2`. You write that part in your
own CSS.

#### With Tailwind

Write two lines into your main CSS file. Then you can use the tokens as classes, too, such as `bg-card` and `icons-16`.
Tailwind CSS must be 4.1.18 or newer.

```css
@import "tailwindcss";
@import "ordinalui/tailwind.css";
```

### 3. Use a component

```tsx
import { Button } from "ordinalui/button"
import { Card, CardFooter, CardHeader, CardTitle } from "ordinalui/card"

export function Order() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Two wheels, ready on Thursday</CardTitle>
      </CardHeader>
      <CardFooter>
        <Button>Confirm</Button>
      </CardFooter>
    </Card>
  )
}
```

That is all. Every component is a file of its own, so an app only carries what it uses. If your app runs on a server, see
[Next.js](nextjs.md).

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

- `ThemeProvider` follows the system until somebody chooses, and remembers the choice. It puts the class `dark` on
  `<html>`.
- `TooltipProvider` lets the second tooltip open at once when the first one is already open.
- `Toaster` is the place where messages appear. You only need it if you send some.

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

## What is in the package

| Import                          | What is in it                                                          |
| ------------------------------- | ---------------------------------------------------------------------- |
| `ordinalui/button`, …           | Everything for an app                                                  |
| `ordinalui/site/hero`, …        | Everything for a website                                               |
| `ordinalui/theme-provider`      | Light, dark, or like the system                                        |
| `ordinalui/direction-provider`  | For languages that are read from the right                             |
| `ordinalui/lib/utils`, …        | Shared rules: `cn`, sizes, surfaces, motion, dates, the list of tokens |
| `ordinalui/hooks/use-mobile`, … | Small helpers the components share                                     |
| `ordinalui/samples/data`, …     | Invented orders and people for the samples                             |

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
