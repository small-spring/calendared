import { svelte } from "@sveltejs/vite-plugin-svelte";
import { builtinModules as builtins } from "node:module";
import { resolve } from "path";
import { pathToFileURL } from "url";
import { defineConfig } from "vite";

// Calendared: the config files live in config/ to keep the repository's root short; paths are from the root (process.cwd())
// Source maps only in development builds: the map's URL is an absolute file path, which would make main.js differ from
// machine to machine, and the directory's review rebuilds main.js and compares it with the released one
export default defineConfig(({ mode }) => ({
    plugins: [svelte()],
    css: {
        postcss: resolve(process.cwd(), "config"),
    },
    build: {
        lib: {
            entry: "src/main",
            formats: ["cjs"],
        },
        rollupOptions: {
            output: {
                entryFileNames: "main.js",
                assetFileNames: "styles.css",
                sourcemapBaseUrl: mode === "development" ? pathToFileURL(resolve(process.cwd(), "dist")).toString() : undefined,
            },
            external: [
                "obsidian",
                "electron",
                "@codemirror/autocomplete",
                "@codemirror/collab",
                "@codemirror/commands",
                "@codemirror/language",
                "@codemirror/lint",
                "@codemirror/search",
                "@codemirror/state",
                "@codemirror/view",
                "@lezer/common",
                "@lezer/highlight",
                "@lezer/lr",
                ...builtins,
            ],
        },
        // Calendared: into dist/ (not git-tracked), like Vite's default. Upstream built into the repository's root, which
        // made Vite warn on every build that the output could overwrite sources. Deploy and the release copy from here
        outDir: "dist",
        emptyOutDir: false,
        sourcemap: mode === "development",
    },
    resolve: {
        alias: {
            "@": resolve(process.cwd(), "src"),
        }
    }
}));
