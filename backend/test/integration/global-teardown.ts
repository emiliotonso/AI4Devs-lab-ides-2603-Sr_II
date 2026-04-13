import * as path from 'path'
import * as fs from 'fs'

export default async function globalTeardown(): Promise<void> {
  const dbPath = path.join(__dirname, '..', '..', 'test-integration.db')
  if (fs.existsSync(dbPath)) {
    fs.unlinkSync(dbPath)
  }
}
