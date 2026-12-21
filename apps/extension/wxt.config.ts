import { defineConfig } from "wxt";

export default defineConfig({
  modules: ["@wxt-dev/module-react"],
  manifest: {
    name: "Afterburn",
    version: "0.0.1",
    permissions: ["sidePanel"],
  },
});
