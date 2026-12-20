import * as React from "react"
import { SourceCodeIcon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Sheet, SheetBody, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Code } from "@/gallery/code"
import { Inspect } from "@/gallery/inspect"
import { Sentence } from "@/gallery/sentence"
import { codeOf, type Demo } from "@/gallery/source"
import { cn } from "@/lib/utils"

/** The file with the small pieces. All other samples of the page are whole screens. */
export const isTile = (demo: Demo) => demo.file === "tiles"

/**
 * Three stacks side by side, then one piece over the full width. The stacks are put together by hand, so that they come
 * out about equally high. The last piece of each takes the few pixels that are missing.
 */
const layout: { stacks: string[][]; wide: string }[] = [
  {
    stacks: [
      ["Sales", "TimeOff"],
      ["Booking", "Code"],
      ["Books", "Uploads"],
    ],
    wide: "ProjectPlan",
  },
  {
    stacks: [
      ["Delivery", "Storage"],
      ["Plans", "Meeting"],
      ["Conversation", "Bills"],
    ],
    wide: "Timetable",
  },
  {
    stacks: [
      ["Basket", "Status"],
      ["Ticket", "Hiring"],
      ["Feedback", "Shifts"],
    ],
    wide: "Stories",
  },
  {
    stacks: [
      ["Running", "Room"],
      ["OnCall", "Sharing"],
      ["Countries", "Contract"],
    ],
    wide: "Expenses",
  },
]

/** A piece with the button for its code. It lies on the edge, where no piece has anything to click. */
function Tile({
  demo,
  inspect,
  className,
  onCode,
}: {
  demo: Demo
  inspect: boolean
  className?: string
  onCode: (demo: Demo) => void
}) {
  return (
    <div
      role="group"
      id={demo.name}
      aria-label={demo.title}
      data-gallery-demo={demo.id}
      className={cn("group/tile relative grid min-w-0 scroll-mt-8 grid-cols-[minmax(0,1fr)]", className)}
    >
      <Inspect fill on={inspect}>
        <demo.Component />
      </Inspect>
      <Button
        variant="outline"
        size="xs"
        aria-label={`Code of “${demo.title}”`}
        className="absolute end-5 -top-3 z-20 rounded-full opacity-0 shadow-raised transition-opacity duration-quick group-hover/tile:opacity-100 focus-visible:opacity-100 max-sm:hidden pointer-coarse:opacity-100"
        onClick={() => onCode(demo)}
      >
        <Icon data-icon="inline-start" icon={SourceCodeIcon} />
        Code
      </Button>
    </div>
  )
}

/** The code of one piece, at the side of the page. It stays in there while the sheet goes away. */
function CodeSheet({ demo, open, onClose }: { demo?: Demo; open: boolean; onClose: () => void }) {
  const [code, setCode] = React.useState("")
  React.useEffect(() => {
    if (demo) void codeOf(demo).then(setCode)
  }, [demo])
  return (
    <Sheet open={open} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-full sm:max-w-2xl">
        <SheetHeader>
          <SheetTitle>{demo?.title}</SheetTitle>
          <SheetDescription>{demo && <Sentence>{demo.text}</Sentence>}</SheetDescription>
        </SheetHeader>
        <SheetBody>
          <Code className="**:data-[slot=code-block-content]:max-h-none">{code}</Code>
        </SheetBody>
      </SheetContent>
    </Sheet>
  )
}

/** All small pieces. On a tablet the third stack becomes a row below the other two, on a phone everything is one column. */
export function Examples({ demos, inspect }: { demos: Demo[]; inspect: boolean }) {
  const [shown, setShown] = React.useState<Demo>()
  const [open, setOpen] = React.useState(false)
  const tile = (id: string, className?: string) => (
    <Tile
      key={id}
      demo={demos.find((demo) => demo.id === id)!}
      inspect={inspect}
      className={className}
      onCode={(demo) => {
        setShown(demo)
        setOpen(true)
      }}
    />
  )
  return (
    <div className="@container flex flex-col gap-4">
      {layout.map(({ stacks, wide }) => (
        <React.Fragment key={wide}>
          <div className="grid gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3">
            {stacks.map((stack, index) => (
              <div
                key={stack[0]}
                className={cn(
                  "flex min-w-0 flex-col gap-4",
                  index === 2 && "@2xl:col-span-2 @2xl:grid @2xl:grid-cols-2 @5xl:col-span-1 @5xl:flex"
                )}
              >
                {stack.map((id, place) => tile(id, place === stack.length - 1 ? "grow" : undefined))}
              </div>
            ))}
          </div>
          {tile(wide)}
        </React.Fragment>
      ))}
      <CodeSheet demo={shown} open={open} onClose={() => setOpen(false)} />
    </div>
  )
}
