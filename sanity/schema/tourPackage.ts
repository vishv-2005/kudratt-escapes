const tourPackage = {
  name: 'tourPackage',
  title: 'Tour Package',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Package Name',
      type: 'string',
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: 'destination',
      title: 'Destination',
      type: 'string',
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: 'type',
      title: 'Tour Type',
      type: 'string',
      options: {
        list: [
          { title: 'Pilgrimage', value: 'pilgrimage' },
          { title: 'Adventure', value: 'adventure' },
          { title: 'Leisure', value: 'leisure' },
          { title: 'Cultural', value: 'cultural' },
        ],
      },
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'e.g. "5 Nights 6 Days"',
    },
    {
      name: 'price',
      title: 'Price (INR per person)',
      type: 'number',
    },
    {
      name: 'seatsAvailable',
      title: 'Seats Available',
      type: 'number',
    },
    {
      name: 'departureDate',
      title: 'Departure Date',
      type: 'date',
    },
    {
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'gallery',
      title: 'Gallery',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    },
    {
      name: 'shortDescription',
      title: 'Short Description',
      type: 'text',
      rows: 3,
    },
    {
      name: 'fullDescription',
      title: 'Full Description',
      type: 'array',
      of: [{ type: 'block' }],
    },
    { name: 'itineraryFile', title: 'Downloadable itinerary (PDF)', type: 'file', options: { accept: 'application/pdf' } },
    {
      name: 'itinerary',
      title: 'Itinerary',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'day', title: 'Day Number', type: 'number' },
            { name: 'title', title: 'Day Title', type: 'string' },
            { name: 'description', title: 'Description', type: 'text' },
          ],
        },
      ],
    },
    {
      name: 'inclusions',
      title: 'Inclusions',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'exclusions',
      title: 'Exclusions',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'isFeatured',
      title: 'Show on the home page',
      type: 'boolean',
      initialValue: true,
    },
    {
      name: 'isPilgrimage',
      title: 'Pilgrimage Package',
      type: 'boolean',
      initialValue: false,
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'destination',
      media: 'heroImage',
    },
  },
}

export default tourPackage
