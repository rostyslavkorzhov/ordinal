import * as React from "react"
import { Cancel01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/ui/icon"
import { Kbd } from "@/components/ui/kbd"
import { Link } from "@/components/ui/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Heading, Text } from "@/components/ui/typography"
import { Sentence } from "@/gallery/sentence"
import { byFile, list, usersOf, type Docs, type FieldDocs, type PartDocs } from "@/gallery/source"
import { colours } from "@/lib/tokens"
import base from "@/styles/base.css?raw"

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex min-w-0 flex-col gap-4">
      <Heading as="h2" size="3" id={id}>
        {title}
      </Heading>
      {children}
    </section>
  )
}

const advice = {
  do: { title: "Do", icon: Tick02Icon, look: "bg-success text-success-foreground" },
  avoid: { title: "Avoid", icon: Cancel01Icon, look: "bg-destructive/10 text-destructive" },
}

function Advice({ kind, items }: { kind: keyof typeof advice; items: string[] }) {
  const { title, icon, look } = advice[kind]
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <Heading as="h3" size="4">
        {title}
      </Heading>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm text-pretty text-strong-foreground">
            <span
              aria-hidden
              className={`mt-0.5 flex icons-10 size-4 shrink-0 items-center justify-center rounded-2xs ${look}`}
            >
              <Icon icon={icon} />
            </span>
            <span>
              <Sentence links={byFile}>{item}</Sentence>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Keys({ keys }: { keys: Docs["keys"] }) {
  return (
    <Table className="max-w-2xl">
      <TableHeader>
        <TableRow>
          <TableHead className="w-36 sm:w-56">Keys</TableHead>
          <TableHead>What they do</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {keys.map(([names, text], i) => (
          <TableRow key={i}>
            <TableCell>
              <span className="flex flex-wrap items-center gap-1">
                {names.map((key, i) =>
                  key === "to" || key === "and an arrow" ? (
                    <span key={i} className="text-muted-foreground">
                      {key}
                    </span>
                  ) : (
                    // A key held down with another one stands in one name: "Shift Enter", "Shift Page Up".
                    key.match(/Page (?:Up|Down)|\S+/g)!.map((part) => <Kbd key={`${i}${part}`}>{part}</Kbd>)
                  )
                )}
              </span>
            </TableCell>
            <TableCell muted className="whitespace-normal">
              <Sentence>{text}</Sentence>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/** Four columns where there is room for them. On a phone each prop becomes a short paragraph. */
function Fields({ fields, label, defaults = true }: { fields: FieldDocs[]; label: string; defaults?: boolean }) {
  return (
    <Table
      aria-label={label}
      className="table-fixed @max-2xl:block @max-2xl:[&_:is(tr,td)]:block @max-2xl:[&_tbody]:rows @max-2xl:[&_td]:h-auto @max-2xl:[&_td]:rounded-none! @max-2xl:[&_td]:bg-transparent! @max-2xl:[&_td]:p-0! @max-2xl:[&_td:empty]:hidden @max-2xl:[&_tr]:rounded-lg @max-2xl:[&_tr]:bg-row @max-2xl:[&_tr]:px-3.5 @max-2xl:[&_tr]:py-2.5"
    >
      <TableHeader className="@max-2xl:sr-only">
        <TableRow>
          <TableHead className="w-40">Name</TableHead>
          <TableHead className="w-64">Type</TableHead>
          {defaults && <TableHead className="w-28">Default</TableHead>}
          <TableHead>What it does</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {fields.map((field) => (
          <TableRow key={field.name} className="[&>td]:align-top">
            <TableCell className="font-mono text-xs leading-5 break-words whitespace-normal">
              {field.name}
              {field.required && (
                <span className="font-sans text-muted-foreground @max-2xl:ms-2 @2xl:block">required</span>
              )}
            </TableCell>
            <TableCell muted className="font-mono text-xs leading-5 break-words whitespace-normal">
              <bdi dir="ltr">{field.type}</bdi>
            </TableCell>
            {defaults && (
              <TableCell muted className="font-mono text-xs leading-5 break-words whitespace-normal">
                {field.default && (
                  <>
                    <span className="font-sans @2xl:hidden">Default: </span>
                    <bdi dir="ltr">{field.default}</bdi>
                  </>
                )}
              </TableCell>
            )}
            <TableCell muted className="text-pretty whitespace-normal">
              {field.text && <Sentence>{field.text}</Sentence>}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/** What a part takes besides its own props. */
function Takes({ part }: { part: PartDocs }) {
  if (!part.takes.length) return null
  return <Sentence>{`Takes everything ${part.takes.map((name) => `\`${name}\``).join(" and ")} takes.`}</Sentence>
}

function Parts({ parts }: { parts: PartDocs[] }) {
  const simple = parts.filter((part) => !part.props.length)
  return (
    <>
      {parts
        .filter((part) => part.props.length)
        .map((part) => (
          <div key={part.name} className="flex min-w-0 flex-col gap-2">
            <Heading as="h3" size="4" className="font-mono text-sm">
              {part.name}
            </Heading>
            <Text tone="muted" className="max-w-2xl text-pretty">
              {part.text && <Sentence>{`${part.text} `}</Sentence>}
              <Takes part={part} />
            </Text>
            <Fields fields={part.props} label={`Props of ${part.name}`} />
          </div>
        ))}
      {simple.length > 0 && (
        <div className="flex min-w-0 flex-col gap-2">
          <Heading as="h3" size="4">
            {simple.length < parts.length ? "Parts without props of their own" : "Parts"}
          </Heading>
          <dl className="flex flex-col gap-2 text-sm">
            {simple.map((part) => (
              <div key={part.name} className="flex flex-col gap-x-4 sm:flex-row">
                <dt className="w-56 shrink-0 font-mono text-xs leading-5 break-words">{part.name}</dt>
                <dd className="min-w-0 text-pretty text-muted-foreground">
                  {part.text && <Sentence>{`${part.text} `}</Sentence>}
                  <Takes part={part} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </>
  )
}

/** Everything about a component that is not a picture: when to use it, its keys, its props, its colours. */
export function Reference({ id, docs }: { id: string; docs: Docs }) {
  return (
    <>
      {docs.do.length + docs.avoid.length > 0 && (
        <Section id={`${id}-use`} title="When to use it">
          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {docs.do.length > 0 && <Advice kind="do" items={docs.do} />}
            {docs.avoid.length > 0 && <Advice kind="avoid" items={docs.avoid} />}
          </div>
        </Section>
      )}
      {docs.keys.length > 0 && (
        <Section id={`${id}-keys`} title="Keyboard">
          <Keys keys={docs.keys} />
        </Section>
      )}
      {docs.access.length > 0 && (
        <Section id={`${id}-access`} title="Screen readers">
          <ul className="flex max-w-2xl flex-col gap-1.5 text-sm text-pretty text-strong-foreground">
            {docs.access.map((item) => (
              <li key={item}>
                <Sentence links={byFile}>{item}</Sentence>
              </li>
            ))}
          </ul>
        </Section>
      )}
      <Section id={`${id}-props`} title="Parts and props">
        <Parts parts={docs.parts} />
      </Section>
      {docs.types.length > 0 && (
        <Section id={`${id}-types`} title="Types">
          {docs.types.map((type) => (
            <div key={type.name} className="flex min-w-0 flex-col gap-2">
              <Heading as="h3" size="4" className="font-mono text-sm">
                {type.name}
              </Heading>
              {type.fields ? (
                <Fields fields={type.fields} label={`Fields of ${type.name}`} defaults={false} />
              ) : (
                <code
                  dir="ltr"
                  className="text-match-parent font-mono text-xs leading-5 break-words text-muted-foreground"
                >
                  {type.type}
                </code>
              )}
            </div>
          ))}
        </Section>
      )}
      {docs.colours.length > 0 && (
        <Section id={`${id}-colours`} title="Colours it uses">
          <ul className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-muted-foreground">
            {docs.colours.map((name) => (
              <li key={name} className="flex items-center gap-1.5">
                <span
                  aria-hidden
                  className="size-3.5 rounded-2xs ring-1 ring-foreground/15 ring-inset"
                  style={{ background: `var(--${name})` }}
                />
                {name}
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  )
}

/** The colours that `data-status-surface` brings in for the quiet buttons on a coloured surface. */
const onStatusSurfaces = new Set(
  [...base.matchAll(/\[data-status-surface="\w+"\] \{([^}]*)\}/g)].flatMap(([, rule]) =>
    [...rule.matchAll(/var\(--([\w-]+)\)/g)].map(([, name]) => name)
  )
)

/** For the page about colour: every token and the components that paint with it. */
export function TokenUse({ id }: { id: string }) {
  return (
    <Section id={id} title="Who uses which">
      <Table className="table-fixed">
        <TableHeader>
          <TableRow>
            <TableHead className="w-36 sm:w-64">Token</TableHead>
            <TableHead>Components</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {colours
            .flatMap((group) => group.tokens)
            .map(({ name }) => {
              const users = usersOf(name)
              return (
                <TableRow key={name} className="[&>td]:align-top">
                  <TableCell className="font-mono text-xs leading-5 wrap-anywhere whitespace-normal">{name}</TableCell>
                  <TableCell muted className="text-pretty whitespace-normal">
                    {users.length === 0 &&
                      (onStatusSurfaces.has(name)
                        ? "Quiet buttons on a coloured surface, see Status surfaces."
                        : "None yet. It is there for your own parts.")}
                    {users.length > 12 && `${users.length} components`}
                    {users.length <= 12 &&
                      users.map((user, i) => (
                        <React.Fragment key={user}>
                          {i > 0 && ", "}
                          <Link variant="quiet" href={byFile.get(user)?.address ?? list.address}>
                            {byFile.get(user)?.title ?? user}
                          </Link>
                        </React.Fragment>
                      ))}
                  </TableCell>
                </TableRow>
              )
            })}
        </TableBody>
      </Table>
    </Section>
  )
}

/** The headings of `Reference`, for the list next to the page. */
export const headingsOf = (id: string, docs: Docs) =>
  [
    docs.do.length + docs.avoid.length > 0 && { id: `${id}-use`, title: "When to use it" },
    docs.keys.length > 0 && { id: `${id}-keys`, title: "Keyboard" },
    docs.access.length > 0 && { id: `${id}-access`, title: "Screen readers" },
    { id: `${id}-props`, title: "Parts and props" },
    docs.types.length > 0 && { id: `${id}-types`, title: "Types" },
    docs.colours.length > 0 && { id: `${id}-colours`, title: "Colours it uses" },
  ].filter((entry) => entry !== false)
