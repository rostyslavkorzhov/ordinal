"use client"

import * as React from "react"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { cn } from "@/lib/utils"

/** Questions in one 816px column, each a row with a ground of its own. Several can be open at once. */
function SiteFaq({
  className,
  items,
  defaultOpen = [0],
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  items: { question: string; answer: React.ReactNode }[]
  defaultOpen?: number[]
}) {
  return (
    <div data-slot="site-faq" className={cn("mx-auto mt-18 w-full max-w-204", className)} {...props}>
      <Accordion multiple defaultValue={defaultOpen}>
        {items.map((item, index) => (
          <AccordionItem key={item.question} value={index} className="[--row-radius:var(--radius-2xl)]">
            <AccordionTrigger marker="plus" className="rounded-2xl px-4 py-4 text-lg leading-7 sm:px-5">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-5 text-md leading-6 sm:px-5">{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}

export { SiteFaq }
