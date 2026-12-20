# People

The team and the open positions.

```tsx
import { SiteTeam, SitePerson, SiteRoles, SiteRole } from "ordinalui/site/people"
```

## Do

- Use portraits with the same crop and light.

## Parts

- `SiteTeam`: The team, up to four in a row. Takes everything `<ul>` takes.
- `SitePerson`: `picture` fills a 4:5 frame. Without one, pass initials or an icon. Takes everything `<li>` takes.
- `SiteRoles`: Open positions, one row each. The words start where the title of the section starts, the ground of a row reaches further. Takes everything `<ul>` takes.
- `SiteRole`: Takes everything `<a>` takes.

### SitePerson

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `name` (required) | `React.ReactNode` |  |  |
| `role` (required) | `React.ReactNode` |  |  |
| `picture` (required) | `React.ReactNode` |  |  |

### SiteRole

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` (required) | `React.ReactNode` |  |  |
| `team` | `React.ReactNode` |  |  |
| `place` | `React.ReactNode` |  |  |

## Samples

### The people

A picture, a name and what they do.

```tsx
import { SitePerson, SiteTeam } from "ordinalui/site/people"
import { SiteSection, SiteSectionHeader } from "ordinalui/site/section"
import { Avatar, AvatarFallback } from "ordinalui/avatar"
import { people } from "ordinalui/samples/data"

export function SitePeopleTeamExample() {
  return (
    <SiteSection spacing="both">
      <SiteSectionHeader title="Who works here" />
      <SiteTeam className="mt-12 sm:mt-16">
        {people.map((person) => (
          <SitePerson
            key={person.id}
            name={person.name}
            role={person.role}
            picture={
              <Avatar shape="square" color={person.color} className="size-full rounded-none text-4xl">
                <AvatarFallback className="rounded-none text-4xl">{person.initials}</AvatarFallback>
              </Avatar>
            }
          />
        ))}
      </SiteTeam>
    </SiteSection>
  )
}
```

### Open jobs

One line each, with the team and the place.

```tsx
import { SiteRole, SiteRoles } from "ordinalui/site/people"
import { SiteSection, SiteSectionHeader } from "ordinalui/site/section"

export function SitePeopleJobsExample() {
  return (
    <SiteSection spacing="both">
      <SiteSectionHeader title="Work with us" />
      <SiteRoles className="mt-12 sm:mt-16">
        <SiteRole href="#SitePeople" title="Mechanic for cargo bikes" team="Workshop" place="Mill Lane" />
        <SiteRole href="#SitePeople" title="Front desk, weekends" team="Shop" place="Harbour Street" />
        <SiteRole href="#SitePeople" title="Driver for the van" team="Pick-up" place="Both shops" />
      </SiteRoles>
    </SiteSection>
  )
}
```
