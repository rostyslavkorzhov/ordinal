import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"

import { ThemeProvider } from "@/components/theme-provider"
import { Gallery, prepare } from "@/gallery/gallery"
import { here } from "@/gallery/route"

/** The documentation at this address. The server and the browser draw the same. */
export const app = (address: string) => (
  <StrictMode>
    <ThemeProvider>
      <Gallery at={address} />
    </ThemeProvider>
  </StrictMode>
)

export async function start(root: HTMLElement) {
  await prepare(here())
  if (root.hasChildNodes()) hydrateRoot(root, app(here()))
  else createRoot(root).render(app(here()))
}
