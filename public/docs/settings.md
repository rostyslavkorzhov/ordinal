# Settings

A narrow column of titled groups, one control per row.

```tsx
import {
  SettingsPage,
  SettingsSection,
  SettingsToolbar,
  SettingsGroup,
  SettingsRow,
} from "ordinalui/settings"
```

## Do

- One control per row, and save at once.
- Say in the description what changes for other people.

## Avoid

- Answers that only count together, after "Save". Those are a form made of `field`.

## Accessibility

- Tie the title to its control with `htmlFor`. The description ties itself.

## Parts

- `SettingsPage`: A 672px column with the title of the page, for pages made of choices. Takes everything `<div>` takes.
- `SettingsSection`: Takes everything `<section>` takes.
- `SettingsToolbar`: Views on the left, search and the main action on the right. Takes everything `<div>` takes.
- `SettingsGroup`: Rows that belong together. Their words start where the title starts, and the ground under the pointer reaches further. Takes everything `<div>` takes.
- `SettingsRow`: A label and its explanation on the left, one control on the right. Under the pointer a pale ground ties them together. Takes everything `<div>` takes.

### SettingsPage

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` (required) | `string` |  |  |
| `description` | `React.ReactNode` |  |  |

### SettingsSection

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` | `string` |  |  |
| `description` | `React.ReactNode` |  |  |

### SettingsRow

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` (required) | `React.ReactNode` |  |  |
| `description` | `React.ReactNode` |  |  |
| `htmlFor` | `string` |  | The `id` of the control the title belongs to. |

## Samples

### A 672px column

Groups of rows, one control each.

```tsx
import { Add01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { Avatar, AvatarFallback } from "ordinalui/avatar"
import { Button } from "ordinalui/button"
import { Dot } from "ordinalui/dot"
import { Icon } from "ordinalui/icon"
import { Input } from "ordinalui/input"
import { NumberField } from "ordinalui/number-field"
import {
  SettingsGroup,
  SettingsPage,
  SettingsRow,
  SettingsSection,
  SettingsToolbar,
} from "ordinalui/settings"
import { Switch } from "ordinalui/switch"
import { Tabs, TabsList, TabsTrigger } from "ordinalui/tabs"
import { people } from "ordinalui/samples/data"

export function SettingsPageExample() {
  return (
    <div className="overflow-hidden rounded-3xl border bg-background">
      <SettingsPage title="Booking" description="What customers see when they book online.">
        <SettingsSection title="Slots">
          <SettingsGroup>
            <SettingsRow title="Book online" description="Customers choose a day themselves">
              <Switch defaultChecked aria-label="Book online" />
            </SettingsRow>
            <SettingsRow title="Slots per day" htmlFor="set-slots">
              <NumberField id="set-slots" size="sm" defaultValue={12} min={0} />
            </SettingsRow>
          </SettingsGroup>
        </SettingsSection>
        <SettingsSection title="People">
          <SettingsToolbar>
            <Tabs defaultValue="active">
              <TabsList>
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="invited">Invited</TabsTrigger>
              </TabsList>
            </Tabs>
            <div className="flex gap-2">
              <Input size="sm" placeholder="Search" aria-label="Search people" className="w-40" />
              <Button size="icon-sm" aria-label="Invite">
                <Icon icon={Add01Icon} />
              </Button>
            </div>
          </SettingsToolbar>
          <SettingsGroup>
            {people.slice(0, 3).map((person) => (
              <SettingsRow
                key={person.id}
                title={
                  <span className="flex items-center gap-2">
                    <Avatar size="sm" color={person.color}>
                      <AvatarFallback>{person.initials}</AvatarFallback>
                    </Avatar>
                    {person.name}
                  </span>
                }
              >
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Dot color="emerald" /> {person.role}
                </span>
                <Icon flip icon={ArrowRight01Icon} className="text-muted-foreground" />
              </SettingsRow>
            ))}
          </SettingsGroup>
        </SettingsSection>
      </SettingsPage>
    </div>
  )
}
```
