import type { TourPackage } from './tourData'

export const regionSlug = (name: string) => name.trim().toLowerCase().replace(/\s+/g, '-')

export function tripRegions(tours: TourPackage[]) {
  const regions = new Map<string, { slug: string; name: string; image: string; count: number }>()
  for (const tour of tours) {
    const slug = regionSlug(tour.destination)
    const region = regions.get(slug)
    if (region) {
      region.count++
      if (!region.image) region.image = tour.heroImage
    } else {
      regions.set(slug, { slug, name: tour.destination, image: tour.heroImage, count: 1 })
    }
  }
  return [...regions.values()]
}
