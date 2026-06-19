// GROQ queries for Sanity CMS — used when Sanity is connected

export const allToursQuery = `*[_type == "tourPackage"] | order(isFeatured desc, _createdAt desc) {
  _id,
  name,
  "slug": slug.current,
  destination,
  type,
  duration,
  price,
  seatsAvailable,
  departureDate,
  heroImage,
  shortDescription,
  isFeatured,
  isPilgrimage
}`

export const featuredToursQuery = `*[_type == "tourPackage" && isFeatured == true] | order(_createdAt desc) [0...6] {
  _id,
  name,
  "slug": slug.current,
  destination,
  type,
  duration,
  price,
  seatsAvailable,
  heroImage,
  shortDescription,
  isFeatured,
  isPilgrimage
}`

export const tourBySlugQuery = `*[_type == "tourPackage" && slug.current == $slug][0] {
  _id,
  name,
  "slug": slug.current,
  destination,
  type,
  duration,
  price,
  seatsAvailable,
  departureDate,
  heroImage,
  gallery,
  shortDescription,
  fullDescription,
  itinerary,
  inclusions,
  exclusions,
  isFeatured,
  isPilgrimage
}`

export const pilgrimageToursQuery = `*[_type == "tourPackage" && isPilgrimage == true] | order(_createdAt desc) {
  _id,
  name,
  "slug": slug.current,
  destination,
  type,
  duration,
  price,
  seatsAvailable,
  heroImage,
  shortDescription,
  isFeatured,
  isPilgrimage
}`

export const allBlogPostsQuery = `*[_type == "blogPost"] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  readTime,
  category,
  thumbnail
}`

export const blogPostBySlugQuery = `*[_type == "blogPost" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  body,
  excerpt,
  publishedAt,
  readTime,
  category,
  author,
  thumbnail
}`
