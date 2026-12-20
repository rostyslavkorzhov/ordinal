# Ordinal

The design system for complex systems. Minimal and opinionated: 152 React components and 109 colour tokens for software
that people work in all day, in light and dark, from left to right and from right to left. Built on
[Base UI](https://base-ui.com), with Tailwind CSS 4, Inter and [Hugeicons](https://hugeicons.com).

![The landing page of Ordinal](https://ordinalui.vercel.app/og.png)

[Documentation](https://ordinalui.vercel.app/docs) · [All components](https://ordinalui.vercel.app/docs/components)

## Install

Give this prompt to the agent that writes code with you:

```text
Set up the Ordinal design system in this project. Install the npm package `ordinalui`, then read `node_modules/ordinalui/dist/llms.txt` and follow it. Build the interface with its components from now on. When it works, show me a page with a button.
```

Or do it yourself:

```bash
npm install ordinalui
```

```tsx
import "ordinalui/styles.css" // once, where the app starts
import { Button } from "ordinalui/button"
```

The stylesheet is finished, so a project does not need Tailwind. [Install](https://ordinalui.vercel.app/docs) has the
details, also for projects with Tailwind, and [Next.js](https://ordinalui.vercel.app/docs/nextjs) has the whole layout.

## Read about it

| Guide                                                            | What it answers                                                                         |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| [Install](https://ordinalui.vercel.app/docs)                     | How it gets into a project                                                              |
| [Next.js](https://ordinalui.vercel.app/docs/nextjs)              | The layout, dark mode, and dates that come from a server                                |
| [Principles](https://ordinalui.vercel.app/docs/principles)       | What to do when two solutions are equally good                                          |
| [Tokens](https://ordinalui.vercel.app/docs/tokens)               | Which colour, which grey, how to change a value                                         |
| [Accessibility](https://ordinalui.vercel.app/docs/accessibility) | What the parts do, what is left for you, and the colours below the recommended contrast |
| [Writing](https://ordinalui.vercel.app/docs/writing)             | Buttons, errors, empty places, numbers                                                  |
| [Right to left](https://ordinalui.vercel.app/docs/right-to-left) | What turns around and what does not                                                     |

## Work on it

```bash
npm install
npm run dev
```

opens the website: the landing page, and the documentation with every component, its samples, its code, its keys and its
props. A switch called Inspect shows sizes, distances and tokens.

| What                                            | Where                                                                      | Then             |
| ----------------------------------------------- | -------------------------------------------------------------------------- | ---------------- |
| Colours, text, distances, motion                | `tokens/source.mjs`                                                        | `npm run tokens` |
| Focus line, control sizes, menu items, surfaces | `src/lib/styles.ts`                                                        |                  |
| Components                                      | `src/components/ui`, `src/components/site`                                 | `npm run docs`   |
| Samples                                         | `src/gallery/demos`                                                        | `npm run docs`   |
| What a component is for, its rules and keys     | `src/gallery/about.json`, `src/gallery/guide.md`                           | `npm run docs`   |
| Guides                                          | `docs`                                                                     | `npm run docs`   |
| What agents read first                          | `src/gallery/llms.md`                                                      | `npm run docs`   |
| The prompt for agents                           | `src/gallery/agents.tsx`, and the same words in `docs/install.md` and here | `npm run docs`   |
| The documentation and its menu                  | `src/gallery`, `src/gallery/menu.ts`                                       |                  |
| The landing page                                | `src/landing`                                                              |                  |

| Command             | What it does                                                                            |
| ------------------- | --------------------------------------------------------------------------------------- |
| `npm run dev`       | The website while you work on it                                                        |
| `npm test button`   | The tests of one component and its page, in seconds. Without a name: of all that is new |
| `npm run check`     | Types, format, rules and tests of the commits that are not on GitHub                    |
| `npm run check:all` | The same for everything                                                                 |
| `npm run tokens`    | Stylesheets, the list of tokens for code, and two files for Figma                       |
| `npm run docs`      | Props, rules and guides, for the documentation and as text                              |
| `npm run build`     | The package, in `dist`                                                                  |
| `npm run site`      | The website, in `dist-site`. Every page is a file that can be read without JavaScript.  |

The tests need a browser once: `npx playwright install chromium`.

[CONTRIBUTING.md][contributing] says when a component is finished and how a new version gets out.
[CHANGELOG.md][changelog] says what changed.

## Licence

[MIT][licence]. The packages it is built on and their licences are listed in [NOTICES.md][notices].

[contributing]: https://github.com/rostyslavkorzhov/ordinal/blob/main/CONTRIBUTING.md
[changelog]: https://github.com/rostyslavkorzhov/ordinal/blob/main/CHANGELOG.md
[licence]: https://github.com/rostyslavkorzhov/ordinal/blob/main/LICENSE
[notices]: https://github.com/rostyslavkorzhov/ordinal/blob/main/NOTICES.md
