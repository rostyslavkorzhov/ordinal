import { inject } from "vitest"

import { pages as all } from "@/gallery/source"

/** The pages to look at. `npm run check` names the ones that belong to a change. Without names it is every page. */
const named = inject("pages")
export const pages = named ? all.filter(({ id }) => named.includes(id)) : all
