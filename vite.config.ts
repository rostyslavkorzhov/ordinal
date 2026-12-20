import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

import { index } from "./scripts/index-plugin.ts"

// The website: the landing page and the documentation. scripts/build-site.mjs builds it, and `npm run build` makes the
// package instead.
export default defineConfig({
  plugins: [react(), tailwindcss(), index()],
  build: {
    outDir: "dist-site",
    chunkSizeWarningLimit: 1000,
    rolldownOptions: {
      output: {
        // What many pages share comes in one file, and so do the icons. Else a page starts with eighty small ones.
        codeSplitting: {
          groups: [
            { name: "shared", test: /./, minShareCount: 10 },
            { name: "icons", test: /@hugeicons\/core-free-icons/, minShareCount: 2 },
          ],
        },
      },
    },
  },
  resolve: { alias: { "@": resolve(import.meta.dirname, "./src") } },
  // The copy that scripts/check.mjs makes of a commit, and the ones some programs make for an agent.
  server: { watch: { ignored: ["**/.check/**", resolve(import.meta.dirname, ".claude/worktrees/**")] } },
})
