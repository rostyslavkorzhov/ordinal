import * as React from "react"

/** What people change. Base UI puts hidden inputs next to its controls; they do not count. */
const controls =
  "input:not([type=hidden], [aria-hidden=true]), textarea, select, [role=combobox], [role=checkbox], [role=switch], [role=radiogroup], button[aria-haspopup]"

/**
 * Ties a text to the control of the same field or row, so that screen readers say it after the label. Put the id it
 * returns on the text. Works for every control, also for those from elsewhere.
 */
export function useDescribes(given: string | undefined, shown: boolean) {
  const own = React.useId()
  const id = given ?? own
  React.useEffect(() => {
    const around = shown
      ? document.getElementById(id)?.closest("[data-slot=field], [data-slot=field-set], [data-slot=settings-row]")
      : null
    const target = around?.matches("[data-slot=field-set]") ? around : around?.querySelector(controls)
    if (!target) return
    const others = () =>
      (target.getAttribute("aria-describedby") ?? "").split(" ").filter((each) => each !== "" && each !== id)
    target.setAttribute("aria-describedby", [...others(), id].join(" "))
    return () => {
      if (others().length) target.setAttribute("aria-describedby", others().join(" "))
      else target.removeAttribute("aria-describedby")
    }
  }, [id, shown])
  return id
}
