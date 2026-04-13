import { TextEncoder, TextDecoder } from 'util'

Object.defineProperty(global, 'TextEncoder', { value: TextEncoder, writable: true })
Object.defineProperty(global, 'TextDecoder', { value: TextDecoder, writable: true })

// Polyfill Fetch API for jsdom test environment (MSW v1 node interceptor + component tests)
// eslint-disable-next-line @typescript-eslint/no-var-requires
require('cross-fetch/polyfill')
