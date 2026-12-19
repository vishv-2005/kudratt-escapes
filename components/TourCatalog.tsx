'use client'
import { createContext, useContext } from 'react'
import type { TourPackage } from '@/lib/tourData'

const Catalog = createContext<TourPackage[]>([])
export function TourCatalog({ value, children }: { value: TourPackage[], children: React.ReactNode }) {
  return <Catalog.Provider value={value}>{children}</Catalog.Provider>
}
export function useTours() { return useContext(Catalog) }
export function useDestinations() {
  const tours = useTours()
  const regions = new Map<string, { name: string, slug: string, image: string, count: number }>()
  for (const tour of tours) {
    const slug = tour.destination.trim().toLowerCase().replace(/\s+/g, '-')
    const region = regions.get(slug)
    if (region) region.count++
    else regions.set(slug, { name: tour.destination, slug, image: tour.heroImage, count: 1 })
  }
  return [...regions.values()]
}
