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

- `Accordion`: Questions below each other. Each is a plain row. The open one has a pale ground that holds its answer, too. Takes everything `Base UI Accordion.Root` takes.
- `AccordionItem`: The ground answers to the pointer on the question, not on the answer: only the question can be clicked. Takes everything `Base UI Accordion.Item` takes.
- `AccordionTrigger`: `marker="plus"` is the website's version: a 20px plus whose upright turns until it is a minus. Takes everything `Base UI Accordion.Trigger` takes.
- `AccordionContent`: The answer. The panel opens to its height, the padding is inside, so nothing jumps at the end. Takes everything `Base UI Accordion.Panel` takes.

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
