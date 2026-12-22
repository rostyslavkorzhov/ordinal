"use client"

import * as React from "react"
import { Tick02Icon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Input, type InputProps } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type Status = "unanswered" | "answered" | "skipped"

interface Paper {
  /** The name of every question, in the order of the page. Empty until the page is ready. */
  names: string[]
  current: string | undefined
  states: Record<string, Status>
  /** The question somebody wanted to leave although its answer is missing or wrong. */
  wrong: string | undefined
  shortcuts: "letters" | "numbers" | undefined
  enter: (element: HTMLFieldSetElement, required: boolean) => () => void
  /** The question on show can stay open. */
  optional: boolean
  next: () => void
  previous: () => void
  skip: () => void
}

interface Question {
  name: string
  multiple: boolean
  required: boolean
  /** Takes the id of the text under the question. */
  describe: (id: string) => () => void
}

const PaperContext = React.createContext<Paper | null>(null)
const QuestionContext = React.createContext<Question | null>(null)

function usePart<T>(context: React.Context<T | null>, where: string) {
  const value = React.useContext(context)
  if (!value) throw new Error(`This part belongs into a <${where}>`)
  return value
}

interface Entry {
  name: string
  element: HTMLFieldSetElement
  required: boolean
}

type Control = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
const controlsOf = ({ element }: Entry) =>
  [...element.elements].filter((one): one is Control => "value" in one && one.tagName !== "BUTTON")
const picks = (one: Control): one is HTMLInputElement => one.type === "radio" || one.type === "checkbox"
const isFilled = (one: Control) => (picks(one) ? one.checked : one.value.trim() !== "")
const isAnswered = (question: Entry) => controlsOf(question).some(isFilled)
const isFine = (question: Entry) =>
  (isAnswered(question) || !question.required) && controlsOf(question).every((one) => one.validity.valid)

/**
 * One question at a time, in an ordinary form: `onSubmit` gets all answers under the names of their questions.
 * Enter goes on, and the last question sends the form.
 */
function Questionnaire({
  item,
  defaultItem,
  onItemChange,
  shortcuts,
  className,
  onSubmit,
  onKeyDown,
  onChange,
  onReset,
  ...props
}: React.ComponentProps<"form"> & {
  /** The name of the question on show, if you decide about it. */
  item?: string
  /** Where to start. The first question, if you leave it out. */
  defaultItem?: string
  onItemChange?: (name: string) => void
  /** Gives every choice a key: A, B, C or 1, 2, 3. */
  shortcuts?: "letters" | "numbers"
}) {
  const [questions, setQuestions] = React.useState<Entry[]>([])
  const [chosen, setChosen] = React.useState(defaultItem)
  const [states, setStates] = React.useState<Record<string, Status>>({})
  const [wrong, setWrong] = React.useState<string>()
  const travels = React.useRef(false)

  const names = questions.map((question) => question.name)
  const wanted = item ?? chosen
  const current = wanted !== undefined && (names.includes(wanted) || !names.length) ? wanted : names[0]
  const place = names.indexOf(current ?? "")

  const enter = React.useCallback((element: HTMLFieldSetElement, required: boolean) => {
    const question = { name: element.name, element, required }
    const isBefore = (a: Entry, b: Entry) =>
      a.element.compareDocumentPosition(b.element) & Node.DOCUMENT_POSITION_FOLLOWING
    setQuestions((all) => [...all, question].sort((a, b) => (isBefore(a, b) ? -1 : 1)))
    if (isAnswered(question)) setStates((all) => ({ ...all, [question.name]: "answered" }))
    return () => setQuestions((all) => all.filter((one) => one !== question))
  }, [])

  // The focus follows the question, but only when somebody turned the page.
  React.useEffect(() => {
    if (!travels.current) return
    travels.current = false
    const question = questions.find((one) => one.name === current)
    const [first] = question ? controlsOf(question) : []
    if (first && !picks(first)) first.focus()
    else question?.element.focus()
  }, [current, questions])

  const show = (name: string | undefined) => {
    if (name === undefined || name === current) return
    travels.current = true
    setWrong(undefined)
    setChosen(name)
    onItemChange?.(name)
  }

  const refuse = (question: Entry) => {
    if (question.name !== current) show(question.name)
    setWrong(question.name)
    const controls = controlsOf(question)
    ;(controls.find((one) => !one.validity.valid) ?? controls[0])?.focus()
  }

  const note = () => {
    setWrong(undefined)
    setStates((before) =>
      Object.fromEntries(
        questions.map((one) => [
          one.name,
          isAnswered(one) ? "answered" : before[one.name] === "skipped" ? "skipped" : "unanswered",
        ])
      )
    )
  }

  const next = () => {
    const question = questions[place]
    if (question && !isFine(question)) refuse(question)
    else show(names[place + 1])
  }

  const skip = () => {
    const question = questions[place]
    if (!question) return
    for (const one of controlsOf(question)) {
      if (picks(one)) one.checked = false
      else one.value = ""
    }
    setWrong(undefined)
    setStates((all) => ({ ...all, [question.name]: "skipped" }))
    show(names[place + 1])
  }

  const paper: Paper = {
    names,
    current,
    states,
    wrong,
    shortcuts,
    enter,
    optional: questions[place]?.required === false,
    next,
    previous: () => show(names[place - 1]),
    skip,
  }

  return (
    <PaperContext.Provider value={paper}>
      <form
        data-slot="questionnaire"
        noValidate
        className={cn("vstack w-full min-w-0 gap-4", className)}
        onChange={(event) => {
          onChange?.(event)
          note()
        }}
        onReset={(event) => {
          onReset?.(event)
          // The browser empties the fields after this event.
          setTimeout(() => {
            setStates({})
            note()
            show(names[0])
          })
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          const { target, key } = event
          if (event.defaultPrevented || event.nativeEvent.isComposing) return
          const question = questions[place]
          const onQuestion = target === question?.element
          const onField = target instanceof HTMLInputElement
          if (key === "Enter" && (onQuestion || onField)) {
            event.preventDefault()
            event.currentTarget.requestSubmit()
          }
          if (!question || (onField && !picks(target)) || event.metaKey || event.ctrlKey || event.altKey) return
          const choices = controlsOf(question).filter(picks)
          if (onQuestion && (key === "ArrowDown" || key === "ArrowUp")) {
            event.preventDefault()
            choices.at(key === "ArrowDown" ? 0 : -1)?.focus()
          }
          const number = shortcuts === "letters" ? key.toLowerCase().charCodeAt(0) - 97 : Number(key) - 1
          const choice = shortcuts && key.length === 1 ? choices[number] : undefined
          if (!choice || choice.disabled) return
          event.preventDefault()
          choice.focus()
          choice.click()
        }}
        onSubmit={(event) => {
          const open = place < names.length - 1 ? questions[place] : questions.find((one) => !isFine(one))
          if (!open) return onSubmit?.(event)
          event.preventDefault()
          if (isFine(open)) next()
          else refuse(open)
        }}
        {...props}
      />
    </PaperContext.Provider>
  )
}

/** Says how far it is. `label` writes the sentence. */
function QuestionnaireProgress({
  label = (current, total) => `Question ${current} of ${total}`,
  className,
  ...props
}: React.ComponentProps<"div"> & { label?: (current: number, total: number) => React.ReactNode }) {
  const { names, current } = usePart(PaperContext, "Questionnaire")
  return (
    <div
      role="status"
      data-slot="questionnaire-progress"
      // As wide and high as its words, before they are there.
      className={cn("min-h-[1lh] w-fit min-w-[14ch] small-print font-medium tabular-nums", className)}
      {...props}
    >
      {names.length > 0 && label(names.indexOf(current ?? "") + 1, names.length)}
    </div>
  )
}

/** One question. Its answers are sent under `name`. */
function QuestionnaireItem({
  name,
  multiple = false,
  required = false,
  onStatusChange,
  className,
  ref,
  ...props
}: Omit<React.ComponentProps<"fieldset">, "name"> & {
  name: string
  /** More than one choice can be right. */
  multiple?: boolean
  /** Nobody gets past it without an answer. */
  required?: boolean
  onStatusChange?: (status: Status) => void
}) {
  const { current, states, wrong, enter } = usePart(PaperContext, "Questionnaire")
  const [hint, setHint] = React.useState<string>()
  const question = React.useRef<HTMLFieldSetElement>(null)
  React.useImperativeHandle(ref, () => question.current!, [])
  React.useLayoutEffect(() => enter(question.current!, required), [enter, required])
  const describe = React.useCallback((id: string) => {
    setHint(id)
    return () => setHint(undefined)
  }, [])
  const status = states[name] ?? "unanswered"
  const told = React.useRef(status)
  React.useEffect(() => {
    if (told.current === status) return
    told.current = status
    onStatusChange?.(status)
  }, [status, onStatusChange])

  return (
    <QuestionContext.Provider value={{ name, multiple, required, describe }}>
      <fieldset
        ref={question}
        name={name}
        tabIndex={-1}
        hidden={current !== undefined && current !== name}
        aria-describedby={hint}
        data-slot="questionnaire-item"
        data-status={status}
        data-required={required || undefined}
        data-invalid={wrong === name || undefined}
        className={cn(
          "vstack min-w-0 gap-4 outline-none",
          // Until it is known which one comes first, the first one on the page does.
          current === undefined && "[[data-slot=questionnaire-item]~&]:hidden",
          className
        )}
        {...props}
      />
    </QuestionContext.Provider>
  )
}

function QuestionnaireTitle({ className, ...props }: React.ComponentProps<"legend">) {
  return (
    <legend
      data-slot="questionnaire-title"
      className={cn(
        "text-base leading-snug font-medium text-pretty not-has-[+[data-slot=questionnaire-description]]:mb-4",
        className
      )}
      {...props}
    />
  )
}

function QuestionnaireDescription({ className, id: given, ...props }: React.ComponentProps<"p">) {
  const { describe } = usePart(QuestionContext, "QuestionnaireItem")
  const own = React.useId()
  const id = given ?? own
  React.useLayoutEffect(() => describe(id), [describe, id])
  return (
    <p
      id={id}
      data-slot="questionnaire-description"
      className={cn("text-sm text-pretty text-muted-foreground", className)}
      {...props}
    />
  )
}

function QuestionnaireChoices({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="questionnaire-choices"
      className={cn("grid min-w-0 gap-2 [counter-reset:choice]", className)}
      {...props}
    />
  )
}

/** The same dot or tick as in `RadioGroupItem` and `Checkbox`. It looks at the real field in front of it. */
function ChoiceMark({ multiple }: { multiple: boolean }) {
  return (
    <span
      aria-hidden
      data-slot="questionnaire-choice-indicator"
      className={cn(
        "centered size-4.5 shrink-0 translate-y-px border border-small-border bg-control *:invisible",
        "peer-checked:border-interactive-solid peer-checked:bg-interactive-solid peer-checked:text-interactive-solid-foreground peer-checked:*:visible",
        multiple ? "icons-12 rounded-sm [--icon-stroke:4px] [corner-shape:squircle]" : "rounded-full"
      )}
    >
      {multiple ? (
        <Icon icon={Tick02Icon} />
      ) : (
        <span data-slot="questionnaire-choice-indicator-dot" className="size-2 rounded-full bg-current" />
      )}
    </span>
  )
}

/** A radio button, or a checkbox if the question takes more than one answer. The whole row can be clicked. */
function QuestionnaireChoice({
  value,
  defaultChecked,
  disabled,
  onChange,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"label">, "onChange"> & {
  value: string
  defaultChecked?: boolean
  disabled?: boolean
  onChange?: React.ChangeEventHandler<HTMLInputElement>
}) {
  const { wrong, shortcuts } = usePart(PaperContext, "Questionnaire")
  const { name, multiple, required } = usePart(QuestionContext, "QuestionnaireItem")
  return (
    <label
      data-slot="questionnaire-choice"
      data-invalid={wrong === name || undefined}
      className={cn(
        "group/choice relative grid min-h-11 grid-cols-[auto_minmax(0,1fr)_auto] gap-2.5 px-3 py-2.5 text-start text-sm",
        "cursor-pointer rounded-lg border border-input bg-control transition-colors select-none hover:bg-control-hover data-invalid:border-destructive",
        shortcuts && "[counter-increment:choice]",
        "has-checked:border-interactive-solid has-checked:bg-interactive-soft has-focus-visible:border-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/30",
        "has-disabled:pointer-events-none has-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <input
        type={multiple ? "checkbox" : "radio"}
        name={name}
        value={value}
        defaultChecked={defaultChecked}
        disabled={disabled}
        required={required && !multiple}
        aria-invalid={wrong === name || undefined}
        onChange={onChange}
        data-slot="questionnaire-choice-input"
        className="peer absolute inset-0 size-full cursor-pointer opacity-0"
      />
      <ChoiceMark multiple={multiple} />
      <span data-slot="questionnaire-choice-label" className="grid content-start gap-0.5 leading-snug">
        {children}
      </span>
      {shortcuts && (
        <kbd
          aria-hidden
          data-slot="questionnaire-choice-shortcut"
          className={cn(
            "grid size-5 place-items-center rounded-md border border-small-border bg-background font-mono text-3xs font-medium text-muted-foreground",
            shortcuts === "letters"
              ? "before:content-[counter(choice,upper-alpha)]"
              : "before:content-[counter(choice)]"
          )}
        />
      )}
    </label>
  )
}

function QuestionnaireChoiceDescription({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span data-slot="questionnaire-choice-description" className={cn("text-muted-foreground", className)} {...props} />
  )
}

/** For an answer in their own words, alone or below the choices. */
function QuestionnaireInput({ className, ...props }: Omit<InputProps, "name">) {
  const { wrong } = usePart(PaperContext, "Questionnaire")
  const { name } = usePart(QuestionContext, "QuestionnaireItem")
  return (
    <Input
      name={name}
      aria-invalid={wrong === name || undefined}
      data-slot="questionnaire-input"
      className={cn("min-h-11 sm:min-h-0", className)}
      {...props}
    />
  )
}

/** Appears when somebody tries to go on without a proper answer. */
function QuestionnaireError({ className, ...props }: React.ComponentProps<"p">) {
  const { wrong } = usePart(PaperContext, "Questionnaire")
  const { name } = usePart(QuestionContext, "QuestionnaireItem")
  return (
    <p
      role="alert"
      hidden={wrong !== name}
      data-slot="questionnaire-error"
      className={cn("mt-2 text-sm text-destructive", className)}
      {...props}
    />
  )
}

/** Back at the start, forward at the end. A button that leads nowhere is not there, the others keep their place. */
function QuestionnaireActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="questionnaire-actions"
      className={cn("hstack min-h-11 w-full justify-end gap-2 sm:min-h-8", className)}
      {...props}
    />
  )
}

type TurnProps = React.ComponentProps<typeof Button>
const turn = "min-h-11 sm:min-h-0"

function QuestionnairePrevious({ onClick, className, children = "Previous", ...props }: TurnProps) {
  const { names, current, previous } = usePart(PaperContext, "Questionnaire")
  return (
    <Button
      press={false}
      variant="outline"
      hidden={names.indexOf(current ?? "") < 1}
      data-slot="questionnaire-previous"
      className={cn(turn, "me-auto", className)}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) previous()
      }}
      {...props}
    >
      {children}
    </Button>
  )
}

/** Only there for questions that can stay open. It empties the question. */
function QuestionnaireSkip({ onClick, className, children = "Skip", ...props }: TurnProps) {
  const { optional, skip } = usePart(PaperContext, "Questionnaire")
  return (
    <Button
      press={false}
      variant="outline"
      hidden={!optional}
      data-slot="questionnaire-skip"
      className={cn(turn, className)}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) skip()
      }}
      {...props}
    >
      {children}
    </Button>
  )
}

function QuestionnaireNext({ onClick, className, children = "Next", ...props }: TurnProps) {
  const { names, current, next } = usePart(PaperContext, "Questionnaire")
  return (
    <Button
      press={false}
      hidden={names.length > 0 && current === names.at(-1)}
      data-slot="questionnaire-next"
      className={cn(turn, className)}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) next()
      }}
      {...props}
    >
      {children}
    </Button>
  )
}

function QuestionnaireSubmit({ className, children = "Submit", ...props }: TurnProps) {
  const { names, current } = usePart(PaperContext, "Questionnaire")
  return (
    <Button
      press={false}
      type="submit"
      hidden={!names.length || current !== names.at(-1)}
      data-slot="questionnaire-submit"
      className={cn(turn, className)}
      {...props}
    >
      {children}
    </Button>
  )
}

export {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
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
}
