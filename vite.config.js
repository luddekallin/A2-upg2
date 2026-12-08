
import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
    server: {
        host: "localhost",
        port: 3000,
        strictPort: true,
    },
    preview: {
        host: "localhost",
        port: 3000,
        strictPort: true,
    },
    build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        challenges: resolve(__dirname, "src/challengesPage/challenges.html"),
      },
    },
  },
});