import * as React from "react"

import { cn } from "@/lib/utils"

/** Who uses it: a line of text, then logos in one grey, all optically the same size. */
function SiteLogos({ className, label, children, ...props }: React.ComponentProps<"div"> & { label: React.ReactNode }) {
  return (
    <div
      data-slot="site-logos"
      className={cn(
        "mx-auto vstack w-full max-w-6xl gap-x-10 gap-y-6 px-3 md:flex-row md:items-center lg:px-8",
        className
      )}
      {...props}
    >
      <p className="shrink-0 text-sm text-muted-foreground md:max-w-40">{label}</p>
      <ul className="grid flex-1 grid-cols-2 items-center gap-x-8 gap-y-6 sm:flex sm:flex-wrap sm:justify-between">
        {children}
      </ul>
    </div>
  )
}

/** Pass an SVG that uses `currentColor`. `name` is read aloud instead of the picture. */
function SiteLogo({ className, name, children, ...props }: React.ComponentProps<"li"> & { name: string }) {
  return (
    <li
      data-slot="site-logo"
      className={cn(
        "hstack h-8 text-muted-foreground opacity-50 transition-opacity duration-quick hover:opacity-100 [&>svg]:h-full [&>svg]:w-auto [&>svg]:max-w-30",
        className
      )}
      {...props}
    >
      <span className="sr-only">{name}</span>
      {children}
    </li>
  )
}

export { SiteLogo, SiteLogos }
