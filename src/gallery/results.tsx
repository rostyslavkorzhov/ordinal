"use client"

import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"

/** The same code as in docs/install.md. */
function Order() {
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

function DarkMode() {
  const { resolved, setTheme } = useTheme()
  return (
    <Switch
      aria-label="Dark mode"
      checked={resolved === "dark"}
      onCheckedChange={(on) => setTheme(on ? "dark" : "light")}
    />
  )
}

/** What the code in a guide makes, by the name of its function. The guide shows it above the code. */
export const results: Record<string, React.ComponentType> = { Order, DarkMode }
