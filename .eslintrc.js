module.exports = {
	root: true,
	extends: ['@hokify'],
  overrides: [
    {
      files: ['*.test.ts'],
      env: {
        mocha: true
      },
      rules: {
        '@typescript-eslint/no-unused-expressions': 'off',
        'import/no-relative-packages': 'off'
      }
    }
  ]
};
