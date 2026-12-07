import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: {
        index: resolve(__dirname, "src/index.ts"),
      },
      formats: ["es", "cjs"],
    },
    rollupOptions: {
      external: [
        "vue",
        "@ark-ui/vue",
        "tailwind-variants",
        "@ark-preset/core",
        /^@ark-ui\/vue\/.*/,
      ],
    },
    sourcemap: true,
  },
});
