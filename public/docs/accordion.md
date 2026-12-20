# Accordion

A list of titles that open one by one, for answers and rarely used settings.

```tsx
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "ordinalui/accordion"
```

## Do

- Use it for answers and settings when most people need only one or two of them.

## Avoid

- Hiding what everybody needs. Show it.
- A single part that folds. That is a `collapsible`.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Enter` `Space` | Opens or closes the part. |

## Accessibility

- Every title is a button inside a heading, so people can jump from title to title.

## Parts

- `Accordion`: Questions below each other. Each is a row with a ground of its own, and its answer opens inside it. Takes everything `Base UI Accordion.Root` takes.
- `AccordionItem`: The ground answers to the pointer on the question, not on the answer: only the question can be clicked. Takes everything `Base UI Accordion.Item` takes.
- `AccordionTrigger`: `marker="plus"` is the website's version: a 20px plus whose upright turns until it is a minus. Takes everything `Base UI Accordion.Trigger` takes.
- `AccordionContent`: The answer. The panel opens to its height, the padding is inside, so nothing jumps at the end. Takes everything `Base UI Accordion.Panel` takes.

### Accordion

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "ghost"` | `"default"` | `ghost` has no ground until the pointer is on a question, for a card or a panel that has edges of its own. |

### AccordionTrigger

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `marker` | `"chevron" \| "plus"` | `"chevron"` |  |

## Samples

### Folds

Use it for answers people look up, not for steps they must read.

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "ordinalui/accordion"

export function AccordionBasicExample() {
  return (
    <Accordion className="max-w-md" defaultValue={["a"]}>
      <AccordionItem value="a">
        <AccordionTrigger>Can I wait for the repair?</AccordionTrigger>
        <AccordionContent>For a puncture, yes. Anything longer gets a time for pickup.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>Do you lend bikes?</AccordionTrigger>
        <AccordionContent>We have four. Ask when you book.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
```

### Without a ground

For questions inside a card, which has an edge of its own.

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "ordinalui/accordion"

export function AccordionGhostExample() {
  return (
    <Accordion variant="ghost" defaultValue={["hours"]} className="max-w-md">
      {[
        ["hours", "When can I bring my bike?", "Monday to Saturday, 8:30 to 18:00. You do not need an appointment."],
        ["time", "How long does a service take?", "Two working days, longer if parts have to be ordered."],
      ].map(([value, question, answer]) => (
        <AccordionItem key={value} value={value}>
          <AccordionTrigger>{question}</AccordionTrigger>
          <AccordionContent>{answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
```
