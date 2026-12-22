import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const here = path.dirname(fileURLToPath(import.meta.url));

// Standalone app for the User management dashboard. It renders the same
// page components as the Storybook story (docs/stories/pages/dashboard),
// so a change there shows up in both places.
export default defineConfig({
  // Relative base: the build works at any URL, including
  // https://<user>.github.io/<repo>/ on GitHub Pages.
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@moondesignsystem/react": path.resolve(here, "../../packages/src"),
    },
  },
  server: {
    // Allow Vite to serve the shared page and Moon source from outside this folder.
    fs: { allow: [path.resolve(here, "../..")] },
  },
});
