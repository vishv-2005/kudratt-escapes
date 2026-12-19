import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import type { TourPackage } from './tourData'

export const tripDirectory = path.resolve(process.env.AGENCY_TRIPS_DIRECTORY || '.agency-trips')
export const tripIdPattern = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/

export async function agencyTrips(): Promise<TourPackage[]> {
  const entries = await readdir(tripDirectory).catch((error: NodeJS.ErrnoException) => {
    if (error.code === 'ENOENT') return []
    throw error
  })
  const records = await Promise.all(entries.filter(name => tripIdPattern.test(name)).map(async id =>
    JSON.parse(await readFile(path.join(tripDirectory, id, 'trip.json'), 'utf8')) as TourPackage & { createdAt: string }))
  return records.sort((a,b) => b.createdAt.localeCompare(a.createdAt))
}
