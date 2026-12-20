"use client"

import * as React from "react"
import { Collapsible as Base } from "@base-ui/react/collapsible"
import { ArrowDown01Icon } from "@hugeicons/core-free-icons"

import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { CollapsibleContent } from "@/components/ui/collapsible"
import { Icon } from "@/components/ui/icon"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { menuItem } from "@/lib/styles"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

interface SourceMark {
  icon?: React.ReactNode
  /** Tints the mark, for a kind of record that has a colour. */
  color?: Hue
  /** A picture instead of the icon, such as the logo of a website. */
  image?: string
}

/** 18px round, small enough to overlap with others. */
function SourceMark({ icon, color, image }: SourceMark) {
  return (
    <Avatar aria-hidden size="xs" data-slot="source-mark" className="after:hidden">
      {image && <AvatarImage src={image} />}
      <AvatarFallback
        className={cn(
          "bg-secondary text-secondary-foreground [--icon-stroke:2.75px]",
          color && `hue-${color} bg-hue-soft text-hue-solid`
        )}
      >
        {icon}
      </AvatarFallback>
    </Avatar>
  )
}

/**
 * Where an answer came from: a quiet button with the marks of the first three sources. It opens the list while the pointer
 * rests on it, and stays open after a click. `inline` folds the list out in place instead.
 */
function Sources({
  className,
  title,
  variant = "popover",
  open,
  defaultOpen,
  onOpenChange,
  children,
}: {
  className?: string
  /** How many, in words: "3 sources". */
  title: React.ReactNode
  variant?: "popover" | "inline"
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** One `Source` for each. */
  children: React.ReactNode
}) {
  const state = { open, defaultOpen, onOpenChange: (next: boolean) => onOpenChange?.(next) }
  if (variant === "inline")
    return (
      <Base.Root data-slot="sources" className={cn("not-longform vstack w-full", className)} {...state}>
        <Base.Trigger
          data-slot="sources-trigger"
          className="group/sources hstack icons-16 h-7 w-fit cursor-pointer gap-2 rounded-sm text-sm text-muted-foreground focus-glow transition-colors duration-quick hover:text-foreground"
        >
          <Icon
            icon={ArrowDown01Icon}
            className="-rotate-90 transition-transform duration-fast ease-smooth-out group-data-panel-open/sources:rotate-0 rtl:rotate-90"
          />
          {title}
        </Base.Trigger>
        <CollapsibleContent>
          <ol data-slot="sources-content" className="vstack py-1">
            {children}
          </ol>
        </CollapsibleContent>
      </Base.Root>
    )
  const marks = React.Children.toArray(children)
    .filter((child) => React.isValidElement<SourceMark>(child))
    .slice(0, 3)
  return (
    <Popover {...state}>
      <PopoverTrigger
        openOnHover
        delay={100}
        closeDelay={0}
        render={
          <Button
            variant="muted"
            size="sm"
            data-slot="sources-trigger"
            className={cn("not-longform gap-1.5 ps-1.5 pe-2", className)}
          />
        }
      >
        <AvatarGroup aria-hidden>
          {marks.map(({ key, props }) => (
            <SourceMark key={key} icon={props.icon} color={props.color} image={props.image} />
          ))}
        </AvatarGroup>
        <span>{title}</span>
      </PopoverTrigger>
      <PopoverContent variant="flush" align="start" data-slot="sources-content" className="max-h-80">
        <ol className="vstack min-h-0 overflow-y-auto p-1">{children}</ol>
      </PopoverContent>
    </Popover>
  )
}

/** A record, a document or a page. `meta` is the quiet part: a page number, a date, a domain. */
function Source({
  className,
  icon,
  color,
  image,
  title,
  meta,
  href,
  ...props
}: Omit<React.ComponentProps<"a">, "title" | "color"> &
  SourceMark & {
    title: React.ReactNode
    meta?: React.ReactNode
  }) {
  return (
    <li data-slot="source" className="flex min-w-0">
      {/* Without an address it is plain text: a link without a target cannot be reached with the keyboard. */}
      <a
        href={href}
        className={cn(menuItem, "w-full min-w-0", href ? "hover:bg-accent" : "cursor-default", className)}
        {...props}
      >
        <SourceMark icon={icon} color={color} image={image} />
        <span dir="auto" data-slot="source-title" className="take-rest truncate text-match-parent">
          {title}
        </span>
        {meta && (
          <span data-slot="source-meta" className="shrink-0 small-print font-normal">
            {meta}
          </span>
        )}
      </a>
    </li>
  )
}

export { Source, Sources }
