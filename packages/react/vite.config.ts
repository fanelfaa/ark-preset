import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: {
        index: resolve(__dirname, "src/index.ts"),
      },
      formats: ["es", "cjs"],
    },
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "@ark-ui/react",
        "tailwind-variants",
        "@ark-preset/core",
        /^react\/.*/,
        /^react-dom\/.*/,
        /^@ark-ui\/react\/.*/,
      ],
      onwarn(warning, warn) {
        // Uniform "use client" in source files is re-emitted via output banner.
        if (warning.code === "MODULE_LEVEL_DIRECTIVE") return;
        warn(warning);
      },
      output: {
        banner: '"use client";',
      },
    },
    sourcemap: true,
  },
});
