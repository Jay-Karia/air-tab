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
        host_permissions: ["http://localhost:8000/*", "https://air-tab.onrender.com/*"],
        permissions: ["activeTab"],
        browser_specific_settings: {
            "gecko": {
                "id": "airtab.@wxt.dev",
                "data_collection_permissions": {
                    required: ["none"]
                }
            }
        },
    },
    vite: () => ({
        plugins: [tailwindcss()],
        build: {
            sourcemap: true,
        },
    }),
});
