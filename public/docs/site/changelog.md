# Changelog

Releases with a date that stays in view.

```tsx
import { SiteChangelog, SiteChangelogEntry } from "ordinalui/site/changelog"
```

## Do

- Write what people can do now, not what was built.

## Parts

- `SiteChangelog`: Releases, newest first. The date stays in view while its text scrolls past. Takes everything `<div>` takes.
- `SiteChangelogEntry`: Takes everything `<article>` takes.

### SiteChangelogEntry

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `date` (required) | `string` |  |  |
| `dateTime` | `string` |  | The date in a form machines read: `2026-09-17`. |
| `version` | `string` |  |  |
| `title` (required) | `string` |  |  |

## Samples

### Releases

The date stays in view while its text scrolls past.

```tsx
import { SiteChangelog, SiteChangelogEntry } from "ordinalui/site/changelog"
import { SiteSection } from "ordinalui/site/section"

export function SiteChangelogReleasesExample() {
  return (
    <SiteSection spacing="both">
      <SiteChangelog>
        <SiteChangelogEntry date="17 September 2026" dateTime="2026-09-17" version="4.2" title="Slots for cargo bikes">
          <p>Cargo bikes need a bigger stand, so they now have slots of their own.</p>
          <ul>
            <li>The form asks for the kind of bike first.</li>
            <li>A slot for a cargo bike blocks the large stand and nothing else.</li>
          </ul>
        </SiteChangelogEntry>
        <SiteChangelogEntry date="2 September 2026" dateTime="2026-09-02" version="4.1" title="One message less">
          <p>
            Customers no longer get a message when the work starts. They told us that two are enough: one when the date
            is fixed, one when the bike is ready.
          </p>
        </SiteChangelogEntry>
      </SiteChangelog>
    </SiteSection>
  )
}
```
