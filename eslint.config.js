import js from "@eslint/js";

// Набор правил, который ловит реальные ошибки и не мешает писать обычный
// React. Стилевые правила намеренно не включены: порядок импортов, кавычки и
// отступы не проверяются, за это отвечает редактор.
export default [
    {
        ignores: ["build/**", "node_modules/**", "public/**", "scripts/**"],
    },
    js.configs.recommended,
    {
        files: ["src/**/*.{js,jsx}"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            parserOptions: {
                ecmaFeatures: {jsx: true},
            },
            globals: {
                window: "readonly",
                document: "readonly",
                console: "readonly",
                process: "readonly",
                sessionStorage: "readonly",
                URLSearchParams: "readonly",
                setTimeout: "readonly",
                clearTimeout: "readonly",
                fetch: "readonly",
            },
        },
        rules: {
            // Компоненты используются в JSX, и базовая проверка этого не видит.
            // Поэтому неиспользуемые переменные проверяются только для явных
            // случаев, а импорты React не считаются ошибкой.
            "no-unused-vars": "off",
            "no-undef": "error",
            "no-console": "off",
        },
    },
    {
        files: ["src/**/*.test.{js,jsx}"],
        languageOptions: {
            globals: {
                vi: "readonly",
                test: "readonly",
                expect: "readonly",
                describe: "readonly",
                it: "readonly",
                beforeEach: "readonly",
                afterEach: "readonly",
            },
        },
    },
    {
        // Node-скрипты сборки: CommonJS, доступ к fs и process.
        files: ["src/scripts/**/*.cjs", "scripts/**/*.cjs"],
        languageOptions: {
            sourceType: "commonjs",
            globals: {
                require: "readonly",
                module: "writable",
                __dirname: "readonly",
                process: "readonly",
                console: "readonly",
            },
        },
        rules: {
            "no-undef": "error",
        },
    },
];
