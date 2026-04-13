module.exports = {
  roots: ['<rootDir>/test/integration'],
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: './tsconfig.test.json' }],
  },
  testRegex: '(\\.|/)(test|spec)\\.tsx?$',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  moduleNameMapper: {
    '^@modules/(.*)$': '<rootDir>/src/modules/$1',
    '^@contexts/(.*)$': '<rootDir>/src/contexts/$1',
  },
  testEnvironment: 'node',
  globalSetup: './test/integration/global-setup.ts',
  globalTeardown: './test/integration/global-teardown.ts',
}
