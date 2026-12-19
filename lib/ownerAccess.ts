import { createHash, timingSafeEqual } from 'node:crypto'

const digest = (value: string) => createHash('sha256').update(value).digest()

export function requireOwner(request: Request) {
  const password = process.env.AGENCY_OWNER_PASSWORD
  if (!password) return Response.json({ error: 'Configure the owner password first.' }, { status: 503 })
  if (!timingSafeEqual(digest(password), digest(request.headers.get('x-owner-password') || ''))) {
    return Response.json({ error: 'Incorrect owner password.' }, { status: 401 })
  }
}
