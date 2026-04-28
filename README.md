# आरंभ अभ्यासिका — Premium Study Library

Ultra-premium responsive landing page for a study library in Balaji Nagar, Pune.
Built with React + Vite + Tailwind CSS + Lucide Icons + Lovable Cloud (Supabase) for the real review system.

## ✨ Features

- **Premium hero** with cinematic background, floating feature cards
- **Animated trust counters** (100+ students, etc.)
- **About / Facilities / Pricing / Gallery / Why Us** sections
- **Real student review system** (live, real-time, no fake data) — backed by Supabase
- **Inquiry form** with zod validation → opens WhatsApp with prefilled message
- **Embedded Google Map** + directions
- **FAQ** accordion
- **Sticky WhatsApp button**, glass navbar, scroll-reveal animations
- **SEO**: meta tags, OpenGraph, JSON-LD LocalBusiness schema
- **Fully responsive**, mobile-first

## 🛠 Tech Stack

- React 18 + TypeScript
- Vite 5
- Tailwind CSS v3 (with custom navy + gold design system)
- shadcn/ui components
- Lucide React icons
- Supabase (reviews + storage + realtime)
- React Router DOM
- React Query
- Zod (form validation)

## 📁 Folder Structure

```
.
├── public/                    # Static assets (favicon, robots.txt, placeholder)
├── src/
│   ├── assets/                # Hero & gallery images
│   ├── components/
│   │   ├── library/           # All landing-page sections
│   │   │   ├── Navbar.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── TrustBar.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Facilities.tsx
│   │   │   ├── Pricing.tsx
│   │   │   ├── Gallery.tsx
│   │   │   ├── WhyUs.tsx
│   │   │   ├── Reviews.tsx       # Real review system (Supabase)
│   │   │   ├── InquiryForm.tsx
│   │   │   ├── Location.tsx
│   │   │   ├── FAQ.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── WhatsAppFloat.tsx
│   │   └── ui/                # shadcn primitives
│   ├── hooks/
│   ├── integrations/supabase/ # Auto-generated Supabase client + types
│   ├── lib/
│   ├── pages/
│   │   ├── Index.tsx          # Main landing page
│   │   └── NotFound.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css              # Design system tokens
├── supabase/
│   ├── config.toml
│   └── migrations/            # Reviews table + storage bucket
├── index.html                 # SEO meta tags, JSON-LD
├── tailwind.config.ts
├── vite.config.ts
├── package.json
└── README.md
```

## 🚀 Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Create .env file in project root with your Supabase credentials:
#    VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
#    VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_ANON_KEY
#    VITE_SUPABASE_PROJECT_ID=YOUR_PROJECT_ID

# 3. Run dev server
npm run dev

# 4. Build for production
npm run build
```

The current `.env` already includes the connected Lovable Cloud (Supabase) project keys.

## 🗄 Database Setup (if starting from scratch)

The `supabase/migrations/` folder contains the SQL needed to create:
- `reviews` table (with rating validation trigger)
- `user_roles` table + `has_role()` function (admin pattern)
- `review-photos` storage bucket
- RLS policies (public can submit + view approved; admins can moderate)
- Realtime enabled on `reviews`

Apply via Supabase CLI:
```bash
supabase link --project-ref YOUR_REF
supabase db push
```

## 🌐 Deploying to Vercel

**Option 1 — Vercel Dashboard (recommended):**
1. Push this repo to GitHub
2. Go to https://vercel.com/new
3. Import the repo
4. Framework Preset: **Vite** (auto-detected)
5. Build command: `npm run build`
6. Output directory: `dist`
7. Add environment variables (from your `.env`):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
   - `VITE_SUPABASE_PROJECT_ID`
8. Click **Deploy**

**Option 2 — Vercel CLI:**
```bash
npm i -g vercel
vercel
vercel --prod
```

**SPA routing:** A `vercel.json` is included that rewrites all routes to `index.html` so React Router deep links work on refresh.

## 📞 Business Info (already wired in)

- **Phone / WhatsApp:** 7020667423
- **Address:** 114, Maharashtra State Highway, Panchod, Balaji Nagar, Pune 411043
- **Hours:** 7:00 AM – 10:30 PM, daily
- **Pricing:** ₹1000/month (open seat) · ₹1100/month (fixed seat)

## 📝 License

Built with care for आरंभ अभ्यासिका.
