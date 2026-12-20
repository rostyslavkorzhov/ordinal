# Signature

A signature that was given, and the field where people sign.

```tsx
import { Signature, SignaturePad } from "ordinalui/signature"
```

## Do

- Offer a second way for people who cannot draw, such as typing the name.

## Accessibility

- The field says whether something is in it.

## Parts

- `Signature`: A signature that was given, or the place where one is missing. It draws itself the first time it appears. Takes everything `<div>` takes.
- `SignaturePad`: People sign with a finger, a pen or the mouse. `onChange` gets the line as SVG path data, or an empty string. Drawing is impossible for some people: always offer to type the name instead. Takes everything `<div>` takes.

### Signature

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `path` | `string` |  | The line as SVG path data, for example from `SignaturePad`. |
| `viewBox` | `string` | `"0 0 160 54"` | The size the path was drawn in. |
| `name` (required) | `string` |  | Who signed, for screen readers. |
| `label` | `string` | ``Signature of ${name}`` | The whole sentence for screen readers, if "Signature of" does not fit. |
| `empty` | `string` | `"Not signed yet"` | What stands there before somebody has signed. |
| `animate` | `boolean` | `true` | Draws the line as if it were being written. |

### SignaturePad

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` (required) | `string` |  |  |
| `onChange` (required) | `(path: string) => void` |  |  |
| `label` | `string` | `"Sign here"` | What stands in the empty field, and its name for screen readers. |
| `clearLabel` | `string` | `"Clear"` | The name of the button that starts again. |
| `disabled` | `boolean` | `false` |  |

## Samples

### Given and missing

The line draws itself once when it arrives.

```tsx
"use client"

import * as React from "react"
import { SignatureIcon } from "@hugeicons/core-free-icons"
import { Badge } from "ordinalui/badge"
import { Button } from "ordinalui/button"
import { Icon } from "ordinalui/icon"
import { Signature } from "ordinalui/signature"
import { Widget, WidgetBody, WidgetFooter, WidgetHeader } from "ordinalui/widget"

const signed =
  "M8 34C14 10 24 8 22 22S10 44 16 42 34 20 38 18 34 36 40 34 50 18 54 18 50 36 56 34 64 22 68 22 66 34 72 32 82 8 88 8 78 40 84 38 98 22 102 24 100 34 106 32 118 26 152 20"

export function SignatureGivenExample() {
  const [path, setPath] = React.useState<string>()
  return (
    <Widget>
      <WidgetHeader
        icon={<Icon icon={SignatureIcon} />}
        title="School contract"
        action={<Badge variant={path ? "success" : "warning"}>{path ? "Signed" : "Open"}</Badge>}
      />
      <WidgetBody>
        <div className="text-2xl font-medium">€6,200</div>
        <Signature name="Mara Ellison" path={path} />
      </WidgetBody>
      <WidgetFooter>
        <span>Riverside School, 1 October 2026</span>
        <Button
          variant="outline"
          size="xs"
          className="text-foreground"
          onClick={() => setPath(path ? undefined : signed)}
        >
          {path ? "Undo" : "Sign"}
        </Button>
      </WidgetFooter>
    </Widget>
  )
}
```

### Sign with a finger, a pen or the mouse

Always offer to type the name as well.

```tsx
"use client"

import * as React from "react"
import { SignaturePad } from "ordinalui/signature"

export function SignaturePadExample() {
  const [path, setPath] = React.useState("")
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <SignaturePad value={path} onChange={setPath} />
      <p className="text-xs text-muted-foreground">You can also type your name at the front desk.</p>
    </div>
  )
}
```
