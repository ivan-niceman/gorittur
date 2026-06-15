import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import astroPlugin from 'eslint-plugin-astro';

export default tseslint.config(
  // 1. Игнорируем лишнее
  { ignores: ['dist/', '.astro/', 'node_modules/'] },

  // 2. Рекомендуемые конфиги для JS и TS
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astroPlugin.configs['flat/recommended'],

  // 3. Настройка для React и JSX
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
    languageOptions: {
      globals: { ...globals.browser },
    },
  },
);
