# Statement

Lines of money or time with a total, like a small invoice.

```tsx
import { Statement, StatementRow, StatementTotal } from "ordinalui/statement"
```

## Do

- Use it for a few lines with a total.

## Avoid

- Records. That is a `table`.

## Parts

- `Statement`: Amounts with a name, like a bill: rows, then what they add up to. Takes everything `<dl>` takes.
- `StatementRow`: `icon` goes in front, `detail` under the name, `valueDetail` under the amount. Takes everything `<div>` takes.
- `StatementTotal`: Takes everything `<div>` takes.

### StatementRow

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `icon` | `React.ReactNode` |  |  |
| `label` (required) | `React.ReactNode` |  |  |
| `detail` | `React.ReactNode` |  |  |
| `value` (required) | `React.ReactNode` |  |  |
| `valueDetail` | `React.ReactNode` |  |  |
| `tone` | `"default" \| "muted" \| "warning" \| "destructive" \| "success"` | `"muted"` | Colours the amount. |

### StatementTotal

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `label` (required) | `React.ReactNode` |  |  |
| `value` (required) | `React.ReactNode` |  |  |

## Samples

### Lines and a total

Tones mark what is open or late.

```tsx
import * as React from "react"
import { BicycleIcon, Clock01Icon, Coins01Icon, Wrench01Icon } from "@hugeicons/core-free-icons"
import { Badge } from "ordinalui/badge"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"
import { Statement, StatementRow, StatementTotal } from "ordinalui/statement"
import { Widget, WidgetHeader } from "ordinalui/widget"

function Wall({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-start gap-6">{children}</div>
}

export function StatementLinesExample() {
  return (
    <Wall>
      <Widget>
        <WidgetHeader
          icon={<Icon icon={Coins01Icon} />}
          title="Halden Couriers"
          action={<Badge variant="warning">Open</Badge>}
        />
        <Statement>
          <StatementRow label="Full service" detail="WO-1042" value="€248" />
          <StatementRow label="Battery diagnosis" detail="WO-1038" value="€140" />
          <StatementRow label="Deposit" detail="Paid on 2 September" value="−€100" tone="muted" />
          <StatementTotal label="To pay" value="€288" />
        </Statement>
        <div className="flex justify-end gap-2">
          <Button variant="outline" size="xs">
            Send a reminder
          </Button>
          <Button variant="outline" size="xs">
            Mark as paid
          </Button>
        </div>
      </Widget>
      <Widget>
        <WidgetHeader icon={<Icon icon={Clock01Icon} />} title="Hours" action="Week 38" />
        <Statement>
          <StatementRow icon={<Icon icon={Wrench01Icon} />} label="Repairs" value="24 h" valueDetail="planned 22 h" />
          <StatementRow icon={<Icon icon={BicycleIcon} />} label="Assembly" value="9 h" valueDetail="planned 12 h" />
          <StatementRow label="Over time" value="+2 h" tone="warning" />
          <StatementTotal label="Total" value="35 h" />
        </Statement>
      </Widget>
    </Wall>
  )
}
```
