"use client"

import * as React from "react"
import { Menubar as Base } from "@base-ui/react/menubar"

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

/** The menus of an app in one row. With one of them open, the pointer opens the next one by passing over it. */
function Menubar({ className, ...props }: Base.Props) {
  return (
    <Base data-slot="menubar" className={cn("inline-flex h-8 gap-0.5 rounded-lg border p-0.5", className)} {...props} />
  )
}

const MenubarMenu = DropdownMenu

function MenubarTrigger({ className, ...props }: React.ComponentProps<typeof DropdownMenuTrigger>) {
  return (
    <DropdownMenuTrigger
      data-slot="menubar-trigger"
      className={cn(
        "rounded-md px-2 text-xs font-medium text-foreground/80 focus-glow select-none hover:bg-muted hover:text-foreground data-popup-open:bg-muted data-popup-open:text-foreground",
        className
      )}
      {...props}
    />
  )
}

/** Its edge lines up with the bar, not with the button. */
function MenubarContent(props: React.ComponentProps<typeof DropdownMenuContent>) {
  return <DropdownMenuContent data-slot="menubar-content" sideOffset={8} alignOffset={-4} {...props} />
}

export {
  Menubar,
  MenubarContent,
  MenubarMenu,
  MenubarTrigger,
  DropdownMenuCheckboxItem as MenubarCheckboxItem,
  DropdownMenuGroup as MenubarGroup,
  DropdownMenuItem as MenubarItem,
  DropdownMenuLabel as MenubarLabel,
  DropdownMenuRadioGroup as MenubarRadioGroup,
  DropdownMenuRadioItem as MenubarRadioItem,
  DropdownMenuSeparator as MenubarSeparator,
  DropdownMenuShortcut as MenubarShortcut,
  DropdownMenuSub as MenubarSub,
  DropdownMenuSubContent as MenubarSubContent,
  DropdownMenuSubTrigger as MenubarSubTrigger,
}
