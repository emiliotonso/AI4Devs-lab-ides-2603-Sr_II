import { execSync } from 'child_process'
import * as path from 'path'

export default async function globalSetup(): Promise<void> {
  const backendDir = path.join(__dirname, '..', '..')
  const dbPath = path.join(backendDir, 'test-integration.db')

  process.env.TEST_DATABASE_URL = `file:${dbPath}`

  execSync(
    `TEST_DATABASE_URL=file:${dbPath} npx prisma db push --schema=prisma/schema.sqlite.prisma --force-reset --skip-generate`,
    { cwd: backendDir, stdio: 'inherit' }
  )
}
