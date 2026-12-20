import { cn } from "@/lib/utils"

export const name = "Ordinal"
export const website = "https://ordinalui.vercel.app"
export const repository = "https://github.com/rostyslavkorzhov/ordinal"

/** Who designed and built it. */
export const author = { name: "Rostyslav Korzhov", website: "https://rostyslav-net.vercel.app" }

/** The sign behind a number that gives things their order, as in 1º. public/favicon.svg is the same drawing. */
export function Mark({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("size-shell-mark shrink-0 rounded-sm bg-foreground text-background", className)}>
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
        <circle cx="10" cy="8.25" r="3.375" />
        <path d="M6.75 14.75h6.5" />
      </svg>
    </span>
  )
}
