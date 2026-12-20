# For tools that write code here

Read [CONTRIBUTING.md](CONTRIBUTING.md) first. It says which files belong to a component and when it is finished.

- `src/components`, `src/hooks`, `src/lib` and `src/styles` are the package. `src/landing` and `src/gallery` are the
  website: the landing page and the documentation.
- Here a button is `@/components/ui/button`, in a project that has the package it is `ordinalui/button`.
- To use a component, read `public/docs/<name>.md`: rules, keys, props and samples. `public/llms.txt` lists all of them.
- Look at two components next to the one you write, and take over their order, words and props.
- These files are written by scripts. Change their source and run the command:
  - `src/styles/tokens.css`, `src/styles/theme.css`, `src/lib/tokens.ts`, `tokens/figma`: `npm run tokens`
  - `src/gallery/docs.json`, `src/gallery/guides.json`, `public/docs`, `public/llms.txt`: `npm run docs`
  - `dist`: `npm run build`, and `dist-site`: `npm run site`
- Colours, sizes and distances come from the tokens. Do not change them in passing: say what you would change and why.
  `docs/accessibility.md` lists the weak contrasts that are known.
- Finish with `npm run check`.
