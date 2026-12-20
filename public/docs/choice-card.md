# Choice card

A radio button or checkbox with room for an explanation.

```tsx
import { ChoiceCard } from "ordinalui/choice-card"
```

## Do

- Use it when the choices need a sentence each, such as ways to pay.

## Avoid

- More than four. A `radio-group` or a `select` is quicker to read.

## Accessibility

- The whole card is the label of its radio button or checkbox.

## Parts

- `ChoiceCard`: A whole card as one checkbox or radio. Put the control in `control` and the card follows its state: the focus ring and the selected border move to the card's edge. Takes everything `<label>` takes.

### ChoiceCard

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `control` (required) | `React.ReactNode` |  |  |
| `icon` | `React.ReactNode` |  |  |
| `title` (required) | `React.ReactNode` |  |  |
| `description` | `React.ReactNode` |  |  |

## Samples

### Choices that need explaining

The whole card is the target.

```tsx
import { BankIcon, CreditCardIcon, Store01Icon } from "@hugeicons/core-free-icons"
import { ChoiceCard } from "ordinalui/choice-card"
import { Icon } from "ordinalui/icon"
import { RadioGroup, RadioGroupItem } from "ordinalui/radio-group"

export function ChoiceCardPaymentExample() {
  return (
    <RadioGroup defaultValue="card" aria-label="Payment" className="grid max-w-2xl gap-3 sm:grid-cols-3">
      <ChoiceCard
        control={<RadioGroupItem value="card" />}
        icon={<Icon icon={CreditCardIcon} />}
        title="By card"
        description="Paid when the bike is collected"
      />
      <ChoiceCard
        control={<RadioGroupItem value="transfer" />}
        icon={<Icon icon={BankIcon} />}
        title="By transfer"
        description="Due within 14 days"
      />
      <ChoiceCard
        control={<RadioGroupItem value="account" />}
        icon={<Icon icon={Store01Icon} />}
        title="On account"
        description="Once a month, for companies"
      />
    </RadioGroup>
  )
}
```
