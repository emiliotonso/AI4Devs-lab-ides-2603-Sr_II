/**
 * Custom Jest environment: jsdom + native Node 22 Fetch API globals.
 * MSW v2 requires Response/Request/Headers/fetch to be present.
 */
const { TestEnvironment } = require('jest-environment-jsdom')

class JsdomWithFetch extends TestEnvironment {
  async setup() {
    await super.setup()
    // Restore Node 22 built-in Fetch API globals that jsdom shadows
    if (typeof this.global.Response === 'undefined') {
      this.global.fetch = fetch
      this.global.Headers = Headers
      this.global.Request = Request
      this.global.Response = Response
    }
  }
}

module.exports = JsdomWithFetch
