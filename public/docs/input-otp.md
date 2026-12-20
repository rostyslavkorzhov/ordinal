# One-time code

Six boxes that behave like one input.

```tsx
import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from "ordinalui/input-otp"
```

## Do

- Send the code as soon as the last digit is there.
- Set `autoComplete="one-time-code"`, so that phones offer the code from the message.

## Keyboard

| Keys | What they do |
| --- | --- |
| `0` to `9` | Fills the box and goes on. |
| `Backspace` | Goes back. |

## Parts

- `InputOTP`: A code from a message or an app. Behind the boxes lies one real field, so pasting and filling in work. Takes everything `OTPInput` takes.
- `InputOTPGroup`: Boxes in a row that share their borders. One wrong box makes the whole group red. Takes everything `<div>` takes.
- `InputOTPSlot`: One box. The line that blinks in it is drawn, because the real one is in the field behind. Takes everything `<div>` takes.
- `InputOTPSeparator`: The dash between two groups. Takes everything `<div>` takes.

### InputOTP

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `containerClassName` | `string` |  | Classes for the row of boxes. `className` goes to the field behind them. |

### InputOTPSlot

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `index` (required) | `number` |  | Which digit, from 0. |

## Samples

### One-time code

Paste works, and phones offer the code from the message.

```tsx
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "ordinalui/input-otp"

export function InputOtpCodeExample() {
  return (
    <InputOTP maxLength={6} aria-label="Code">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  )
}
```
