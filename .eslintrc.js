module.exports = {
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:prettier/recommended'
  ],
  env: {
    node: true,
    mocha: true,
    es6: true
  },
  plugins: ['@typescript-eslint', 'prettier'],
  overrides: [
    {
      files: ['*.js'],
      rules: { '@typescript-eslint/no-require-imports': 'off' }
    }
  ],
  parserOptions: {
    parser: '@typescript-eslint/parser'
  }
};
