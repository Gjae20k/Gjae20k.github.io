import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * GitHub Pages base path.
 *
 * - User/organisation site  (https://USERNAME.github.io/)        -> "/"
 * - Project site            (https://USERNAME.github.io/REPO/)   -> "/REPO/"
 *
 * The deploy workflow in .github/workflows/deploy.yml works this out from the
 * repository name and passes it in as BASE_PATH, so local dev keeps using "/".
 */
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "dist",
    assetsDir: "assets",
    sourcemap: false,
  },
});
