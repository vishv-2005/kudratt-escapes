import { defineConfig, type SchemaTypeDefinition } from 'sanity'
import { structureTool } from 'sanity/structure'
import tourPackage from './sanity/schema/tourPackage'

export default defineConfig({
  name: 'agency',
  title: 'Kudratt Escapes · Trip publishing',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [structureTool()],
  schema: { types: [tourPackage as SchemaTypeDefinition] },
})
