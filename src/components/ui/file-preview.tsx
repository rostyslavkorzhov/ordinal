import * as React from "react"
import {
  File01Icon,
  Folder01Icon,
  Image01Icon,
  MusicNote01Icon,
  Pdf01Icon,
  Video01Icon,
  Xls01Icon,
} from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import type { Hue } from "@/lib/tokens"
import { cn } from "@/lib/utils"

export type FileKind = "document" | "sheet" | "image" | "pdf" | "video" | "audio" | "other"

const icons = {
  document: File01Icon,
  sheet: Xls01Icon,
  image: Image01Icon,
  pdf: Pdf01Icon,
  video: Video01Icon,
  audio: MusicNote01Icon,
  other: File01Icon,
}

const endings: Record<string, FileKind> = {
  doc: "document",
  docx: "document",
  md: "document",
  txt: "document",
  odt: "document",
  csv: "sheet",
  xls: "sheet",
  xlsx: "sheet",
  ods: "sheet",
  png: "image",
  jpg: "image",
  jpeg: "image",
  gif: "image",
  svg: "image",
  webp: "image",
  pdf: "pdf",
  mp4: "video",
  mov: "video",
  webm: "video",
  mp3: "audio",
  wav: "audio",
}

/** The kind of a file, read from the end of its name. */
function fileKind(name: string): FileKind {
  return endings[name.split(".").pop()?.toLowerCase() ?? ""] ?? "other"
}

/** The icon for a file. */
function FileIcon({
  kind,
  name,
  ...props
}: Omit<React.ComponentProps<typeof Icon>, "icon"> & {
  /** What `fileKind(name)` returns. */
  kind?: FileKind
  name?: string
}) {
  return <Icon icon={icons[kind ?? fileKind(name ?? "")]} {...props} />
}

const lines = ["92%", "78%", "86%", "60%", "94%", "72%", "40%"]

/** What a file looks like before it is opened: the picture itself, or a sheet of paper that stands for it. */
function FilePreview({
  className,
  kind,
  name,
  src,
  alt = "",
  ratio = 4 / 3,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** What `fileKind(name)` returns. */
  kind?: FileKind
  name?: string
  /** A picture. Without one the kind of file is drawn. */
  src?: string
  /** What the picture shows. Leave it empty when the name of the file is next to it. */
  alt?: string
  /** Width divided by height. */
  ratio?: number
}) {
  const type = kind ?? fileKind(name ?? "")
  // Safari takes another width for the ratio when it has to work it out from two sides.
  const paper = "absolute start-1/5 top-[18%] aspect-[3/4] w-3/5 overflow-hidden rounded-t-sm border bg-card"
  return (
    <div
      data-slot="file-preview"
      data-kind={type}
      className={cn(
        "@container relative centered aspect-(--ratio) icons-24 w-full overflow-hidden rounded-lg bg-muted text-muted-foreground [--icon-stroke:1.6px]",
        className
      )}
      style={{ "--ratio": ratio, ...style } as React.CSSProperties}
      {...props}
    >
      {children ??
        (src ? (
          <img src={src} alt={alt} className="size-full object-cover" />
        ) : type === "document" || type === "pdf" ? (
          <div aria-hidden data-slot="file-preview-illustration" className={cn(paper, "vstack gap-[3.6cqw] p-[7cqw]")}>
            <span className="h-[4cqw] w-1/2 shrink-0 rounded-full bg-strong-border" />
            {lines.map((width, index) => (
              <span key={index} className="h-[2cqw] shrink-0 rounded-full bg-border" style={{ width }} />
            ))}
          </div>
        ) : type === "sheet" ? (
          <div aria-hidden data-slot="file-preview-illustration" className={cn(paper, "vstack gap-[3.6cqw] p-[6cqw]")}>
            {Array.from({ length: 8 }, (_, row) => (
              <span key={row} className="flex shrink-0 gap-[4cqw]">
                <span className={cn("h-[2.5cqw] flex-1 rounded-full", row === 0 ? "bg-strong-border" : "bg-border")} />
                <span className={cn("h-[2.5cqw] w-1/4 rounded-full", row === 0 ? "bg-strong-border" : "bg-border")} />
              </span>
            ))}
          </div>
        ) : (
          <FileIcon kind={type} />
        ))}
    </div>
  )
}

/** A folder in the colour people gave it. */
function FolderMark({ className, color, ...props }: Omit<React.ComponentProps<"span">, "color"> & { color?: Hue }) {
  return (
    <span
      data-slot="folder-mark"
      className={cn(
        color && `hue-${color}`,
        "inline-centered icons-16 shrink-0",
        color ? "text-hue-icon" : "text-muted-foreground",
        className
      )}
      {...props}
    >
      <Icon icon={Folder01Icon} className={color && "[&>path:first-child]:fill-hue-soft"} />
    </span>
  )
}

/** A 40px tile for a file or a page in a row, next to its name. */
function FileTile({
  className,
  kind,
  name,
  src,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  /** What `fileKind(name)` returns. */
  kind?: FileKind
  name?: string
  /** A picture. Without one the kind of file is drawn. */
  src?: string
}) {
  return (
    <span
      data-slot="file-tile"
      className={cn(
        "centered icons-20 size-10 shrink-0 overflow-hidden rounded-lg border border-border bg-muted/40 text-muted-foreground",
        className
      )}
      {...props}
    >
      {src ? <img src={src} alt="" className="size-full object-cover" /> : <FileIcon kind={kind} name={name} />}
    </span>
  )
}

export { FileIcon, fileKind, FilePreview, FileTile, FolderMark }
