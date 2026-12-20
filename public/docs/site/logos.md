# Logos

Who uses it, in one quiet row.

```tsx
import { SiteLogos, SiteLogo } from "ordinalui/site/logos"
```

## Do

- Show five to seven in one grey.

## Accessibility

- Every logo needs its name.

## Parts

- `SiteLogos`: Who uses it: a line of text, then logos in one grey, all optically the same size. Takes everything `<div>` takes.
- `SiteLogo`: Pass an SVG that uses `currentColor`. `name` is read aloud instead of the picture. Takes everything `<li>` takes.

### SiteLogos

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `label` (required) | `React.ReactNode` |  |  |

### SiteLogo

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `name` (required) | `string` |  |  |

## Samples

### Names people know

One quiet row in the text colour, so no logo shouts louder than the page.

```tsx
import * as React from "react"
import { SiteLogo, SiteLogos } from "ordinalui/site/logos"
import { SiteSection } from "ordinalui/site/section"

const marks: [string, React.ReactNode][] = [
  ["Nordwheel", <circle key="a" cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="3" />],
  ["Brakeworks", <path key="b" d="M4 4h16v6H4zM4 14h10v6H4z" fill="currentColor" />],
  ["Lumen", <path key="c" d="M12 2 22 20H2z" fill="currentColor" />],
  ["Ketten", <path key="d" d="M3 12a5 5 0 0 1 9-3 5 5 0 1 1 0 6 5 5 0 0 1-9-3z" fill="currentColor" />],
  ["Halden", <path key="e" d="M4 3h4v7h8V3h4v18h-4v-7H8v7H4z" fill="currentColor" />],
]

export function SiteLogosRowExample() {
  return (
    <SiteSection spacing="both">
      <SiteLogos label="Parts from makers we trust">
        {marks.map(([name, shape]) => (
          <SiteLogo key={name} name={name}>
            <svg viewBox="0 0 24 24" aria-hidden>
              {shape}
            </svg>
            {name}
          </SiteLogo>
        ))}
      </SiteLogos>
    </SiteSection>
  )
}
```
