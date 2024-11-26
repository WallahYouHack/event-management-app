import { defineConfig } from "vite";
import reactVite from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [reactVite()],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        xfwd: true,
      },
    },
  },
  test: {
    environment: "jsdom",
    // setupFiles: "./tests/application.test.jsx",
  },
});
