const { register } = require('tsconfig-paths')

register({
  baseUrl: __dirname,
  paths: {
    '@modules/*': ['dist/modules/*'],
    '@contexts/*': ['dist/contexts/*'],
  },
})
