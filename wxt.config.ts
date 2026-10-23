import { defineConfig } from 'wxt';

export default defineConfig({
  outDir: "dist",
  modules: ["@wxt-dev/auto-icons"],
  autoIcons: {
    developmentIndicator: false,
    baseIconPath: "./assets/logo.png",
  },
  manifest: {
    name: "AirTab",
  }
});
