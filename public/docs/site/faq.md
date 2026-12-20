# Questions

Questions and answers in one column.

```tsx
import { SiteFaq } from "ordinalui/site/faq"
```

## Do

- Ask in the words of the customers, and answer in the first sentence.

## Keyboard

| Keys | What they do |
| --- | --- |
| `Space` `Enter` | Turns it on or off. |

## Parts

- `SiteFaq`: Questions in one 816px column, each a row with a ground of its own. Several can be open at once. Takes everything `<div>` takes.

### SiteFaq

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `items` (required) | `{ question: string; answer: React.ReactNode }[]` |  |  |
| `defaultOpen` | `number[]` | `[0]` | Whether it starts open. |

## Samples

### Questions

Several can be open at once.

```tsx
import { SiteFaq } from "ordinalui/site/faq"
import { SiteSection, SiteSectionHeader } from "ordinalui/site/section"

export function SiteFaqQuestionsExample() {
  return (
    <SiteSection spacing="top">
      <SiteSectionHeader align="center" title="Questions people ask at the door" />
      <SiteFaq
        items={[
          {
            question: "Do I need an appointment?",
            answer:
              "For a puncture, no. For everything else a slot means that the bench and the parts are free when you come.",
          },
          {
            question: "What does a service cost?",
            answer:
              "Between €60 and €120, depending on the bike. Parts are extra, and we call before we go over the estimate.",
          },
          {
            question: "Can I bring my own parts?",
            answer: "Yes. We fit them, but the guarantee covers only our work.",
          },
          {
            question: "Do you repair every brand?",
            answer: "Every bike with standard parts. For some electric systems we have to send the motor to the maker.",
          },
        ]}
      />
      <div className="h-24" />
    </SiteSection>
  )
}
```
