# Contributing

## Before you add a component

Look for one that is close. A new look is often a `variant`, and a new combination is often only a sample. A component
is right when it has behaviour or rules of its own and at least two places need it.

## The files of a component

1. `src/components/ui/name.tsx`, or `site/` if it only makes sense on a website.
2. Samples in `src/gallery/demos`. The comment above `Page_Sample` is the title and the description.
3. Its place in the menu: `src/gallery/menu.ts`. Choose the section where somebody would look who does not know its name.
4. What it is, in one sentence: `src/gallery/about.json`.
5. Rules, keys and what it needs for screen readers: `src/gallery/guide.md`.
6. `npm run docs`. Props and colours are read from the code.
7. A test in `tests/components` if it has behaviour of its own. Every sample is tested without being asked: that nothing
   sticks out or is cut, that the focus can be seen, that no grey has another colour in it, and that a screen reader can
   make sense of it.

## When it is finished

- Every state is there: at rest, under the pointer, with the focus, pressed, chosen, disabled, loading, empty, wrong.
- It looks right in light and dark, on a phone, from right to left, and with Inspect switched on.
- It works with the keyboard alone, and the keys are in `guide.md`.
- A screen reader says what it is, what state it is in and what has changed.
- It stands still for people who have asked for less motion.
- In high contrast one can still see what is chosen. See `src/styles/forced-colors.css`.
- All words in it can be changed from outside, and words without room end in “…”.
- It is on `main`, and GitHub has nothing to say about it.

## What is tested when

**Testing is on pause.** None of this runs by itself for now, and nobody has to run it. One test of everything comes
later: `npm run check:all`. Reverting the commit "Put testing on pause" brings the rest back.

Everybody works on `main`. There are no branches and no pull requests for now.

| When             | What runs                                                                                                    | How long        |
| ---------------- | ------------------------------------------------------------------------------------------------------------ | --------------- |
| While you work   | Nothing by itself. `npm test button` tests one component and its page, `npm test` everything that is new     | Seconds         |
| With `git push`  | `npm run check`: types, format, rules and tests of the commits that go out. If something is wrong, they stay | 10 to 20 s      |
| After every push | GitHub runs `npm run check:all`: every test and every page in every situation, and builds both               | About 5 minutes |

- The check before a push looks at a copy of the commits in `.check`. What is not committed does not count, so nobody is
  stopped by something another person has not finished. Two who push at the same time take turns.
- A change that reaches many components, such as one in `src/styles`, is tested on eight pages that have a bit of
  everything. GitHub looks at the others.
- `npm install` switches the check on. It also has `git pull` merge, which leaves unfinished files in the folder alone.
- `git push --no-verify` leaves the check out, for the case that it is the check that is wrong.

If a test file cannot even be loaded and the message is a `SyntaxError`, run it again. That is an [open
mistake](https://github.com/vitest-dev/vitest/issues/11560) of the test runner and happens now and then.

## How the code is written

- Colours by their job, never a step of the palette and never a hex value. If no token fits, talk about a new one first.
- A component does not know which theme it is in. What differs in the dark is a token with two values, not a `dark:`
  class: such a class also beats `aria-pressed:` and every other state.
- One root element per part, with a `data-slot` and `className` merged by `cn`.
- Props before children: `size`, `variant`, `color`, `tone` mean the same everywhere. Use the words that exist.
- A sentence above every exported part, and above every prop whose name does not say it all. They become the
  documentation.
- `ms-`, `pe-`, `start-`, `text-start` instead of left and right. Icons that point somewhere get `flip`.
- Behaviour comes from Base UI where it has some. What it does not have is in `src/hooks` and `src/lib/keyboard.ts`.
- What repeats has a name, so write that: `hstack`, `vstack`, `centered` and `ends` for a line, a column, the middle and
  both ends, `take-rest` for what fills a line, `small-print` for quiet words, `ground-card` for a surface whose rings
  and gaps match it. They are in `src/styles/base.css`.
- A list is made of three things: `rows` sets its rows one pixel apart, `row-state` says which ground a row gets under the
  pointer, open or chosen, and `row-ground` draws it. In a table, `row-cells` draws it on the cells. At rest a row is
  plain, and the heading of a group has `bg-band`.
- The focus looks the same everywhere: `focusRing` from `src/lib/styles.ts` on what has a border, `focus-glow` on what
  has none, `focus-line` on rows, cells and boxes that scroll, and `focus-over` where the content would cover that line.
  `focus-behind` is `focus-glow` for a part whose ground lies on a layer of its own behind the words.
- A pale blue ground is for what is chosen. What is open gets a grey one, and what is finished, too.
- A container sets the size of its icons with `icons-12`, `icons-14`, `icons-16`. Strokes get thicker as icons get
  smaller.
- New sizes for text or icons have to be added to `src/lib/utils.ts`, or `cn` drops them.
- Bare words in a flex row cannot end in “…” and are cut in the middle of a letter. Send them through `shorten`.

## Tokens

A token is named after its job: the thing, the kind, the state. Add one when a value has a meaning of its own in at
least two components, and give it a value for both themes. Change `tokens/source.mjs`, never the files it writes.

## Versions

| Number            | When                                                           |
| ----------------- | -------------------------------------------------------------- |
| Third: 1.4.**2**  | A mistake was fixed and nothing has to be done                 |
| Second: 1.**5**.0 | Something new, or a visible change that nobody has to react to |
| First: **2**.0.0  | A part, a prop or a token is gone or means something else      |

Write the number into `package.json`. What will go is marked with `@deprecated` and the name of what replaces it, and
stays for one more version. Every change that somebody can see or has to know gets a line in the changelog.

## A new version

1. Write the number into `package.json` and what has changed into `CHANGELOG.md`.
2. Push it, and wait until GitHub has checked it.
3. Make a release on GitHub. Its tag is `v` and the number, such as `v0.2.0`. A workflow builds the package and publishes
   it on npm.

The website needs no step of its own. It is built from `main` with `npm run site`.

The very first version is published by hand, with `npm login` and `npm publish`, from an npm account with two-factor
login. `npm publish` builds the package by itself. It stops and names the files when something that goes into the package
is not committed, because what is on npm can never be replaced.

After that the workflow can do it, without a key: on npm, in the settings of the package, name GitHub Actions as the
trusted publisher, with this repository and the workflow `release.yml`, and allow `npm publish`. npm forgets that setting
when nothing is published with it within two days, so set it right before the second version.
