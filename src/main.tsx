// The landing page and the documentation are two apps, and people only load the one they open.
import "./index.css"

const { start } = await (location.pathname === "/" ? import("@/landing/start") : import("@/gallery/start"))
await start(document.getElementById("root")!)
