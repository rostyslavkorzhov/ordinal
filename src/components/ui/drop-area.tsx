"use client"

import * as React from "react"

import { Empty } from "@/components/ui/empty"
import { useFileDrop } from "@/hooks/use-file-drop"
import { cn } from "@/lib/utils"

/** Whether a file fits an `accept` list such as `"image/*,.pdf"`. A drop does not check this by itself. */
function accepted(file: File, accept: string) {
  return accept
    .split(",")
    .map((rule) => rule.trim().toLowerCase())
    .some((rule) =>
      rule.startsWith(".")
        ? file.name.toLowerCase().endsWith(rule)
        : rule.endsWith("/*")
          ? file.type.startsWith(rule.slice(0, -1))
          : file.type === rule
    )
}

/** Takes files that are dropped on it, or picked after a click. Say what may come in with the parts of `Empty`. */
function DropArea({
  className,
  onFiles,
  accept,
  multiple = true,
  disabled = false,
  children,
  ...props
}: Omit<React.ComponentProps<"label">, "onDrop"> & {
  /** Gets the files that fit `accept`. The area does not upload anything itself. */
  onFiles: (files: File[]) => void
  /** What may come in, as on a file input: `"image/*,.pdf"`. */
  accept?: string
  multiple?: boolean
  disabled?: boolean
}) {
  const take = (files: File[]) => {
    const fitting = accept ? files.filter((file) => accepted(file, accept)) : files
    if (fitting.length) onFiles(multiple ? fitting : fitting.slice(0, 1))
  }
  const drop = useFileDrop(disabled ? undefined : take)
  return (
    <Empty
      data-slot="drop-area"
      variant="dashed"
      // A label passes every click on to its input, and its text is the name of the input.
      render={<label {...props} />}
      className={cn(
        "relative cursor-pointer transition-colors duration-quick hover:bg-(--surface-hover) has-disabled:cursor-default has-disabled:opacity-60 has-disabled:hover:bg-transparent has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/30 data-drag-active:border-interactive-border data-drag-active:bg-interactive-soft",
        className
      )}
      {...drop}
    >
      <input
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        className="sr-only"
        onChange={(event) => {
          take([...(event.target.files ?? [])])
          // So that the same file can be picked again after it was removed.
          event.target.value = ""
        }}
      />
      {children}
    </Empty>
  )
}

export { DropArea }
