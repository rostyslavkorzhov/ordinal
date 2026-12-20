# Code block

Code with a title, line numbers and a copy button.

```tsx
import {
  CodeBlock,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockContent,
  CodeBlockLine,
  CodeBlockFooter,
  CodeToken,
} from "ordinalui/code-block"
```

## Do

- Give it a title, such as the name of the file.

## Avoid

- One word of code in a sentence. Use `<code>` there.

## Accessibility

- The block scrolls with the arrow keys once it has the focus. Line numbers are not read out or copied.

## Parts

- `CodeBlock`: Takes everything `<div>` takes.
- `CodeBlockHeader`: A line above the code for its title and the buttons. Takes everything `<div>` takes.
- `CodeBlockTitle`: The name of the file, with an icon in front if you like. Takes everything `<div>` takes.
- `CodeBlockActions`: Buttons for the code. In the header they stand at its end. Without a header they float over the corner on hover. Takes everything `<div>` takes.
- `CodeBlockCopyButton`: Copies the code and shows a tick for two seconds. Takes everything `Button` takes.
- `CodeBlockContent`: The code. Text with `lineNumbers` is cut into lines by itself, otherwise put `CodeBlockLine` around every line. Takes everything `<pre>` takes.
- `CodeBlockLine`: Takes everything `<span>` takes.
- `CodeBlockFooter`: A line below the code, for a note or the result. Takes everything `<div>` takes.
- `CodeToken`: Colours a word. Highlighters can also use the classes: `text-code-keyword`, `text-code-string` and so on. Takes everything `<span>` takes.

### CodeBlock

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive"` | `"default"` | `destructive` for an error and its trace. |
| `size` | `"default" \| "sm"` | `"default"` | `sm` has 12px text, for code inside a message. |

### CodeBlockCopyButton

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` (required) | `string` |  |  |
| `label` | `string` | `"Copy"` |  |
| `copiedLabel` | `string` | `"Copied"` | What the button is called right after it has worked. |

### CodeBlockContent

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `wrap` | `boolean` | `false` | Breaks long lines instead of scrolling. |
| `lineNumbers` | `boolean` | `false` | Numbers in the margin. They are not copied along. |
| `startLine` | `number` | `1` | The number of the first line, for a piece out of a longer file. |

### CodeBlockLine

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `variant` | `"default" \| "added" \| "removed" \| "highlighted"` | `"default"` | A changed line, or one worth looking at. |

### CodeToken

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `kind` (required) | `"comment" \| "keyword" \| "string" \| "number" \| "function" \| "property" \| "type"` |  |  |

## Samples

### Code with a copy button

Line numbers when someone will talk about a line.

```tsx
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "ordinalui/code-block"

const snippet = `const order = await orders.create({
  customer: "Halden Couriers",
  checklist: "touring",
})`

export function CodeBlockBasicExample() {
  return (
    <CodeBlock className="max-w-xl">
      <CodeBlockHeader>
        <CodeBlockTitle>create-order.ts</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={snippet} aria-label="Copy the code" />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers>
        {snippet.split("\n").map((line, i) => (
          <CodeBlockLine key={i}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}
```

### Coloured words

Seven classes cover what most languages need; a footer says where the code comes from.

```tsx
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  CodeToken,
} from "ordinalui/code-block"

export function CodeBlockTokensExample() {
  return (
    <CodeBlock className="max-w-xl">
      <CodeBlockHeader>
        <CodeBlockTitle>due.ts</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton
            value={"const late = orders.filter((order) => order.days > 3)"}
            aria-label="Copy the code"
          />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers>
        <CodeBlockLine>
          <CodeToken kind="comment">{"// Orders that wait for more than three days"}</CodeToken>
        </CodeBlockLine>
        <CodeBlockLine>
          <CodeToken kind="keyword">const</CodeToken> late: <CodeToken kind="type">Order</CodeToken>[] = orders
        </CodeBlockLine>
        <CodeBlockLine>
          {"  ."}
          <CodeToken kind="function">filter</CodeToken>
          {"((order) => order."}
          <CodeToken kind="property">days</CodeToken> {"> "}
          <CodeToken kind="number">3</CodeToken>)
        </CodeBlockLine>
        <CodeBlockLine>
          {"  ."}
          <CodeToken kind="function">sort</CodeToken>(<CodeToken kind="function">by</CodeToken>(
          <CodeToken kind="string">{'"due"'}</CodeToken>))
        </CodeBlockLine>
      </CodeBlockContent>
      <CodeBlockFooter>4 lines, saved yesterday</CodeBlockFooter>
    </CodeBlock>
  )
}
```
