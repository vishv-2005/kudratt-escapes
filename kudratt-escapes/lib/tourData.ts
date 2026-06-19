import { TourCardData } from '@/components/ui/TourCard'

export interface TourPackage extends TourCardData {
  fullDescription: string
  itinerary: { day: number; title: string; description: string }[]
  inclusions: string[]
  exclusions: string[]
  gallery: string[]
  departureDate: string | null
}

export const destinations = [
  { name: 'Bali', slug: 'bali', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&h=400&fit=crop', count: 0 },
  { name: 'Himachal Pradesh', slug: 'himachal-pradesh', image: 'https://images.unsplash.com/photo-1585516482738-c55cf93da393?w=600&h=400&fit=crop', count: 3 },
  { name: 'Nepal', slug: 'nepal', image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&h=400&fit=crop', count: 0 },
  { name: 'North India', slug: 'north-india', image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&h=400&fit=crop', count: 1 },
  { name: 'Rajasthan', slug: 'rajasthan', image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600&h=400&fit=crop', count: 1 },
  { name: 'South India', slug: 'south-india', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&h=400&fit=crop', count: 0 },
  { name: 'Sri Lanka', slug: 'sri-lanka', image: 'https://images.unsplash.com/photo-1586394566602-f744ef950c02?w=600&h=400&fit=crop', count: 0 },
  { name: 'Thailand', slug: 'thailand', image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?w=600&h=400&fit=crop', count: 0 },
  { name: 'Uttarakhand', slug: 'uttarakhand', image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&h=400&fit=crop', count: 3 },
  { name: 'Kashmir', slug: 'kashmir', image: 'https://images.unsplash.com/photo-1597074866923-dc0589150458?w=600&h=400&fit=crop', count: 1 },
  { name: 'Gujarat', slug: 'gujarat', image: 'https://images.unsplash.com/photo-1609947017136-9ddb6c5d1583?w=600&h=400&fit=crop', count: 1 },
]

export const tourPackages: TourPackage[] = [
  {
    slug: 'dwarka-somnath',
    name: 'Dwarka – Somnath',
    destination: 'Gujarat',
    type: 'pilgrimage',
    duration: 'TBD',
    price: 5999,
    seatsAvailable: 25,
    heroImage: 'https://images.unsplash.com/photo-1609947017136-9ddb6c5d1583?w=800&h=500&fit=crop',
    shortDescription: 'Embrace a soulful journey through the land of legends with our Dwarka-Somnath Pilgrimage Package.',
    isFeatured: true,
    isPilgrimage: true,
    departureDate: null,
    fullDescription: `Embrace a soulful journey through the land of legends with our Dwarka-Somnath Pilgrimage Package. Witness the divine glory of the Dwarkadhish Temple and the towering serenity of the Nageshwar Jyotirlinga, before venturing to the sacred island of Bet Dwarka. Your spiritual odyssey continues along the scenic Gujarat coastline to Somnath, home to the "Eternal Shrine"—the first of the twelve Jyotirlingas. From the peaceful prayers at Gomti Ghat to the mesmerizing evening light and sound show at Somnath, this tour is a perfect blend of deep devotion, rich Vedic history, and the calming beauty of the Arabian Sea.`,
    itinerary: [
      { day: 1, title: 'Arrival in Dwarka', description: 'Arrive in Dwarka. Visit Dwarkadhish Temple for evening aarti. Check into hotel.' },
      { day: 2, title: 'Dwarka Exploration', description: 'Visit Nageshwar Jyotirlinga, Bet Dwarka island, Gomti Ghat. Evening at leisure.' },
      { day: 3, title: 'Dwarka to Somnath', description: 'Drive to Somnath via scenic Gujarat coastline. Visit Somnath Temple. Evening light and sound show.' },
      { day: 4, title: 'Departure', description: 'Morning prayers at Somnath. Departure with divine memories.' },
    ],
    inclusions: ['Hotel accommodation', 'Daily breakfast', 'All transfers', 'Temple visit coordination', 'Tour guide'],
    exclusions: ['Airfare', 'Personal expenses', 'Entry fees at monuments', 'Travel insurance'],
    gallery: [
      'https://images.unsplash.com/photo-1609947017136-9ddb6c5d1583?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1621427244735-f5c7007cbae2?w=600&h=400&fit=crop',
    ],
  },
  {
    slug: '2-dham-yatra',
    name: '2 Dham Yatra (Kedarnath + Badrinath)',
    destination: 'Uttarakhand',
    type: 'pilgrimage',
    duration: '7 Nights 8 Days',
    price: null,
    seatsAvailable: 25,
    heroImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&h=500&fit=crop',
    shortDescription: '2 Dham Yatra — Kedarnath and Badrinath. Spiritual devotion amidst breathtaking mountain landscapes.',
    isFeatured: true,
    isPilgrimage: true,
    departureDate: null,
    fullDescription: `7 Night 8 Days. 2 Dham Yatra — Kedarnath (dedicated to Lord Shiva) and Badrinath (dedicated to Lord Vishnu). Set amidst breathtaking mountain landscapes, the journey combines spiritual devotion with natural beauty. Pilgrims seek blessings, inner peace, and a deeper connection with faith while experiencing serene rivers, valleys, and ancient temples.`,
    itinerary: [
      { day: 1, title: 'Arrival in Haridwar', description: 'Arrive in Haridwar. Evening Ganga Aarti at Har Ki Pauri. Overnight stay.' },
      { day: 2, title: 'Haridwar to Guptkashi', description: 'Drive to Guptkashi via Rishikesh and Devprayag. Evening at leisure.' },
      { day: 3, title: 'Guptkashi to Kedarnath', description: 'Drive to Gaurikund. Trek to Kedarnath (16 km). Evening aarti at Kedarnath Temple.' },
      { day: 4, title: 'Kedarnath to Guptkashi', description: 'Morning darshan at Kedarnath. Trek back to Gaurikund. Drive to Guptkashi.' },
      { day: 5, title: 'Guptkashi to Badrinath', description: 'Drive to Badrinath via Joshimath. Visit Badrinath Temple. Hot springs at Tapt Kund.' },
      { day: 6, title: 'Badrinath Exploration', description: 'Visit Mana Village, Vyas Gufa, and Bheem Pul. Evening aarti at Badrinath.' },
      { day: 7, title: 'Badrinath to Rudraprayag', description: 'Drive back to Rudraprayag. Scenic journey through mountains.' },
      { day: 8, title: 'Departure', description: 'Drive to Haridwar/Rishikesh. Departure with sacred memories.' },
    ],
    inclusions: ['Accommodation', 'Daily meals', 'All transfers', 'Kedarnath trek guide', 'Temple VIP darshan assistance'],
    exclusions: ['Helicopter ride to Kedarnath', 'Pony/palki charges', 'Personal expenses', 'Travel insurance'],
    gallery: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&h=400&fit=crop',
    ],
  },
  {
    slug: 'kedarnath-tungnath-dham',
    name: 'Kedarnath – Tungnath Dham',
    destination: 'Uttarakhand',
    type: 'pilgrimage',
    duration: '5 Nights 6 Days',
    price: 10499,
    seatsAvailable: 25,
    heroImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&h=500&fit=crop',
    shortDescription: 'Embark on a divine journey to the holy abode of Lord Shiva amidst the snow-capped Garhwal Himalayas.',
    isFeatured: true,
    isPilgrimage: true,
    departureDate: '2026-05-01',
    fullDescription: `5 Night 6 Days. Embark on a divine journey to the holy abode of Lord Shiva with our exclusive Kedarnath Yatra Package. Nestled at 3,583 meters amidst the snow-capped Garhwal Himalayas, this pilgrimage offers a soul-stirring experience of devotion and natural majesty. From the spiritual chants during the Evening Aarti at the ancient Kedarnath Temple to the awe-inspiring views of the Mandakini River and the Kedar Dome, every step of the 16km trek from Gaurikund is a testament to faith. Whether you choose to trek the scenic mountain trails or opt for a convenient helicopter ride, our package ensures a seamless journey with comfortable stays, guided support, and visits to sacred spots like Bhairav Nath Temple and the Adi Shankaracharya Samadhi.`,
    itinerary: [
      { day: 1, title: 'Arrival in Haridwar', description: 'Arrive in Haridwar. Evening Ganga Aarti. Overnight stay.' },
      { day: 2, title: 'Haridwar to Guptkashi', description: 'Scenic drive via Rishikesh and Devprayag. Check-in at Guptkashi.' },
      { day: 3, title: 'Guptkashi to Kedarnath', description: 'Drive to Gaurikund. 16km trek to Kedarnath. Evening aarti.' },
      { day: 4, title: 'Kedarnath to Chopta', description: 'Morning darshan. Trek back. Drive to Chopta.' },
      { day: 5, title: 'Tungnath Trek', description: 'Trek to Tungnath Temple (3,680m) — world\'s highest Shiva temple. Visit Chandrashila Peak.' },
      { day: 6, title: 'Departure', description: 'Drive back to Haridwar/Rishikesh. Departure.' },
    ],
    inclusions: ['Hotel accommodation', 'Daily breakfast & dinner', 'All transfers', 'Trek guide', 'First aid kit'],
    exclusions: ['Helicopter ride', 'Pony charges', 'Lunch', 'Personal expenses', 'Travel insurance'],
    gallery: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&h=400&fit=crop',
    ],
  },
  {
    slug: 'spiti-valley-stargazing',
    name: 'Stargazing × Spiti Valley',
    destination: 'Himachal Pradesh',
    type: 'adventure',
    duration: '6 Nights 7 Days',
    price: 18000,
    seatsAvailable: 15,
    heroImage: 'https://images.unsplash.com/photo-1585516482738-c55cf93da393?w=800&h=500&fit=crop',
    shortDescription: 'Unveil the secrets of the "Middle Land" with our 7-Day Spiti Valley Stargazing Expedition.',
    isFeatured: true,
    isPilgrimage: false,
    departureDate: '2026-06-06',
    fullDescription: `6 Night 7 Days. Unveil the secrets of the "Middle Land" with our 7-Day Spiti Valley Stargazing Expedition, a journey designed for those who seek cosmic wonders and Himalayan wilderness. This circuit takes you through the stark beauty of the Spiti River valley, featuring stops at the ancient Key Monastery and the world's highest villages like Komic and Langza. What sets this trip apart is our curated Stargazing Nights—far from city lights, you'll witness the Milky Way in high-definition from the fossil-rich heights of the valley and the crystal-clear shores of Chandratal Lake. It's more than a road trip; it's an immersive experience of ancient Tibetan culture by day and infinite celestial beauty by night.`,
    itinerary: [
      { day: 1, title: 'Arrival in Shimla/Manali', description: 'Arrive at base city. Evening briefing and gear check.' },
      { day: 2, title: 'Drive to Spiti Valley', description: 'Scenic drive through Kinnaur. Cross Kunzum Pass. Arrive in Kaza.' },
      { day: 3, title: 'Key Monastery & Kibber', description: 'Visit Key Monastery. Explore Kibber village. Evening stargazing session.' },
      { day: 4, title: 'Komic & Langza', description: 'Visit world\'s highest post office at Hikkim. Fossil hunting at Langza. Night sky photography.' },
      { day: 5, title: 'Chandratal Lake', description: 'Drive to Chandratal (Moon Lake). Camp under the stars. Premium stargazing night.' },
      { day: 6, title: 'Chandratal to Manali', description: 'Drive via Rohtang Pass. Arrive in Manali. Farewell dinner.' },
      { day: 7, title: 'Departure', description: 'Morning at leisure. Departure from Manali.' },
    ],
    inclusions: ['Accommodation (hotels + camping)', 'All meals', 'Transport in tempo traveller', 'Stargazing equipment', 'Professional astronomer guide', 'Camping gear'],
    exclusions: ['Personal camera equipment', 'Extra snacks/drinks', 'Travel insurance', 'Tips'],
    gallery: [
      'https://images.unsplash.com/photo-1585516482738-c55cf93da393?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&h=400&fit=crop',
    ],
  },
  {
    slug: 'amritsar-dalhousie-shimla-kasol-manali',
    name: 'Amritsar – Dalhousie – Shimla – Kasol – Manali',
    destination: 'North India',
    type: 'cultural',
    duration: 'TBD',
    price: null,
    seatsAvailable: 20,
    heroImage: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&h=500&fit=crop',
    shortDescription: 'Experience the ultimate North Indian odyssey — from the Golden Temple to the snow-capped majesty of Manali.',
    isFeatured: false,
    isPilgrimage: false,
    departureDate: null,
    fullDescription: `Experience the ultimate North Indian odyssey with our meticulously crafted itinerary! Begin your journey in the spiritual heart of Amritsar, witnessing the golden glow of the Golden Temple and the patriotic fervor of the Wagah Border. Retreat to the colonial elegance of Dalhousie and the "Mini Switzerland" of Khajjiar, before ascending to Shimla, the Queen of Hills, for a walk through history on the Mall Road. The adventure continues in the hippie haven of Kasol and the mystical Parvati Valley, concluding with the snow-capped majesty of Manali. From the ancient Hadimba Temple to the thrilling slopes of Solang Valley, this tour promises a perfect blend of divinity, heritage, and high-altitude thrills.`,
    itinerary: [],
    inclusions: ['Accommodation', 'Daily breakfast', 'Transport', 'Sightseeing as per itinerary'],
    exclusions: ['Flights', 'Lunch & dinner', 'Adventure activities', 'Personal expenses'],
    gallery: [
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&h=400&fit=crop',
    ],
  },
  {
    slug: 'kashmir-getaway',
    name: 'Kashmir Getaway',
    destination: 'Kashmir',
    type: 'leisure',
    duration: '5 Nights 6 Days',
    price: null,
    seatsAvailable: 20,
    heroImage: 'https://images.unsplash.com/photo-1597074866923-dc0589150458?w=800&h=500&fit=crop',
    shortDescription: 'Escape to the "Paradise on Earth" — Dal Lake, Gulmarg Gondola, Sonmarg meadows, and Pahalgam valleys.',
    isFeatured: true,
    isPilgrimage: false,
    departureDate: null,
    fullDescription: `5 Nights 6 Days. Escape to the "Paradise on Earth" with our enchanting Kashmir Getaway. Experience the timeless charm of Srinagar as you glide across Dal Lake in a traditional Shikara and stay in a luxury houseboat. Traverse the golden meadows of Sonmarg, witness the snow-capped grandeur of Gulmarg via the world's highest Gondola ride, and unwind by the gushing Lidder River in the serene valleys of Pahalgam. Whether it's wandering through royal Mughal Gardens or capturing memories in the cinematic Betaab Valley, this perfectly curated itinerary offers a soul-stirring blend of adventure and peace.`,
    itinerary: [
      { day: 1, title: 'Arrival in Srinagar', description: 'Airport pickup. Shikara ride on Dal Lake. Overnight in luxury houseboat.' },
      { day: 2, title: 'Gulmarg Excursion', description: 'Drive to Gulmarg. Gondola ride (Phase 1 & 2). Snow activities. Return to Srinagar.' },
      { day: 3, title: 'Sonmarg Day Trip', description: 'Drive to Sonmarg — "Meadow of Gold". Thajiwas Glacier trek. Return to Srinagar.' },
      { day: 4, title: 'Pahalgam', description: 'Drive to Pahalgam. Visit Betaab Valley, Aru Valley. River rafting optional.' },
      { day: 5, title: 'Srinagar Local', description: 'Mughal Gardens — Nishat, Shalimar, Chashme Shahi. Local market shopping.' },
      { day: 6, title: 'Departure', description: 'Morning at leisure. Airport drop. Departure.' },
    ],
    inclusions: ['Houseboat + hotel stays', 'Daily breakfast & dinner', 'All transfers', 'Shikara ride', 'Sightseeing'],
    exclusions: ['Airfare', 'Gondola tickets', 'Pony rides', 'Adventure activities', 'Personal expenses'],
    gallery: [
      'https://images.unsplash.com/photo-1597074866923-dc0589150458?w=600&h=400&fit=crop',
    ],
  },
  {
    slug: 'udaipur-mount-abu',
    name: 'Udaipur – Mount Abu',
    destination: 'Rajasthan',
    type: 'leisure',
    duration: '4 Nights 5 Days',
    price: null,
    seatsAvailable: 20,
    heroImage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&h=500&fit=crop',
    shortDescription: 'Royal grandeur meets misty hill-station charm — City Palace, Lake Pichola, and Dilwara Temples.',
    isFeatured: false,
    isPilgrimage: false,
    departureDate: null,
    fullDescription: `4 Nights 5 Days. Experience the perfect blend of royal grandeur and misty hill-station charm with our Udaipur and Mount Abu getaway. Start your journey in the "City of Lakes," where the shimmering waters of Lake Pichola and the architectural marvels of the City Palace transport you to an era of princely elegance. Then, escape to the cool heights of Mount Abu, Rajasthan's only hill station, to marvel at the intricate marble carvings of the Dilwara Temples and enjoy a sunset boat ride on Nakki Lake.`,
    itinerary: [
      { day: 1, title: 'Arrival in Udaipur', description: 'Arrive in Udaipur. Check-in. Evening boat ride on Lake Pichola.' },
      { day: 2, title: 'Udaipur Sightseeing', description: 'City Palace, Jagdish Temple, Saheliyon Ki Bari. Evening cultural show.' },
      { day: 3, title: 'Udaipur to Mount Abu', description: 'Drive to Mount Abu. Visit Nakki Lake. Sunset point.' },
      { day: 4, title: 'Mount Abu Exploration', description: 'Dilwara Temples, Guru Shikhar (highest point in Rajasthan), Toad Rock.' },
      { day: 5, title: 'Departure', description: 'Morning at leisure. Drive back or departure.' },
    ],
    inclusions: ['Hotel stays', 'Daily breakfast', 'AC transport', 'Sightseeing', 'Boat ride'],
    exclusions: ['Flights/train', 'Lunch & dinner', 'Entry fees', 'Personal expenses'],
    gallery: [
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600&h=400&fit=crop',
    ],
  },
  {
    slug: 'char-dham-yatra',
    name: 'Char Dham Yatra',
    destination: 'Uttarakhand',
    type: 'pilgrimage',
    duration: '10 Nights 11 Days',
    price: null,
    seatsAvailable: 25,
    heroImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&h=500&fit=crop',
    shortDescription: 'The ultimate spiritual odyssey — Yamunotri, Gangotri, Kedarnath, and Badrinath in 11 divine days.',
    isFeatured: true,
    isPilgrimage: true,
    departureDate: null,
    fullDescription: `10 Nights 11 Days. Embark on the ultimate spiritual odyssey with our 10-Night / 11-Day Char Dham Yatra, a perfectly paced journey through the heart of the Himalayas. Over eleven divine days, you will seek blessings at the sacred shrines of Yamunotri, Gangotri, Kedarnath, and Badrinath, while traversing the stunning landscapes of Uttarakhand. From the soul-stirring Ganga Aarti in Haridwar to the serene heights of the "Last Indian Village," Mana, this package offers a seamless blend of comfortable stays, expert-led mountain travel, and ample time for reflection.`,
    itinerary: [
      { day: 1, title: 'Arrival in Haridwar', description: 'Arrive in Haridwar. Ganga Aarti at Har Ki Pauri. Overnight stay.' },
      { day: 2, title: 'Haridwar to Barkot', description: 'Drive to Barkot (Yamunotri base). Scenic route via Mussoorie.' },
      { day: 3, title: 'Yamunotri', description: 'Trek to Yamunotri temple (6 km). Hot springs. Return to Barkot.' },
      { day: 4, title: 'Barkot to Uttarkashi', description: 'Drive to Uttarkashi. Visit Vishwanath Temple.' },
      { day: 5, title: 'Gangotri', description: 'Drive to Gangotri. Darshan at Gangotri Temple. Return to Uttarkashi.' },
      { day: 6, title: 'Uttarkashi to Guptkashi', description: 'Scenic drive to Guptkashi. Evening at leisure.' },
      { day: 7, title: 'Kedarnath', description: 'Drive to Gaurikund. Trek to Kedarnath (16 km). Evening aarti.' },
      { day: 8, title: 'Kedarnath to Guptkashi', description: 'Morning darshan. Trek back. Drive to Guptkashi/Pipalkoti.' },
      { day: 9, title: 'Badrinath', description: 'Drive to Badrinath. Darshan. Visit Mana Village — "Last Indian Village".' },
      { day: 10, title: 'Badrinath to Rudraprayag', description: 'Morning prayers. Drive to Rudraprayag via scenic route.' },
      { day: 11, title: 'Departure', description: 'Drive to Haridwar. Departure with divine blessings.' },
    ],
    inclusions: ['Accommodation throughout', 'All meals', 'Transport', 'Trek guides', 'VIP darshan assistance', 'First aid'],
    exclusions: ['Helicopter rides', 'Pony/palki charges', 'Personal expenses', 'Travel insurance', 'Any item not mentioned'],
    gallery: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&h=400&fit=crop',
    ],
  },
  {
    slug: 'manali-kullu-kasol',
    name: 'Manali – Kullu – Kasol',
    destination: 'Himachal Pradesh',
    type: 'adventure',
    duration: '5 Nights 6 Days',
    price: 7999,
    seatsAvailable: 25,
    heroImage: 'https://images.unsplash.com/photo-1585516482738-c55cf93da393?w=800&h=500&fit=crop',
    shortDescription: 'Snow-capped mountains, river adventures, and the bohemian charm of Kasol — the perfect Himalayan escape.',
    isFeatured: false,
    isPilgrimage: false,
    departureDate: '2026-05-01',
    fullDescription: `5 Nights 6 Days. Experience the magic of Himachal Pradesh with our Manali-Kullu-Kasol adventure package. From the majestic Solang Valley and ancient Hadimba Temple in Manali to the rafting thrills of Kullu and the laid-back bohemian vibes of Kasol in the Parvati Valley, this trip has it all. Trek through pine forests, camp by riverside, and immerse yourself in the stunning mountain landscapes that make Himachal Pradesh a traveller's paradise.`,
    itinerary: [
      { day: 1, title: 'Arrival in Manali', description: 'Arrive in Manali. Visit Mall Road and Hadimba Temple. Check-in.' },
      { day: 2, title: 'Solang Valley', description: 'Day trip to Solang Valley. Adventure activities — paragliding, zorbing. Evening at leisure.' },
      { day: 3, title: 'Manali to Kullu', description: 'Drive to Kullu. White water river rafting on Beas River. Visit Kullu Shawl factories.' },
      { day: 4, title: 'Kullu to Kasol', description: 'Drive to Kasol via Bhuntar. Explore Kasol village. Riverside camping.' },
      { day: 5, title: 'Kasol Exploration', description: 'Trek to Kheerganga or Tosh. Explore Parvati Valley cafes. Bonfire night.' },
      { day: 6, title: 'Departure', description: 'Morning at Kasol. Drive back to Manali/Chandigarh. Departure.' },
    ],
    inclusions: ['Accommodation', 'Daily breakfast', 'Transport', 'River rafting (1 session)', 'Camping gear'],
    exclusions: ['Adventure activity charges', 'Lunch & dinner', 'Personal expenses', 'Travel insurance'],
    gallery: [
      'https://images.unsplash.com/photo-1585516482738-c55cf93da393?w=600&h=400&fit=crop',
    ],
  },
  {
    slug: 'tirthan-jibhi',
    name: 'Tirthan Jibhi',
    destination: 'Himachal Pradesh',
    type: 'leisure',
    duration: 'TBD',
    price: 6500,
    seatsAvailable: 25,
    heroImage: 'https://images.unsplash.com/photo-1585516482738-c55cf93da393?w=800&h=500&fit=crop',
    shortDescription: 'Escape to the untouched beauty of Tirthan Valley and Jibhi — Himachal\'s best-kept secret.',
    isFeatured: false,
    isPilgrimage: false,
    departureDate: '2026-05-01',
    fullDescription: `Discover the hidden gems of Himachal Pradesh in the pristine Tirthan Valley and the charming village of Jibhi. Far from the tourist crowds, these destinations offer untouched natural beauty, crystal-clear rivers, dense forests, and cozy homestays. Whether you're trekking through the Great Himalayan National Park, fishing in the Tirthan River, or simply unwinding by a bonfire in Jibhi, this trip promises the perfect digital detox amidst nature's finest canvas.`,
    itinerary: [
      { day: 1, title: 'Arrival in Aut/Jibhi', description: 'Arrive at Aut tunnel. Drive to Jibhi. Check-in at riverside homestay.' },
      { day: 2, title: 'Jibhi Exploration', description: 'Visit Jibhi Waterfall, Jibhi Fort. Trek to Serolsar Lake. Evening bonfire.' },
      { day: 3, title: 'Tirthan Valley', description: 'Drive to Tirthan Valley. Trout fishing. Visit Great Himalayan National Park entrance.' },
      { day: 4, title: 'Departure', description: 'Morning at leisure. Departure with memories of untouched Himachal.' },
    ],
    inclusions: ['Homestay accommodation', 'Meals', 'Local transport', 'Bonfire'],
    exclusions: ['Travel to Aut', 'Fishing permits', 'Trekking gear', 'Personal expenses'],
    gallery: [
      'https://images.unsplash.com/photo-1585516482738-c55cf93da393?w=600&h=400&fit=crop',
    ],
  },
]

export function getFeaturedTours(): TourPackage[] {
  return tourPackages.filter((t) => t.isFeatured)
}

export function getPilgrimageTours(): TourPackage[] {
  return tourPackages.filter((t) => t.isPilgrimage)
}

export function getTourBySlug(slug: string): TourPackage | undefined {
  return tourPackages.find((t) => t.slug === slug)
}

export function getToursByDestination(destination: string): TourPackage[] {
  return tourPackages.filter((t) => t.destination.toLowerCase() === destination.toLowerCase())
}

export function getUniqueDestinations(): string[] {
  return [...new Set(tourPackages.map((t) => t.destination))]
}

export function getUniqueTypes(): string[] {
  return [...new Set(tourPackages.map((t) => t.type))]
}
