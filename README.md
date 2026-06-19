# Kudratt Escapes — Official Website 🏔️

A modern, high-performance travel and pilgrimage website built for **Kudratt Escapes**. Featuring a stunning "Glassmorphism & Liquid Glass" design system, seamless animations, and a fully integrated modern web stack.

![Kudratt Escapes](https://images.unsplash.com/photo-1585516482738-c55cf93da393?w=1200&h=400&fit=crop)

---

## 🚀 Tech Stack

- **Framework:** [Next.js 14/15](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Form Validation:** React Hook Form + Zod
- **Icons:** Lucide React + Custom SVGs
- **Headless CMS:** [Sanity.io](https://www.sanity.io/) (For Tour Packages & Blog)
- **Database:** [Supabase](https://supabase.com/) (For Booking Inquiries & Newsletter)
- **Email Delivery:** [Resend](https://resend.com/)

---

## 🎨 Design System: Glassmorphism

The site is built strictly on a **Glassmorphism / Liquid Glass** aesthetic:
- **Core Theme:** Deep navy base (`#0F172A`) with vibrant floating orbs.
- **Glass Elements:** Heavy use of `backdrop-blur-xl`, `bg-white/[0.06]`, and `border-white/10`.
- **Accents:** Electric Blue (`#3B82F6`), Teal (`#14B8A6`), and deep Purple (`#8B5CF6`).
- **Typography:** 'Inter' for body text, 'Outfit' for display headings.
- **Motion:** Respects `prefers-reduced-motion` with smooth viewport-triggered enter animations.

---

## 📁 Project Structure

```text
kudratt-escapes/
├── app/                  # Next.js App Router Pages & API routes
│   ├── api/              # API Endpoints (booking, newsletter)
│   ├── tours/            # Tour listing and detail pages
│   ├── about/            # About Us page
│   ├── blog/             # Blog listing and post detail
│   └── contact/          # Contact form and info
├── components/           # React Components
│   ├── layout/           # Navbar, Footer, BookingModal, WhatsAppButton
│   ├── sections/         # Homepage sections (Hero, Testimonials, etc.)
│   └── ui/               # Reusable UI (GlassCard, GlassButton, TourCard)
├── lib/                  # Utilities and Seed Data
│   ├── tourData.ts       # Local fallback data for Tours & Destinations
│   └── sanity.ts         # CMS configuration
└── sanity/               # Sanity CMS Schema definitions
```

---

## ⚙️ Environment Variables

Create a `.env.local` file in the root directory and add the following keys. 
*(Note: API routes have graceful fallbacks to `console.log` if these keys are missing during development).*

```env
# SANITY CMS
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production

# SUPABASE (Database)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# RESEND (Emails)
RESEND_API_KEY=your_resend_api_key

# GOOGLE MAPS
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

---

## 💻 Getting Started

To run the project locally on your machine:

1. **Clone the repository and navigate to the project directory:**
   ```bash
   cd kudratt-escapes
   ```
   *(Make sure you are inside the `kudratt-escapes` folder where the `package.json` is located)*

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **View the application:**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ✨ Core Features

- **Dynamic Tour Filtering:** Users can filter tours by Destination, Type, and Price Range on the `/tours` page.
- **Global Booking Modal:** A persistent "Book Now" flow accessible from anywhere on the site.
- **WhatsApp Integration:** Floating quick-chat button for immediate customer support.
- **Automated Sitemaps:** Configured with `next-sitemap` for optimal SEO.
- **Graceful Degradation:** Forms will log data to the browser console if external API keys (Supabase/Resend) are not yet configured.

---

## 🛠️ Deployment

This project is optimized for deployment on **Vercel**. 
When deploying, make sure to:
1. Set the **Framework Preset** to Next.js.
2. Add all the Environment Variables listed above in your Vercel project settings.
3. Configure your custom domain (`kudrattescapes.com`).

---

*Designed and developed by the Antigravity Agentic AI Assistant.*
