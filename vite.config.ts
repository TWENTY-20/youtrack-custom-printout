import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
import {viteStaticCopy} from "vite-plugin-static-copy";
import tailwindcss from "@tailwindcss/vite";


// https://vitejs.dev/config/
export default defineConfig(({mode}) => {
    if (mode === "backend") {
        return {
            build: {
                lib: {
                    entry: "./src/backend.js",
                    formats: ["cjs"],
                    emptyOutDir: true,
                    name: "backend",
                    fileName: "backend.js"
                },
                rolldownOptions: {
                    output: {
                        entryFileNames: "backend.js",
                        dir: "build"
                    }
                }
            }
        };
    }


    return {

        plugins: [
            react(),
            tailwindcss(),
            viteStaticCopy({
                targets: [
                    {src: "./logo.svg", dest: "."},
                    {src: "./manifest.json", dest: "."},
                    {src: "./entity-extensions.json", dest: "."},
                    {src: "./settings.json", dest: "."},
                ]
            })
        ],
        root: './src',
        base: '',
        publicDir: 'public',
        build: {
            outDir: '../build',
            emptyOutDir: false,
            copyPublicDir: false,
            sourcemap: true,
            target: ['es2022'],
            assetsDir: 'widgets/assets',
            rolldownOptions: {
                input: {
                    // List every widget entry point here
                    fullPage: 'src/widgets/issue-option/index.html',
                }
            }
        },
    };
});
