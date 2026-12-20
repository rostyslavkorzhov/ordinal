import { Link } from "@/components/ui/link"

/**
 * A sentence with its `names` set as code. With `links`, the name of a component becomes a link to its page. The sentence
 * keeps its own direction, so that its full stop stays at its end when the page is read from the right.
 */
export function Sentence({
  children,
  links,
}: {
  children: string
  links?: ReadonlyMap<string, { address: string; title: string }>
}) {
  return (
    <bdi>
      {children.split("`").map((part, i) => {
        if (i % 2 === 0) return part
        const page = links?.get(part)
        return page ? (
          <Link key={i} href={page.address}>
            {page.title}
          </Link>
        ) : (
          <code key={i} className="font-mono text-[0.9em] text-foreground">
            {part}
          </code>
        )
      })}
    </bdi>
  )
}
