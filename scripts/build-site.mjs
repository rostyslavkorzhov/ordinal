// Makes the website in dist-site/. Vite builds the scripts and the styles. Then every page is written into a file of its
// own, so that people see it before a script has arrived, and search engines and agents can read it without one.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { build, createServer } from "vite"

const out = "dist-site"
await build({ logLevel: "warn", build: { manifest: true } })

const manifest = JSON.parse(readFileSync(join(out, ".vite/manifest.json"), "utf8"))
rmSync(join(out, ".vite"), { recursive: true })
const template = readFileSync(join(out, "index.html"), "utf8")

/** The scripts and styles a module needs, with everything these need themselves. */
function filesOf(module, found = new Set()) {
  const { file, css = [], imports = [] } = manifest[module]
  if (found.has(file)) return found
  for (const one of [file, ...css]) found.add(one)
  for (const one of imports) filesOf(one, found)
  return found
}

const escaped = (text) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;")
const tag = (name, attributes) =>
  `<${name} ${Object.entries(attributes)
    .map(([key, value]) => (value === true ? key : `${key}="${escaped(value)}"`))
    .join(" ")} />`

/** The letters of nearly every word. They are there before the styles ask for them. */
const font = readdirSync(join(out, "assets")).find((file) => /^inter-latin-opsz-normal.*\.woff2$/.test(file))
if (!font) throw new Error("The font is called something else now. Look into dist-site/assets.")

// It only reads the source. The cache is its own, else it would empty the one of a dev server that is running.
const server = await createServer({
  server: { middlewareMode: true, ws: false },
  cacheDir: "node_modules/.vite/site",
  optimizeDeps: { noDiscovery: true },
  appType: "custom",
  logLevel: "error",
})
const { pages, name, website } = await server.ssrLoadModule("/src/pages.tsx")

/** Where the website is online. Vercel knows, and as long as the domain is not connected that is another address. */
const online = process.env.VERCEL_PROJECT_PRODUCTION_URL
const home = online ? `https://${online}` : website

const head = ({ address, title, description, markdown, hidden, modules }) => [
  `<title>${escaped(title)}</title>`,
  tag("meta", { name: "description", content: description }),
  ...(hidden
    ? [tag("meta", { name: "robots", content: "noindex" })]
    : [
        tag("link", { rel: "canonical", href: home + address.replace(/^\/$/, "") }),
        ...Object.entries({
          type: "website",
          site_name: name,
          title,
          description,
          url: home + address.replace(/^\/$/, ""),
          image: `${home}/og.png`,
          "image:width": "2400",
          "image:height": "1260",
          "image:alt": "Ordinal, the design system for complex systems",
        }).map(([property, content]) => tag("meta", { property: `og:${property}`, content })),
        tag("meta", { name: "twitter:card", content: "summary_large_image" }),
      ]),
  ...(markdown ? [tag("link", { rel: "alternate", type: "text/markdown", href: markdown })] : []),
  tag("link", { rel: "preload", as: "font", type: "font/woff2", href: `/assets/${font}`, crossorigin: true }),
  ...[...modules.reduce((found, module) => filesOf(module, found), new Set())]
    .filter((file) => !template.includes(`/${file}"`))
    .map((file) =>
      tag("link", { rel: file.endsWith(".css") ? "stylesheet" : "modulepreload", href: `/${file}`, crossorigin: true })
    ),
]

let size = 0
for (const page of pages) {
  const body = await page.draw()
  const html = template
    .replace(/<title>.*<\/title>/, () => head(page).join("\n    "))
    .replace('<div id="root">', (root) => root + body)
  const file = join(out, page.address === "/" ? "index.html" : `${page.address}.html`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  size += html.length
}
await server.close()

const listed = pages.filter((page) => !page.hidden).map((page) => home + page.address.replace(/^\/$/, ""))
writeFileSync(
  join(out, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${listed.map((address) => `  <url><loc>${address}</loc></url>`).join("\n")}
</urlset>
`
)
writeFileSync(join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${home}/sitemap.xml\n`)

console.log(`${pages.length} pages, ${Math.round(size / 1e6)} MB in ${out}/`)
