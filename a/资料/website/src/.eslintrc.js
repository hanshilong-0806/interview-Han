// eslint-disable-next-line import/no-commonjs
module.exports = {
  root: true,
  extends: ['@modern-js-app'],
  parserOptions: {
    tsconfigRootDir: __dirname,
    project: ['../tsconfig.json'],
  },
  rules: {
    'no-console': 'off',
    '@typescript-eslint/no-unused-vars': 'off',
    '@typescript-eslint/no-var-requires': 'off',
    'no-nested-ternary': 'off',
    'import/order': 'off',
    '@typescript-eslint/prefer-for-of': 'off',
    '@typescript-eslint/ban-types': 'off',
  },
};
