import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'

export async function saveLocally(kind: string, record: unknown) {
  const root = process.env.SUBMISSIONS_DIRECTORY || (process.env.NODE_ENV !== 'production' && '.submissions')
  if (!root) return false
  const dir = join(root, kind)
  await mkdir(dir, { recursive: true, mode: 0o700 })
  await writeFile(join(dir, randomUUID() + '.json'), JSON.stringify(record), { mode: 0o600, flag: 'wx' })
  return true
}
