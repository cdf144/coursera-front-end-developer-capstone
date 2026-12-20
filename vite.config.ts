import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig, lazyPlugins } from "vite-plus";

// https://vite.dev/config/
export default defineConfig({
    staged: {
        "*": "vp check --fix",
    },
    fmt: {
        tabWidth: 4,
        printWidth: 120,
    },
    lint: {
        plugins: ["react", "typescript", "oxc"],
        rules: {
            "react/rules-of-hooks": "error",
            "react/only-export-components": [
                "warn",
                {
                    allowConstantExport: true,
                },
            ],
            "vite-plus/prefer-vite-plus-imports": "error",
            curly: "error",
        },
        options: {
            typeAware: true,
            typeCheck: true,
        },
        jsPlugins: [
            {
                name: "vite-plus",
                specifier: "vite-plus/oxlint-plugin",
            },
        ],
    },
    devtools: {
        // Remove this `apply` property to enable devtools for build as well
        apply: "serve",
    },
    test: {
        environment: "happy-dom",
    },
    plugins: lazyPlugins(() => [react(), babel({ presets: [reactCompilerPreset()] })]),
});
