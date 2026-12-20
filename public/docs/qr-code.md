# QR code

A code for phones, drawn as sharp shapes. It stays black on white.

```tsx
import { QrCode } from "ordinalui/qr-code"
```

## Do

- Write the address or the number under it. Some people cannot scan.
- Choose a higher `correction` for stickers that get dirty.

## Accessibility

- It is a picture with a name.

## Parts

- `QrCode`: A link people can scan. It stays black on white in both themes, because cameras expect that. Takes everything `<figure>` takes.

### QrCode

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `value` (required) | `string` |  |  |
| `size` | `number` | `84` | Its width in pixels. |
| `label` (required) | `string` |  | What the code opens, for screen readers. |
| `correction` | `"L" \| "M" \| "Q" \| "H"` | `"M"` | How much may be covered or dirty: L 7%, M 15%, Q 25%, H 30%. |
| `caption` | `React.ReactNode` |  |  |

## Samples

### Open it on a phone

A code with a label and, when the number matters, the number below.

```tsx
import { QrCode } from "ordinalui/qr-code"

export function QrCodeStickerExample() {
  return (
    <div className="flex flex-wrap items-end gap-8">
      <QrCode value="https://example.com/orders/WO-1042" label="Opens order WO-1042" />
      <QrCode value="https://example.com/orders/WO-1042" label="Opens order WO-1042" size={132} caption="WO-1042" />
      <QrCode
        value="https://example.com/bikes/HX-8841-K"
        label="Opens the bike with frame number HX-8841-K"
        size={132}
        correction="H"
        caption="For stickers that get dirty"
      />
    </div>
  )
}
```
