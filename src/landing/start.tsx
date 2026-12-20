import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"

import { ThemeProvider } from "@/components/theme-provider"
import { Landing } from "@/landing/landing"

/** The landing page. The server and the browser draw the same. */
export const app = (
  <StrictMode>
    <ThemeProvider>
      <Landing />
    </ThemeProvider>
  </StrictMode>
)

export function start(root: HTMLElement) {
  if (root.hasChildNodes()) hydrateRoot(root, app)
  else createRoot(root).render(app)
}
