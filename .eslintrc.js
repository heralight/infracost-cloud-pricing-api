module.exports = {
  env: {
    node: true,
    browser: true,
    jest: true,
  },
  extends: [
    'airbnb-base',
    'plugin:@typescript-eslint/recommended',
    'prettier',
  ],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  settings: {
    'import/resolver': {
      node: {
        paths: ['src'],
        extensions: ['.ts', '.js'],
      },
    },
  },
  overrides: [
    {
      files: ['**/*.test.ts', 'jest.config.js'],
      rules: {
        'import/no-extraneous-dependencies': 'off',
        // Test fixtures mirror the snake_case keys of external payloads.
        camelcase: 'off',
      },
    },
  ],
  rules: {
    "camelcase": ['error', {
      ignoreImports: true,
      allow: ['compute_v1'],
    }],
    'import/extensions': 'off',
    'max-classes-per-file': 'off',
    'max-len': 'off',
    'no-await-in-loop': 'off',
    'no-continue': 'off',
    'no-plusplus': 'off',
    'no-restricted-syntax': 'off',
    'no-shadow': 'off',
    'no-use-before-define': 'off',
    'no-useless-constructor': 'off',
  },
};
