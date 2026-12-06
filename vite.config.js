import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";

// Vite вместо react-scripts: быстрее dev-сервер и сборка, нет уязвимостей
// webpack-стека и нет проблем с ESM-пакетами вроде @tsparticles/react.
export default defineConfig({
    plugins: [react()],
    // Публичные файлы (иконки, скриншоты, PDF) лежат в public и раздаются как
    // есть, поэтому пути вида /assets/... работают без изменений.
    build: {
        outDir: "build",
        // Не инлайнить мелкие ассеты в JS: иконки должны кэшироваться браузером
        // отдельными файлами.
        assetsInlineLimit: 0,
        sourcemap: false,
    },
    test: {
        environment: "jsdom",
        globals: true,
        setupFiles: "./src/setupTests.js",
        include: ["src/**/*.test.{js,jsx}"],
    },
});
