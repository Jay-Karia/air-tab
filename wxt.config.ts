import { defineConfig } from "wxt";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    outDir: "dist",
    modules: ["@wxt-dev/module-react", "@wxt-dev/auto-icons"],
    autoIcons: {
        developmentIndicator: false,
        baseIconPath: "./assets/logo.png",
    },
    manifest: {
        name: "AirTab",
        host_permissions: ["http://localhost:8000/*"],
        permissions: ["activeTab"],
    },
    vite: () => ({
        plugins: [tailwindcss()],
    }),
});
