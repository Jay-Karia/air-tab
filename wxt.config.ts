import { defineConfig } from 'wxt';

export default defineConfig({
  outDir: "dist",
  modules: ["@wxt-dev/auto-icons"],
  autoIcons: {
    developmentIndicator: false
  },
  manifest: {
    name: "AirTab",
  }
});
