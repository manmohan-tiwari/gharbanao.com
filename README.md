# GharBanao.com — Modern Next.js Tech Stack

Unified Indian residential construction, modular interiors, custom fabrication, and central cooling platform with single-point-of-contact coordination.

## 🚀 Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS + PostCSS + Autoprefixer
- **Icons:** Lucide React
- **Typography:** Google Fonts (`Outfit` for architectural headlines, `Plus Jakarta Sans` for body)
- **Mobile First:** Responsive CSS scroll-snap horizontal carousels, mobile bottom-sheet drawers, and sticky 1-hand mobile bottom action bar.

## 📱 Mobile-First Features
- **Sticky Mobile Bottom Bar:** Instant Call to Project Coordinator (`tel:+919826011234`), WhatsApp Chat, Quick Explore, and live Project Scope Basket pill.
- **Touch Swipe Horizontal Carousels:** Smooth sliding for both Civil Structure and Interior & Finishing sections.
- **Bottom-Sheet Drawers:** Category specification details and project scope basket open as native mobile bottom-sheets on phones and centered modals on desktop.
- **Performance:** Prerendered static pages (SSG) with fast load times (~30 kB route size).

## 🛠️ Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# Open http://localhost:3000

# Build production bundle
npm run build

# Start production server
npm start
```

## 📂 Project Architecture
```
├── src/
│   ├── app/
│   │   ├── globals.css         # Tailwind & custom scrollbar styles
│   │   ├── layout.tsx          # HTML root, Google Fonts & viewport config
│   │   └── page.tsx            # Main application orchestrator
│   ├── components/
│   │   ├── Header.tsx          # Responsive navigation & location selector
│   │   ├── Hero.tsx            # Headline, 4 actions & horizontal carousel
│   │   ├── ValueStrip.tsx      # 3 Core value pillars
│   │   ├── CategoryCard.tsx    # Visual-first card with spec chips
│   │   ├── CategoryCarousel.tsx# Moving horizontal carousel (drag + auto-glide)
│   │   ├── CategoriesSection.tsx# Civil & Interior pillars with live search
│   │   ├── WorkflowSection.tsx # 6-Step enquiry to handover process
│   │   ├── RequestForm.tsx     # Multi-item enquiry form with file upload
│   │   ├── TrackingSection.tsx # Live customer tracking with milestone breakdown
│   │   ├── TeamDashboard.tsx   # Internal team matching & proposal engine
│   │   ├── CategoryModal.tsx   # Responsive bottom sheet / modal
│   │   ├── BasketDrawer.tsx    # Slide-out project scope drawer
│   │   ├── MobileBottomNav.tsx # Mobile phone bottom action bar
│   │   └── Footer.tsx          # Indian city coverage & credentials
│   └── data/
│       └── categories.ts       # 40+ categories, locations, and 47 verified images
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```
