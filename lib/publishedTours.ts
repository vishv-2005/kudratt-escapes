import { indiaMonth, readMonths } from './tripVisibility'
import { connection } from 'next/server'
import { agencyTrips } from './agencyTrips'
import { tourPackages, type TourPackage } from './tourData'

async function baseTours(): Promise<TourPackage[]> {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
  if (!projectId || projectId === 'your_project_id') return tourPackages
  const { createClient } = await import('@sanity/client')
  const client = createClient({ projectId, dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
    apiVersion: '2025-02-19', perspective: 'published', useCdn: false, token: process.env.SANITY_READ_TOKEN })
  return client.fetch<TourPackage[]>(`*[_type == "tourPackage" && defined(slug.current)] | order(_createdAt desc) {
    name, "slug": slug.current, destination, type, duration, price, seatsAvailable, departureDate,
    "heroImage": coalesce(heroImage.asset->url, gallery[0].asset->url, ""),
    "gallery": coalesce(gallery[].asset->url, []), "shortDescription": coalesce(shortDescription, ""),
    "fullDescription": coalesce(pt::text(fullDescription), shortDescription, ""),
    "itinerary": coalesce(itinerary, []), "inclusions": coalesce(inclusions, []),
    "exclusions": coalesce(exclusions, []), isFeatured, "isPilgrimage": isPilgrimage == true || type == "pilgrimage",
    "itineraryUrl": itineraryFile.asset->url
  }`, {}, { cache: 'no-store' })
}

export async function allAgencyTours(): Promise<TourPackage[]> {
  await connection()
  const [direct, existing] = await Promise.all([agencyTrips(), baseTours()])
  // Direct records are ordered newest first, including edits to bundled trips.
  const seen = new Set<string>()
  return [...direct, ...existing].filter(trip => {
    if (seen.has(trip.slug)) return false
    seen.add(trip.slug)
    return true
  })
}

export async function publishedTours(): Promise<TourPackage[]> {
  const tours = await allAgencyTours()
  const month = indiaMonth()
  const active = await Promise.all(tours.map(async tour => (await readMonths(tour.slug)).includes(month)))
  return tours.filter((_,i) => active[i])
}
