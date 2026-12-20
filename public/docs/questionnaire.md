# Questionnaire

Asks one question at a time.

```tsx
import {
  Questionnaire,
  QuestionnaireProgress,
  QuestionnaireItem,
  QuestionnaireTitle,
  QuestionnaireDescription,
  QuestionnaireChoices,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireInput,
  QuestionnaireError,
  QuestionnaireActions,
  QuestionnairePrevious,
  QuestionnaireSkip,
  QuestionnaireNext,
  QuestionnaireSubmit,
} from "ordinalui/questionnaire"
```

## Do

- Keep it to a handful of questions, and say how many are left.

## Avoid

- Questions people want to compare. Put them into one form.

## Keyboard

| Keys | What they do |
| --- | --- |
| `←` `→` `↑` `↓` | Picks the next choice. |
| `Tab` | Enters and leaves the group as one. |

## Parts

- `Questionnaire`: One question at a time, in an ordinary form: `onSubmit` gets all answers under the names of their questions. Enter goes on, and the last question sends the form. Takes everything `<form>` takes.
- `QuestionnaireProgress`: Says how far it is. `label` writes the sentence. Takes everything `<div>` takes.
- `QuestionnaireItem`: One question. Its answers are sent under `name`. Takes everything `<fieldset>` takes.
- `QuestionnaireTitle`: Takes everything `<legend>` takes.
- `QuestionnaireDescription`: Takes everything `<p>` takes.
- `QuestionnaireChoices`: Takes everything `<div>` takes.
- `QuestionnaireChoice`: A radio button, or a checkbox if the question takes more than one answer. The whole row can be clicked. Takes everything `<label>` takes.
- `QuestionnaireChoiceDescription`: Takes everything `<span>` takes.
- `QuestionnaireInput`: For an answer in their own words, alone or below the choices. Takes everything `Input` takes.
- `QuestionnaireError`: Appears when somebody tries to go on without a proper answer. Takes everything `<p>` takes.
- `QuestionnaireActions`: Back at the start, forward at the end. A button that leads nowhere is not there, the others keep their place. Takes everything `<div>` takes.
- `QuestionnairePrevious`: Takes everything `Button` takes.
- `QuestionnaireSkip`: Only there for questions that can stay open. It empties the question. Takes everything `Button` takes.
- `QuestionnaireNext`: Takes everything `Button` takes.
- `QuestionnaireSubmit`: Takes everything `Button` takes.

### Questionnaire

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `item` | `string` |  | The name of the question on show, if you decide about it. |
| `defaultItem` | `string` |  | Where to start. The first question, if you leave it out. |
| `onItemChange` | `(name: string) => void` |  |  |
| `shortcuts` | `"letters" \| "numbers"` |  | Gives every choice a key: A, B, C or 1, 2, 3. |

### QuestionnaireProgress

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `label` | `(current: number, total: number) => React.ReactNode` | `(current, total) => `Question ${current} of ${total}`` |  |

### QuestionnaireItem

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `name` (required) | `string` |  |  |
| `multiple` | `boolean` | `false` | More than one choice can be right. |
| `required` | `boolean` | `false` | Nobody gets past it without an answer. |
| `onStatusChange` | `(status: Status) => void` |  |  |

### QuestionnaireChoice

| Prop | Type | Default |  |
| --- | --- | --- | --- |
| `defaultChecked` | `boolean` |  |  |
| `value` (required) | `string` |  |  |
| `disabled` | `boolean` |  |  |
| `onChange` | `React.ChangeEventHandler<HTMLInputElement>` |  |  |

## Samples

### One question at a time

For setup, and when an assistant needs an answer.

```tsx
"use client"

import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "ordinalui/questionnaire"

export function QuestionnaireStepsExample() {
  return (
    <Questionnaire className="max-w-md" onSubmit={(event) => event.preventDefault()}>
      <QuestionnaireProgress />
      <QuestionnaireItem name="size" required>
        <QuestionnaireTitle>How many people repair bikes?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="one">
            Just me
            <QuestionnaireChoiceDescription>One bench, one calendar</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="few">
            Two to five
            <QuestionnaireChoiceDescription>Shared calendar and stock</QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireItem name="stock" required>
        <QuestionnaireTitle>Do you keep parts in stock?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="yes">Yes</QuestionnaireChoice>
          <QuestionnaireChoice value="no">We order per repair</QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )
}
```

### Own words, and questions people may skip

The message appears when someone goes on without an answer.

```tsx
"use client"

import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "ordinalui/questionnaire"

export function QuestionnaireOpenExample() {
  return (
    <Questionnaire className="max-w-md" onSubmit={(event) => event.preventDefault()}>
      <QuestionnaireProgress />
      <QuestionnaireItem name="problem" required>
        <QuestionnaireTitle>What is wrong with it?</QuestionnaireTitle>
        <QuestionnaireDescription>One sentence is enough.</QuestionnaireDescription>
        <QuestionnaireInput placeholder="It squeaks when I brake" aria-label="Your answer" />
        <QuestionnaireError>Write a few words, so we know what to look for.</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="wishes" multiple>
        <QuestionnaireTitle>Anything else while it is here?</QuestionnaireTitle>
        <QuestionnaireDescription>Choose as many as you like.</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="wash">Wash it</QuestionnaireChoice>
          <QuestionnaireChoice value="lights">Check the lights</QuestionnaireChoice>
        </QuestionnaireChoices>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )
}
```
