module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: [
    'standard',
    'eslint:recommended',
    'plugin:vue/essential',
    '@vue/prettier',
  ],
  parserOptions: {
    ecmaVersion: 12,
    sourceType: 'module',
  },
  plugins: ['vue'],
  rules: {
    semi: [2, 'always'],
    'vue/multi-word-component-names': 'off',
    camelcase: 'off',
    'prefer-promise-reject-errors': 'off',
    'prefer-regex-literals': 'off',
    'no-unused-vars': 'off',
    'array-callback-return': 'off',
    eqeqeq: 'off',
  },
};
