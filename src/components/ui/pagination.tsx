import * as React from "react"
import { ArrowLeft01Icon, ArrowRight01Icon, MoreHorizontalCircle01Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

/** A row of pages. Every part inside is an entry of the list, so there is nothing to wrap. */
function Pagination({ className, children, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      aria-label="Pages"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    >
      <ul className="hstack gap-0.5">{children}</ul>
    </nav>
  )
}

type PageProps = Omit<React.ComponentProps<"a">, "color"> & {
  /** This page is the one that is shown. */
  current?: boolean
}

/** One page, by its number. The one that is shown has a grey ground, like the active tab. */
function PaginationLink({
  current = false,
  size = "icon",
  className,
  ...props
}: PageProps & Pick<React.ComponentProps<typeof Button>, "size">) {
  return (
    <li>
      <Button
        data-slot="pagination-link"
        variant="muted"
        size={size}
        className={cn(current && "bg-(--surface-hover) text-(--surface-hover-foreground)", className)}
        nativeButton={false}
        render={<a aria-current={current ? "page" : undefined} {...props} />}
      />
    </li>
  )
}

/** The word goes on phones, the arrow stays. */
function Neighbour({ to, text, className, ...props }: PageProps & { to: "previous" | "next"; text: string }) {
  const back = to === "previous"
  const word = <span className="max-sm:hidden">{text}</span>
  return (
    <PaginationLink size="default" className={cn(back ? "ps-1.5!" : "pe-1.5!", className)} {...props}>
      {!back && word}
      <Icon flip icon={back ? ArrowLeft01Icon : ArrowRight01Icon} data-icon={back ? "inline-start" : "inline-end"} />
      {back && word}
    </PaginationLink>
  )
}

function PaginationPrevious({
  text = "Previous",
  ...props
}: PageProps & {
  /** The word next to the arrow. */
  text?: string
}) {
  return <Neighbour to="previous" text={text} aria-label="Go to previous page" {...props} />
}

function PaginationNext({
  text = "Next",
  ...props
}: PageProps & {
  /** The word next to the arrow. */
  text?: string
}) {
  return <Neighbour to="next" text={text} aria-label="Go to next page" {...props} />
}

/** Stands for the pages that are left out. */
function PaginationEllipsis({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn("grid icons-16 size-8 place-items-center text-muted-foreground", className)}
      {...props}
    >
      <Icon icon={MoreHorizontalCircle01Icon} />
    </li>
  )
}

export { Pagination, PaginationEllipsis, PaginationLink, PaginationNext, PaginationPrevious }
