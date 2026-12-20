"use client"

import * as React from "react"
import { Tabs as Base } from "@base-ui/react/tabs"

import { cn } from "@/lib/utils"

/** Topics on the left, each a soft button. The chosen one has a grey ground and explains itself, its picture fills the right side. */
function SiteSwitcher({
  className,
  header,
  items,
  defaultValue = items[0]?.id,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  header?: React.ReactNode
  items: { id: string; title: string; description?: React.ReactNode; content: React.ReactNode }[]
  defaultValue?: string
}) {
  const [value, setValue] = React.useState<string>(defaultValue)
  return (
    <Base.Root
      data-slot="site-switcher"
      orientation="vertical"
      value={value}
      onValueChange={(next) => setValue(next as string)}
      className={cn("grid gap-10 lg:grid-cols-12 lg:gap-x-6 lg:pe-6", className)}
      {...props}
    >
      <div className="vstack min-w-0 gap-10 lg:col-span-4 lg:px-6">
        {header}
        <Base.List activateOnFocus className="-mx-2 vstack gap-px lg:-mx-4">
          {items.map((item) => (
            <Base.Tab
              key={item.id}
              value={item.id}
              data-slot="site-switcher-tab"
              className="group/switch relative cursor-pointer rounded-xl px-2 py-2 text-start focus-glow transition-colors duration-fast focus-visible:z-10 lg:px-4 lg:py-2.5 data-active:bg-muted"
            >
              <span className="block text-lg leading-7 font-medium text-muted-foreground transition-colors group-hover/switch:text-foreground group-data-active/switch:text-foreground">
                {item.title}
              </span>
              {item.description && (
                <span className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-slow ease-smooth-out group-data-active/switch:grid-rows-[1fr] group-data-active/switch:opacity-100 motion-reduce:transition-none">
                  <span className="overflow-hidden">
                    <span className="mt-0.5 block text-base leading-6 text-muted-foreground">{item.description}</span>
                  </span>
                </span>
              )}
            </Base.Tab>
          ))}
        </Base.List>
      </div>
      {items.map((item) => (
        <Base.Panel key={item.id} value={item.id} className="min-w-0 rounded-4xl focus-glow lg:col-span-8">
          {item.content}
        </Base.Panel>
      ))}
    </Base.Root>
  )
}

export { SiteSwitcher }
