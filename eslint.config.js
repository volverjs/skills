import antfu from '@antfu/eslint-config'

export default antfu({
  rules: {
    'antfu/reasonable-newline': 'off',
  },
  ignores: [
    '**/vendor/**',
    '**/sources/**',
    '**/skills/**',
  ],
})
