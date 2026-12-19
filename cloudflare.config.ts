import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "blalange",
    compatibilityDate: "2025-06-16",
    compatibilityFlags: ["nodejs_compat"],
    observability: {
      enabled: true,
    },
  },
});
