import * as React from "react"

const carriesFiles = (event: React.DragEvent) => event.dataTransfer.types.includes("Files")

/**
 * Lets an area take files that are dragged over it. Spread the result on the area: while a file hangs over it, it
 * carries `data-drag-active`. Without `onFiles` nothing happens.
 */
export function useFileDrop(onFiles?: (files: File[]) => void) {
  const [active, setActive] = React.useState(false)
  // Moving onto a child leaves the parent as well, so the steps in and out are counted.
  const depth = React.useRef(0)
  if (!onFiles) return {}
  return {
    "data-drag-active": active || undefined,
    onDragEnter: (event: React.DragEvent) => {
      if (!carriesFiles(event)) return
      depth.current += 1
      setActive(true)
    },
    onDragLeave: (event: React.DragEvent) => {
      if (!carriesFiles(event)) return
      depth.current = Math.max(0, depth.current - 1)
      if (depth.current === 0) setActive(false)
    },
    onDragOver: (event: React.DragEvent) => {
      if (!carriesFiles(event)) return
      event.preventDefault()
      event.dataTransfer.dropEffect = "copy"
    },
    onDrop: (event: React.DragEvent) => {
      if (!carriesFiles(event)) return
      event.preventDefault()
      depth.current = 0
      setActive(false)
      onFiles([...event.dataTransfer.files])
    },
  }
}
