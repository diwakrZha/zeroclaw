import tseslint from 'typescript-eslint';
import react from '@eslint-react/eslint-plugin';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import importX from 'eslint-plugin-import-x';

export default tseslint.config(
  { ignores: ['dist/', 'node_modules/', '**/*.js', '**/*.mjs'] },

  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  react.configs['recommended-type-checked'],
  {
    plugins: { 'react-hooks': reactHooks },
    rules: reactHooks.configs.recommended.rules,
  },

  jsxA11y.flatConfigs.strict,

  importX.flatConfigs.recommended,
  importX.flatConfigs.typescript,

  {
    rules: {
      // zero bloat
      'no-console': 'error',
      'no-debugger': 'error',
      'no-warning-comments': ['error', { terms: ['todo', 'fixme', 'hack', 'xxx'] }],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-deprecated': 'error',

      // SOLID — single responsibility
      'max-lines': ['error', { max: 200, skipBlankLines: true, skipComments: true }],
      'max-lines-per-function': ['error', { max: 50, skipBlankLines: true, skipComments: true }],
      complexity: ['error', 10],
      'max-depth': ['error', 3],
      'max-params': ['error', 4],

      // KISS
      'no-nested-ternary': 'error',
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-func': 'error',
      'prefer-const': 'error',
      'no-var': 'error',

      // no legacy / no compat
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['core-js*'], message: 'No polyfills.' },
            { group: ['regenerator-runtime*'], message: 'Native async/await.' },
            { group: ['prop-types'], message: 'Use TypeScript.' },
            { group: ['classnames'], message: 'Use clsx.' },
            { group: ['lodash', 'lodash/*', 'underscore'], message: 'Use native JS.' },
            { group: ['moment', 'moment/*'], message: 'Use Intl/Temporal.' },
          ],
        },
      ],
      'no-restricted-properties': [
        'error',
        { object: 'React', property: 'createElement', message: 'Use JSX.' },
        { object: 'Object', property: 'assign', message: 'Use spread.' },
      ],

      // no legacy React
      '@eslint-react/no-class-component': 'error',
      '@eslint-react/no-create-ref': 'error',
      '@eslint-react/no-string-refs': 'error',

      // DRY — import discipline
      'import-x/no-duplicates': 'error',
      'import-x/no-cycle': 'error',
      'import-x/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc' },
        },
      ],

      // security
      'no-restricted-globals': ['error', 'eval', 'Function'],

      // relax some strict rules that conflict with React patterns
      '@typescript-eslint/no-misused-promises': ['error', { checksVoidReturn: false }],
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],

      // fires false positives on valid async/debounce patterns in useEffect
      '@eslint-react/hooks-extra/no-direct-set-state-in-use-effect': 'off',
    },
  },

  // UI primitives are JSX-heavy — relax function size limits
  {
    files: ['src/piple/components/ui/**/*.{ts,tsx}'],
    rules: {
      'max-lines-per-function': ['error', { max: 120, skipBlankLines: true, skipComments: true }],
      complexity: ['error', 15],
    },
  },

  // relax rules for existing ZeroClaw code (not in src/piple/)
  {
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/piple/**'],
    rules: {
      'max-lines': 'off',
      'max-lines-per-function': 'off',
      complexity: 'off',
      'max-depth': 'off',
      'max-params': 'off',
      'no-console': 'off',
    },
  },
);
