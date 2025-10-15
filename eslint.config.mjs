import js from "@eslint/js";
import tseslint from "typescript-eslint";
import importPlugin from "eslint-plugin-import";
// (опционально) отключает конфликтующие с Prettier правила
import eslintConfigPrettier from "eslint-config-prettier";

export default [
  // Игнор
  { ignores: ["dist/**", "node_modules/**", "eslint.config.mjs"] },

  // База для JS
  js.configs.recommended,

  // Рекомендации для TS + типо-осведомленные правила
  ...tseslint.configs.recommendedTypeChecked,

  // Наши правила для .ts
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      // Включаем проектный режим, чтоб правила понимали типы
      parserOptions: {
        projectService: true,
        project: ["./tsconfig.json"],
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      import: importPlugin,
    },
    settings: {
      // Разрешение алиасов/TS путей, если используешь "paths" в tsconfig
      "import/resolver": {
        typescript: true,
      },
    },
    rules: {
      // ❗ Запрет на any
      "@typescript-eslint/no-explicit-any": "error",

      // Строгие полезные правила
      "@typescript-eslint/explicit-module-boundary-types": "error",
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/await-thenable": "error",
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/no-misused-promises": [
        "error",
        { checksVoidReturn: { attributes: false } },
      ],

      // Импорты — порядок, пустые строки между группами
      "import/order": [
        "warn",
        {
          "newlines-between": "always",
          alphabetize: { order: "asc", caseInsensitive: true },
          groups: [
            ["builtin", "external"],
            ["internal"],
            ["parent", "sibling", "index"],
          ],
        },
      ],
    },
  },

  // (опционально) Совместимость с Prettier
  eslintConfigPrettier,
];
