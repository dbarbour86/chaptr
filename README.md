# chaptr.

Share the books that shaped you. A premium, minimalist page to curate and share your reading recommendations, inspired by Carrd, Readwise, and Apple.

---

## 🎨 Visual Identity & Design System

Chaptr is styled around **"The Curator's Sanctuary"** creative guide:
- **Quiet Authority Layouts**: High whitespace, thin borders (`border-border-light/60` / `border-neutral-850/80`), and light translucent backdrops.
- **Tonal Color Palette**: Off-white paper background (`#FAF9F6`) in light mode, deep carbon charcoal (`#0A0A0A`) in dark mode, and a signature Forest Sage Green (`#2B543A`) for accent details and logo periods.
- **Premium Typographic Contrast**: Serif headers (Playfair Display) paired with clean, readable sans-serif body copy (Inter).
- **Tactile Details**: Real book covers are styled with left-spine shadows, paper noise filters, and linen creases to feel like actual physical hardcovers sitting on a shelf.
- **Responsive Navigation**: Adaptive desktop fixed sidebars alongside a polished bottom glass navigation bar on mobile viewports.

---

## 🛠️ Technology Stack & Architecture

- **Framework**: Next.js 16 (App Router) with React 19 and TypeScript.
- **Styling**: Tailwind CSS v4 custom theme tokens.
- **Database**: Supabase client connection with clean data services mapping PostgreSQL schemas to frontend interfaces.
- **Fallback Resilience**: If database environment keys are not configured, Chaptr seamlessly falls back to local storage and Bert Kreischer's seeded comedian profile, ensuring zero crashes.

---

## 🚀 Getting Started

### 1. Clone & Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` into a local configuration file:
```bash
cp .env.example .env.local
```
Add your Supabase project credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 3. Initialize Database Tables
Navigate to your Supabase dashboard, open the **SQL Editor**, paste the queries inside `/supabase/schema.sql`, and click **Run**. This establishes:
*   `profiles` & `books` tables (cascade deletes, indexing, and timestamp triggers).
*   Seeded profile and books for `username: bert` (Bert Kreischer).

### 4. Run Development Server
```bash
npm run dev
```
Explore the local routes:
*   **Landing / Explore**: `http://localhost:3000`
*   **Seeded Profile**: `http://localhost:3000/bert`
*   **Admin Dashboard**: `http://localhost:3000/dashboard`
*   **Design System Showcase**: `http://localhost:3000/design-system`

---

## 📐 Component Library & Showcase

Visit `/design-system` to preview our interactive catalog of design tokens:
- Typography scale displays
- Color palette swatches & accent tonal ramps
- Spacing indicators
- Tactile shadows and elevation lifts
- Correct/incorrect logo branding usage
- Reusable UI elements (`Avatar`, `Badge`, `Card`, `Divider`, `EmptyState`, `Input`, `SectionHeader`, `Skeleton`, `Icon`)

---

## 📦 Production Deployment

Deploy the project directly to **Vercel** with a single click. Add the environment variables `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in your Vercel project settings. Vercel will compile and optimize static page builds dynamically.
