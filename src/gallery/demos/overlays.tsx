import * as React from "react"
import {
  Calendar03Icon,
  Copy01Icon,
  Delete02Icon,
  InboxIcon,
  PencilEdit02Icon,
  Settings01Icon,
  UserAdd01Icon,
  UserMultiple02Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandItemValue,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { HoverCard, HoverCardContent, HoverCardSeparator, HoverCardTrigger } from "@/components/ui/hover-card"
import { Icon } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import { Kbd } from "@/components/ui/kbd"
import { Link } from "@/components/ui/link"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { toast } from "@/components/ui/sonner"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { orders, people, stages } from "@/components/samples/data"
import { StageMark } from "@/components/samples/order-pills"

/** A short task. It stops everything else, so keep it to one decision. With a form around its parts, Enter sends it. */
export function Dialog_Form() {
  const [open, setOpen] = React.useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" />}>New customer</DialogTrigger>
      <DialogContent>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            // What people have typed is in `new FormData(event.currentTarget)`.
            setOpen(false)
          }}
        >
          <DialogHeader>
            <DialogTitle>New customer</DialogTitle>
            <DialogDescription>You can add an address later.</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="d-name">Name</FieldLabel>
              <Input id="d-name" name="name" placeholder="Halden Couriers" />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <Button type="submit">Add customer</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/** Before something that cannot be undone. Say what will happen and name the button after it. */
export function AlertDialog_Delete() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive" />}>Delete order</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete WO-1042?</AlertDialogTitle>
          <AlertDialogDescription>
            The order and its 4 photos are removed for everyone. This cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep it</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete order</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

/** From the side. For looking at something without losing the page. */
export function Sheet_Side() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Open the order</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>WO-1042</SheetTitle>
          <SheetDescription>Full service before touring season</SheetDescription>
        </SheetHeader>
        <SheetBody>
          <p className="text-sm text-muted-foreground">
            Anything fits here. The header and the footer stay in place while this part scrolls.
          </p>
        </SheetBody>
        <SheetFooter>
          <SheetClose render={<Button variant="outline" />}>Close</SheetClose>
          <Button>Start work</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

/** On a phone. It follows the finger and can be thrown away. */
export function Drawer_Bottom() {
  return (
    <Drawer grip>
      <DrawerTrigger render={<Button variant="outline" />}>Open the drawer</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Ready for pickup</DrawerTitle>
          <DrawerDescription>Send a message to Halden Couriers?</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button />}>Send</DrawerClose>
          <DrawerClose render={<Button variant="outline" />}>Not now</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

/** Next to its trigger. For a small form or an explanation. */
export function Popover_Basic() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Opening hours</PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Opening hours</PopoverTitle>
          <PopoverDescription>Slots are offered inside these hours.</PopoverDescription>
        </PopoverHeader>
        <Field orientation="horizontal">
          <FieldLabel htmlFor="p-from">From</FieldLabel>
          <Input id="p-from" type="time" defaultValue="08:30" className="w-28" />
        </Field>
      </PopoverContent>
    </Popover>
  )
}

/** Names a control that has only an icon. Never hide anything people need in one. */
export function Tooltip_Basic() {
  return (
    <div className="flex gap-2">
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Invite" />}>
          <Icon icon={UserAdd01Icon} />
        </TooltipTrigger>
        <TooltipContent>Invite</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Duplicate" />}>
          <Icon icon={Copy01Icon} />
        </TooltipTrigger>
        <TooltipContent arrow>
          Duplicate <Kbd>⌘D</Kbd>
        </TooltipContent>
      </Tooltip>
    </div>
  )
}

/** A preview. It opens after a moment, so passing over a name does nothing. */
export function HoverCard_Person() {
  const person = people[2]
  return (
    <HoverCard>
      <HoverCardTrigger render={<Link href="#HoverCard" className="text-sm" />}>{person.name}</HoverCardTrigger>
      <HoverCardContent className="flex items-center gap-3">
        <Avatar size="lg" color={person.color}>
          <AvatarFallback>{person.initials}</AvatarFallback>
        </Avatar>
        <div className="text-sm">
          <div className="font-medium">{person.name}</div>
          <div className="text-muted-foreground">{person.role}, at the bench today</div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}

/** Two parts. A line from edge to edge, and more room with `--hovercard-padding`. */
export function HoverCard_Parts() {
  const order = orders[0]
  return (
    <HoverCard>
      <HoverCardTrigger render={<Link href="#HoverCard" className="text-sm" />}>{order.id}</HoverCardTrigger>
      <HoverCardContent className="flex w-72 flex-col gap-3 [--hovercard-padding:--spacing(4)]">
        <div className="flex flex-col gap-0.5">
          <div className="font-medium">{order.title}</div>
          <div className="text-muted-foreground">{order.customer}</div>
        </div>
        <HoverCardSeparator />
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5">
            <StageMark stage={order.stage} /> {stages[order.stage].label}
          </span>
          <span className="text-muted-foreground">{order.hours} hours</span>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}

/** Actions. Icons in one column, shortcuts in another, the dangerous one last. */
export function DropdownMenu_Actions() {
  const [mine, setMine] = React.useState(true)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>Order</DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>WO-1042</DropdownMenuLabel>
          <DropdownMenuItem>
            <Icon icon={PencilEdit02Icon} /> Edit
            <DropdownMenuShortcut>E</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Icon icon={Copy01Icon} /> Duplicate
            <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <Icon icon={UserMultiple02Icon} /> Assign to
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              {people.slice(0, 3).map((person) => (
                <DropdownMenuItem key={person.id}>{person.name}</DropdownMenuItem>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked={mine} onCheckedChange={setMine}>
          Follow changes
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <Icon icon={Delete02Icon} /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** Right click. The same actions, where the pointer is. */
export function ContextMenu_Area() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-28 max-w-md items-center justify-center rounded-2xl border border-dashed border-strong-border text-sm text-muted-foreground">
        Right click here
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>
          Open
          <ContextMenuShortcut>↵</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>Copy link</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

/** For tools with many commands. Open one menu, then move between them. */
export function Menubar_Basic() {
  return (
    <Menubar className="w-fit">
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New order <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>Import…</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            Print <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>List</MenubarItem>
          <MenubarItem>Board</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}

/** Everything from the keyboard. Pages, records and actions in one list. */
export function Command_Palette() {
  const [open, setOpen] = React.useState(false)
  const list = (
    <>
      <CommandInput placeholder="Search or run a command…" />
      <CommandList>
        <CommandEmpty title="Nothing matches" description="Try a number, a name or a verb." />
        <CommandGroup heading="Go to">
          <CommandItem>
            <Icon icon={InboxIcon} /> Inbox
            <CommandShortcut>G I</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <Icon icon={Wrench01Icon} /> Orders
            <CommandItemValue>24 open</CommandItemValue>
          </CommandItem>
          <CommandItem>
            <Icon icon={Calendar03Icon} /> Calendar
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading="Actions">
          <CommandItem>
            <Icon icon={UserAdd01Icon} /> Invite a person
          </CommandItem>
          <CommandItem>
            <Icon icon={Settings01Icon} /> Open settings
            <CommandShortcut>⌘,</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
      <CommandFooter className="px-4">
        <span className="flex items-center gap-1.5">
          <Kbd>↑↓</Kbd> Move
        </span>
        <span className="flex items-center gap-1.5">
          <Kbd>↵</Kbd> Open
        </span>
      </CommandFooter>
    </>
  )
  return (
    <div className="flex flex-col items-start gap-4">
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open as a dialog
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        {list}
      </CommandDialog>
      <Command className="w-full max-w-lg rounded-2xl border">{list}</Command>
    </div>
  )
}

/** After the fact. What happened, and a way back when there is one. */
export function Sonner_Kinds() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        onClick={() => toast("Order moved to Thursday", { action: { label: "Undo", onClick: () => {} } })}
      >
        With undo
      </Button>
      <Button variant="outline" onClick={() => toast.success("Message sent to Halden Couriers")}>
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.error("The invoice was not sent", { description: "The address is missing. Add it and try again." })
        }
      >
        Error
      </Button>
    </div>
  )
}
