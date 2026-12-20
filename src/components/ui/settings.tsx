"use client"

import * as React from "react"

import { useDescribes } from "@/hooks/use-describes"
import { cn } from "@/lib/utils"

/** A 672px column with the title of the page, for pages made of choices. */
function SettingsPage({
  className,
  title,
  description,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & { title: string; description?: React.ReactNode }) {
  return (
    <div
      data-slot="settings-page"
      className={cn("mx-auto vstack w-full max-w-2xl gap-8 px-4 pt-page-top pb-16", className)}
      {...props}
    >
      <div>
        <h1 className="text-2xl font-semibold text-balance">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {children}
    </div>
  )
}

function SettingsSection({
  className,
  title,
  description,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & { title?: string; description?: React.ReactNode }) {
  return (
    <section data-slot="settings-section" className={cn("vstack gap-3", className)} {...props}>
      {title && (
        <div>
          <h2 className="text-sm font-semibold">{title}</h2>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
      )}
      {children}
    </section>
  )
}

/** Views on the left, search and the main action on the right. */
function SettingsToolbar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="settings-toolbar" className={cn("ends w-full shrink-0 flex-wrap gap-2", className)} {...props} />
  )
}

/** Rows that belong together. Their words start where the title starts, and the ground under the pointer reaches further. */
function SettingsGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="settings-group" className={cn("-mx-3 rows", className)} {...props} />
}

/** A label and its explanation on the left, one control on the right. Under the pointer a pale ground ties them together. */
function SettingsRow({
  className,
  title,
  description,
  htmlFor,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  /** The `id` of the control the title belongs to. */
  htmlFor?: string
}) {
  const Title = htmlFor ? "label" : "div"
  const id = useDescribes(undefined, Boolean(description))
  return (
    <div
      data-slot="settings-row"
      className={cn("ends min-h-12 gap-4 row-ground px-3 py-2.5", className)}
      {...props}
    >
      <div className="min-w-0">
        <Title htmlFor={htmlFor} className="block text-sm font-medium">
          {title}
        </Title>
        {description && (
          <p id={id} className="text-sm text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      <div className="hstack shrink-0 gap-2">{children}</div>
    </div>
  )
}

export { SettingsGroup, SettingsPage, SettingsRow, SettingsSection, SettingsToolbar }
