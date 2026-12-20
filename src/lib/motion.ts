/**
 * Entrances and exits, shared so every floating surface moves the same way.
 * Opening is always slower than closing. All of it switches off for people who ask for less motion.
 */
const still = "motion-reduce:animate-none motion-reduce:transition-none"
const fade = "data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0"

/** Menus, popovers and selects: grow from the trigger, 97% to 100% in 250ms, and leave in 150ms. */
export const popupMotion = `origin-(--transform-origin) ease-smooth-out ${fade} data-open:zoom-in-97 data-open:duration-fast data-closed:zoom-out-99 data-closed:duration-quick ${still}`

/** Tooltips: quicker, and they travel 4px away from what they describe. */
export const tooltipMotion = [
  `origin-(--transform-origin) ease-out ${fade} data-open:zoom-in-98 data-open:duration-quick data-closed:zoom-out-98 data-closed:duration-micro`,
  "data-[side=bottom]:data-open:slide-in-from-top-1 data-[side=bottom]:data-closed:slide-out-to-top-1 data-[side=top]:data-open:slide-in-from-bottom-1 data-[side=top]:data-closed:slide-out-to-bottom-1",
  "data-[side=left]:data-open:slide-in-from-right-1 data-[side=left]:data-closed:slide-out-to-right-1 data-[side=right]:data-open:slide-in-from-left-1 data-[side=right]:data-closed:slide-out-to-left-1",
  "data-[side=inline-start]:data-open:slide-in-from-end-1 data-[side=inline-start]:data-closed:slide-out-to-end-1 data-[side=inline-end]:data-open:slide-in-from-start-1 data-[side=inline-end]:data-closed:slide-out-to-start-1",
  still,
].join(" ")

/** Dialogs: 96% to 100% in place. */
export const dialogMotion = `ease-smooth-out ${fade} data-open:zoom-in-96 data-open:duration-fast data-closed:zoom-out-96 data-closed:duration-quick ${still}`

/** The scrim behind a dialog. It keeps the dialog's pace. */
export const overlayMotion = `ease-smooth-out ${fade} data-open:duration-fast data-closed:duration-quick ${still}`

/** Sheets: travel up to 100px from their edge with a trace of blur. */
export const sheetMotion = [
  `ease-smooth-out ${fade} data-open:blur-in-2 data-open:duration-slow data-closed:blur-out-2 data-closed:duration-medium`,
  "data-[side=top]:data-open:slide-in-from-top-[min(30%,100px)] data-[side=top]:data-closed:slide-out-to-top-[min(30%,100px)] data-[side=bottom]:data-open:slide-in-from-bottom-[min(30%,100px)] data-[side=bottom]:data-closed:slide-out-to-bottom-[min(30%,100px)]",
  "data-[side=left]:data-open:slide-in-from-left-[100px] data-[side=left]:data-closed:slide-out-to-left-[100px] data-[side=right]:data-open:slide-in-from-right-[100px] data-[side=right]:data-closed:slide-out-to-right-[100px]",
  "data-[side=inline-start]:data-open:slide-in-from-start-[100px] data-[side=inline-start]:data-closed:slide-out-to-start-[100px] data-[side=inline-end]:data-open:slide-in-from-end-[100px] data-[side=inline-end]:data-closed:slide-out-to-end-[100px]",
  still,
].join(" ")

/** The scrim behind a sheet. */
export const sheetOverlayMotion = `ease-smooth-out ${fade} data-open:duration-slow data-closed:duration-medium ${still}`

/** A sheet that comes up from the bottom edge, all the way. */
export const drawerMotion = `ease-smooth-out data-open:animate-in data-open:slide-in-from-bottom data-open:duration-slow data-closed:animate-out data-closed:slide-out-to-bottom data-closed:duration-medium ${still}`

/** Content that arrives on its own: a new message, a saved row, a revealed panel. */
export const enterMotion = `animate-in fade-in-0 slide-in-from-bottom-2 blur-in-2 ease-smooth-out duration-fast ${still}`

/** A mark that confirms something: pops in with a small overshoot. */
export const popMotion = `animate-in zoom-in-50 fill-mode-backwards ease-bounce duration-fast delay-150 ${still}`
