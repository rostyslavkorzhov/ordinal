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

## How work gets in

- **Testing is on pause.** Run no tests and no checks, neither while you work nor with a push, and do not look for them on
  GitHub. One test of everything comes later, when it is asked for: `npm run check:all`.
- Everybody works on `main`, in this folder. No branches, no worktrees, no pull requests, and no question about them.
  If you have been started in a worktree all the same, stay there and push with `git push origin HEAD:main`.
- When a task is done, commit your own files by name and push: `git add <files> && git commit <files> -m "…"`, then
  `git push`. Never `git add .` or `git commit -a`: others may be in the middle of something in the same folder.
- When GitHub has commits you do not have, it turns the push down: `git pull origin main`, and push once more. Never
  `git stash`, `git restore .` or `git reset --hard`: they take away what others are in the middle of. If the pull stops
  because of such a file, say so and leave it.
- Every push also updates the website, https://ordinalui.vercel.app. If its build fails, the old one stays online.
