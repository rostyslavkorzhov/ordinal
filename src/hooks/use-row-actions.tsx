import * as React from "react"

const GridContext = React.createContext<readonly [boolean, (grid: boolean) => void]>([false, () => {}])

/**
 * A list may hold nothing but options, so a screen reader would pass over a button in it. As soon as one row has a
 * button of its own, the list becomes a grid, whose rows hold both. Put `RowActions` around the list.
 */
export function RowActions({ children }: { children: React.ReactNode }) {
  const state = React.useState(false)
  return <GridContext value={state}>{children}</GridContext>
}

/** Whether the list is a grid. A row says with `true` that it has a button. */
export function useRowActions(hasButton = false) {
  const [grid, setGrid] = React.use(GridContext)
  React.useEffect(() => {
    if (hasButton) setGrid(true)
  }, [hasButton, setGrid])
  return grid || hasButton
}
