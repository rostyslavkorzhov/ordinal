# Chain of thought

What an assistant did before it answered, folded into one line.

```tsx
import {
  ChainOfThought,
  ChainOfThoughtStep,
  ChainOfThoughtFinish,
  ChainOfThoughtResults,
  ChainOfThoughtResult,
  ChainOfThoughtImage,
  Reasoning,
  Response,
} from "ordinalui/chain-of-thought"
```

## Do

- Keep it open while the assistant works, and fold it when the answer starts.
- Show steps that are still to come as `pending`, so people see how far it is.

## Avoid

- The internal names of tools. Say what was done: "Looked at the open orders".

## Accessibility

- The title is read out when the work starts and when it ends.

## Parts

- `ChainOfThought`: What an assistant did before it answered. `working` makes the title shimmer. Takes everything `Base UI Collapsible.Root` takes.
- `ChainOfThoughtStep`: One thing it did. `detail` is the quiet figure after the title: how many, how long, where. Takes everything `<li>` takes.
- `ChainOfThoughtFinish`: The last line: it is finished, or how long it took. The tick draws itself. Takes everything `<li>` takes.
- `ChainOfThoughtResults`: What a search turned up, two in a row. They arrive one after the other, and `more` counts the rest. Takes everything `<div>` takes.
- `ChainOfThoughtResult`: One of the results: an icon or a picture, and a name. Give it a `render` to make it a link. Takes everything `<span>` takes.
- `ChainOfThoughtImage`: A picture it looked at or made, with a caption. Takes everything `<figure>` takes.
- `Reasoning`: The assistant's thinking as plain text, folded by default. Takes everything `Base UI Collapsible.Root` takes.
- `Response`: The answer itself. While `streaming`, a caret follows the last word. Takes everything `Longform` takes.

### ChainOfThought

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` (required) | `React.ReactNode` |  |  |
| `working` | `boolean` | `false` |  |
| `elapsed` | `string` |  | The time so far, next to the title while it works, such as "12s". |

### ChainOfThoughtStep

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `icon` | `React.ReactNode` |  |  |
| `status` | `"done" \| "active" \| "pending"` | `"done"` | `active` shimmers, `pending` is still to come. |
| `title` (required) | `React.ReactNode` |  |  |
| `detail` | `React.ReactNode` |  |  |
| `description` | `React.ReactNode` |  | A second line below the title. |

### ChainOfThoughtResults

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `more` | `React.ReactNode` |  | What stands after the last one, such as "8 more". |

### ChainOfThoughtImage

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `caption` | `React.ReactNode` |  |  |

### Reasoning

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | `"Thought for a moment"` |  |
| `working` | `boolean` | `false` | Still thinking: it stays open and the title shimmers. |

### Response

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `streaming` | `boolean` | `false` |  |

## Samples

### While it works

The title shimmers and counts the seconds, the steps arrive one by one, and the last one is still to come.

```tsx
import { Search01Icon } from "@hugeicons/core-free-icons"
import { ChainOfThought, ChainOfThoughtStep, Reasoning } from "ordinalui/chain-of-thought"
import { Icon } from "ordinalui/icon"

export function ChainOfThoughtWorkingExample() {
  return (
    <div className="flex flex-col gap-6">
      <ChainOfThought title="Looking through September" working elapsed="12s" defaultOpen>
        <ChainOfThoughtStep title="Read the orders" detail="212 orders" />
        <ChainOfThoughtStep icon={<Icon icon={Search01Icon} />} title="Looked up the prices of August" />
        <ChainOfThoughtStep status="active" title="Comparing with August" description="Work, parts and rental" />
        <ChainOfThoughtStep status="pending" title="Writing the answer" />
      </ChainOfThought>
      <Reasoning title="Thought for 8 seconds">
        The question is about this week, so only orders due by Friday count. Two of them wait for parts.
      </Reasoning>
    </div>
  )
}
```

### What it found

Links and pictures sit under the step that brought them. The last line says how long it took.

```tsx
import { Image01Icon, Search01Icon, Wrench01Icon } from "@hugeicons/core-free-icons"
import {
  ChainOfThought,
  ChainOfThoughtFinish,
  ChainOfThoughtImage,
  ChainOfThoughtResult,
  ChainOfThoughtResults,
  ChainOfThoughtStep,
} from "ordinalui/chain-of-thought"
import { Icon } from "ordinalui/icon"
import { Hills } from "ordinalui/samples/hills"

export function ChainOfThoughtResultsExample() {
  return (
    <ChainOfThought title="Looked into the squeaking brake" defaultOpen className="max-w-lg">
      <ChainOfThoughtStep icon={<Icon icon={Search01Icon} />} title="Searched earlier orders">
        <ChainOfThoughtResults more="2 more">
          {["Brake rub after a fall", "New pads, front", "Squeaking in the rain"].map((name) => (
            <ChainOfThoughtResult key={name}>
              <Icon icon={Wrench01Icon} />
              <span className="truncate">{name}</span>
            </ChainOfThoughtResult>
          ))}
        </ChainOfThoughtResults>
      </ChainOfThoughtStep>
      <ChainOfThoughtStep icon={<Icon icon={Image01Icon} />} title="Looked at the photo">
        <ChainOfThoughtImage caption="Front rim, taken on Thursday">
          <Hills seed={7} className="h-32 w-auto rounded-sm" />
        </ChainOfThoughtImage>
      </ChainOfThoughtStep>
      <ChainOfThoughtFinish>Finished after 12 seconds</ChainOfThoughtFinish>
    </ChainOfThought>
  )
}
```
