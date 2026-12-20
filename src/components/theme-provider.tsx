"use client"

import * as React from "react"

type Theme = "light" | "dark" | "system"

const query = "(prefers-color-scheme: dark)"
const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(query)
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

// Storage can be switched off, for example in a sandboxed frame. The choice then lasts until a reload.
const read = (key: string) => {
  try {
    return localStorage.getItem(key) as Theme | null
  } catch {
    return null
  }
}
const write = (key: string, theme: Theme) => {
  try {
    localStorage.setItem(key, theme)
  } catch {
    /* see above */
  }
}

const never = () => () => {}

const ThemeContext = React.createContext<{
  theme: Theme
  resolved: "light" | "dark"
  setTheme: (theme: Theme) => void
} | null>(null)

/** Puts `light` or `dark` on the html element and remembers the choice. */
function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "theme",
}: {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}) {
  // A server knows neither the choice nor the system. Until the browser has both, the page keeps the class it came with.
  const known = React.useSyncExternalStore(
    never,
    () => true,
    () => false
  )
  const [chosen, setChosen] = React.useState<Theme>()
  const stored = React.useMemo(() => (known ? read(storageKey) : null), [known, storageKey])
  const theme = chosen ?? stored ?? defaultTheme
  const systemDark = React.useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  )
  const resolved = theme === "system" ? (systemDark ? "dark" : "light") : theme

  React.useLayoutEffect(() => {
    if (!known) return
    const root = document.documentElement
    // Without this every colour on the page would fade to its new value.
    const still = document.createElement("style")
    still.textContent = "*,*::before,*::after{transition:none!important}"
    document.head.append(still)
    root.classList.remove("light", "dark")
    root.classList.add(resolved)
    root.style.colorScheme = resolved
    void getComputedStyle(document.body).opacity
    const frame = requestAnimationFrame(() => still.remove())
    return () => {
      cancelAnimationFrame(frame)
      still.remove()
    }
  }, [known, resolved])

  const value = React.useMemo(
    () => ({
      theme,
      resolved,
      setTheme: (next: Theme) => {
        write(storageKey, next)
        setChosen(next)
      },
    }),
    [theme, resolved, storageKey]
  )
  return <ThemeContext value={value}>{children}</ThemeContext>
}

function useTheme() {
  const context = React.use(ThemeContext)
  if (!context) throw new Error("useTheme must be used inside a ThemeProvider.")
  return context
}

export { ThemeProvider, useTheme }
