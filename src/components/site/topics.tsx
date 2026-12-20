"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * A longer story told while people scroll: the topics stay in view on the left and the current one explains itself,
 * its picture fills the right half. On phones, and for people who ask for less motion, it is a plain stack.
 * Both bring their own space above and below.
 */
function SiteTopics({
  className,
  header,
  items,
  step = 90,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  header?: React.ReactNode
  items: { id: string; title: string; description: React.ReactNode; content: React.ReactNode }[]
  /** How far people scroll per topic, in percent of the window. */
  step?: number
}) {
  const track = React.useRef<HTMLDivElement>(null)
  const [active, setActive] = React.useState(0)

  React.useEffect(() => {
    const element = track.current
    if (!element) return
    const marks = [...element.querySelectorAll<HTMLElement>("[data-topic-mark]")]
    // Whichever mark crosses the middle of the window is the current topic.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(marks.indexOf(entry.target as HTMLElement))
      },
      { rootMargin: "-50% 0px -50% 0px" }
    )
    marks.forEach((mark) => observer.observe(mark))
    return () => observer.disconnect()
  }, [items.length])

  const show = (index: number) => {
    const mark = track.current?.querySelectorAll<HTMLElement>("[data-topic-mark]")[index]
    mark?.scrollIntoView({ block: "center", behavior: "smooth" })
  }
  return (
    <div data-slot="site-topics" className={cn("relative", className)} {...props}>
      <div className="vstack gap-12 py-16 sm:py-24 lg:hidden motion-reduce:lg:flex">
        {header && <div className="lg:px-6">{header}</div>}
        {items.map((item) => (
          <section key={item.id} className="vstack gap-4 lg:px-6">
            <div className="vstack gap-1">
              <h3 className="text-lg leading-7 font-medium">{item.title}</h3>
              <p className="text-base leading-6 text-pretty text-muted-foreground">{item.description}</p>
            </div>
            <div className="-mx-3 overflow-hidden rounded-4xl bg-muted lg:mx-0">{item.content}</div>
          </section>
        ))}
      </div>
      <div
        ref={track}
        data-slot="site-topics-track"
        className="relative hidden motion-safe:lg:block"
        style={{ height: `${items.length * step + 100}svh` }}
      >
        <div aria-hidden className="absolute inset-x-0 top-[50svh] bottom-[50svh] -z-10 vstack">
          {items.map((item) => (
            <span key={item.id} data-topic-mark className="flex-1" />
          ))}
        </div>
        <div className="sticky top-0 grid h-svh grid-cols-2 gap-x-6 py-24">
          <div className="vstack min-w-0 justify-between gap-10 px-6">
            {header}
            <ol className="-mx-4 vstack max-w-lg gap-px">
              {items.map((item, index) => (
                <li
                  key={item.id}
                  data-active={index === active || undefined}
                  className="group/topic rounded-xl px-4 py-2.5 transition-colors duration-fast data-active:bg-muted"
                >
                  <button
                    type="button"
                    aria-current={index === active ? "step" : undefined}
                    onClick={() => show(index)}
                    className="cursor-pointer rounded-sm text-start text-lg leading-7 font-medium text-muted-foreground focus-glow transition-colors group-data-active/topic:text-foreground hover:text-foreground"
                  >
                    {item.title}
                  </button>
                  <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-slow ease-smooth-out group-data-active/topic:grid-rows-[1fr] group-data-active/topic:opacity-100">
                    <p className="overflow-hidden text-base leading-6 text-pretty text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative me-6 min-h-0 overflow-hidden rounded-4xl bg-muted">
            {items.map((item, index) => (
              <div
                key={item.id}
                inert={index !== active}
                className={cn(
                  "absolute inset-0 transition-opacity duration-medium ease-smooth-out",
                  index === active ? "opacity-100" : "opacity-0"
                )}
              >
                {item.content}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export { SiteTopics }
