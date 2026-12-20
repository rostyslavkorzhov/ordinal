# Scrolling topics

A longer story. The text stays in view while its pictures change.

```tsx
import { SiteTopics } from "ordinalui/site/topics"
```

## Do

- Use it for a story with an order. Three to five chapters.

## Avoid

- Two of them on one page.

## Accessibility

- With reduced motion the chapters stand under each other.

## Parts

- `SiteTopics`: A longer story told while people scroll: the topics stay in view on the left and the current one explains itself, its picture fills the right half. On phones, and for people who ask for less motion, it is a plain stack. Both bring their own space above and below. Takes everything `<div>` takes.

### SiteTopics

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `header` | `React.ReactNode` |  |  |
| `items` (required) | `{ id: string; title: string; description: React.ReactNode; content: React.ReactNode }[]` |  |  |
| `step` | `number` | `90` | How far people scroll per topic, in percent of the window. |

## Samples

### Topics that change while the page scrolls

The text stays, the picture follows. With reduced motion they stack.

```tsx
import * as React from "react"
import { Clock01Icon, Mail01Icon, Package01Icon, Wrench01Icon } from "@hugeicons/core-free-icons"
import { SiteSection } from "ordinalui/site/section"
import { SiteTopics } from "ordinalui/site/topics"
import { Chip } from "ordinalui/chip"
import { Icon } from "ordinalui/icon"
import { Display } from "ordinalui/typography"
import { Widget, WidgetBody, WidgetHeader, WidgetRow } from "ordinalui/widget"
import { orders, stages } from "ordinalui/samples/data"
import { StageMark } from "ordinalui/samples/order-pills"

export function SiteTopicsScrollingExample() {
  const stage = (children: React.ReactNode) => (
    <div className="flex size-full items-center justify-center p-6">{children}</div>
  )
  const board = (
    <Widget width="wide">
      <WidgetHeader icon={<Icon icon={Wrench01Icon} />} title="On the stands" action="Thursday" />
      <WidgetBody>
        {orders.slice(0, 3).map((order) => (
          <div key={order.id} className="flex items-center gap-3 text-sm">
            <span className="min-w-0 flex-1 truncate">{order.title}</span>
            <Chip color={stages[order.stage].color}>
              <StageMark stage={order.stage} /> {stages[order.stage].label}
            </Chip>
          </div>
        ))}
      </WidgetBody>
    </Widget>
  )
  return (
    <SiteSection>
      <SiteTopics
        step={50}
        header={
          <Display size="40">
            A day in the workshop. <span className="text-muted-foreground">From the first bike to the last.</span>
          </Display>
        }
        items={[
          {
            id: "morning",
            title: "Bikes come in",
            description: "The front desk takes a photo, writes down the problem and gives out a number.",
            content: stage(board),
          },
          {
            id: "noon",
            title: "Work gets shared",
            description: "Everyone sees which bike is next and which parts are missing.",
            content: stage(
              <Widget>
                <WidgetHeader icon={<Icon icon={Package01Icon} />} title="Missing parts" action="3" />
                <WidgetBody>
                  <WidgetRow icon={<Icon icon={Clock01Icon} />} label="Arrives on Friday">
                    Chains, 11 speed
                  </WidgetRow>
                </WidgetBody>
              </Widget>
            ),
          },
          {
            id: "evening",
            title: "Customers hear from us",
            description: "A message goes out by itself as soon as a bike has passed its test ride.",
            content: stage(
              <Widget>
                <WidgetHeader icon={<Icon icon={Mail01Icon} />} title="Your bike is ready" action="17:05" />
                <p className="text-sm text-muted-foreground">You can pick it up until 18:00, or any time tomorrow.</p>
              </Widget>
            ),
          },
        ]}
      />
    </SiteSection>
  )
}
```
