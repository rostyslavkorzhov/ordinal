import * as React from "react"

/** The element that takes everything opening over an app in a frame. It is `null` until the frame is in the page. */
export const FrameContext = React.createContext<HTMLElement | null | undefined>(undefined)

/** Where a popup is put in the page: into the frame around it. Without one this is `undefined`, and it covers the window. */
export function useFrame() {
  return React.use(FrameContext)
}

/** A window in a frame holds the focus like any other, but the page around the frame can still scroll. */
export function useModal<Modal>(modal: Modal | true = true) {
  const framed = useFrame() !== undefined
  return framed && modal === true ? "trap-focus" : modal
}
