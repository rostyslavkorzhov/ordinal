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

/** The icon of the author's website. Like our own sign it turns round in the dark, where a black one would be lost. */
export function AuthorMark({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("size-4 shrink-0 rounded-xs bg-foreground text-background", className)}>
      <svg viewBox="0 0 64 64" fill="currentColor" fillRule="evenodd">
        <path
          transform="translate(4 25.22) scale(0.06747) translate(0 .5)"
          d="M830 45.57C830 52.75 826.17 57.51 819.16 59.05L665.85 92.7C660.89 93.79 658.41 96.89 658.41 100C658.41 103.11 660.89 106.21 665.85 107.3L819.16 140.95C826.17 142.49 830 147.25 830 154.43L830 189.47C830 196.21 825.85 200.5 819.83 200.5C818.82 200.5 817.76 200.38 816.65 200.13L529.24 134.74C528.31 134.52 527.41 134.42 526.56 134.42C521.5 134.42 518 138.03 518 143.71L518 174.7C518 190.27 508.27 200 492.7 200L425.82 200C399.83 200 374.21 193.95 350.97 182.33L300.78 157.23C280.63 147.16 258.47 141.96 236.06 141.96C231.81 141.96 227.55 142.14 223.3 142.52L74.39 155.71C69.11 156.17 66 159.57 66 164.87L66 186.2C66 194.69 60.69 200 52.2 200L13.8 200C5.31 200 0 194.69 0 186.2L0 59.8C0 23.01 23.01 0 59.8 0L361 0C403.45 0 430 26.55 430 69L430 101.06C430 115.63 421.44 124.98 406.93 126.26L400.59 126.82C395.43 127.28 392.62 130.4 392.62 133.77C392.62 136.39 394.31 139.16 397.91 140.95L433.69 158.85C436.08 160.04 438.42 160.6 440.58 160.6C447.08 160.6 452 155.55 452 147.53L452 13.8C452 5.31 457.31 0 465.8 0L504.2 0C512.69 0 518 5.31 518 13.8L518 56.29C518 61.97 521.5 65.58 526.56 65.58C527.41 65.58 528.31 65.48 529.24 65.26L816.65 -0.13C817.76 -0.38 818.82 -0.5 819.83 -0.5C825.85 -0.5 830 3.79 830 10.53L830 45.57ZM374 63.87C374 57.54 370.46 54 364.8 54L75.2 54C69.54 54 66 57.54 66 63.2L66 90.18C66 96.21 70 99.87 76.01 99.34L365.61 73.7C370.89 73.23 374 69.83 374 63.87Z"
        />
      </svg>
    </span>
  )
}
