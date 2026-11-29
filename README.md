# DUM & FLAME — Slow Cooked. Deeply Loved.

Cinematic Indian restaurant web experience built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, **GSAP + ScrollTrigger**, **Lenis**, **React Hook Form + Zod**, and an **Express.js** reservation backend.

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| UI | React 18, TypeScript 5 |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3, PostCSS, Autoprefixer |
| Animation & scrolling | GSAP + ScrollTrigger, Lenis |
| Forms & validation | React Hook Form, Zod |
| Icons | Lucide React |
| Backend API | Node.js, Express 4, Helmet, CORS |
| Data storage | JSON file store |

## 1. Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables
cp .env.example .env

# 3. Run both Vite frontend (port 5173) and Express API (port 4000)
npm run dev:all
```

- Frontend: `http://localhost:5173`
- Reservation API: `http://localhost:4000`

## 2. Project Structure

```
dum-and-flame/
├── public/assets/images/       # Food & interior photography
├── server/
│   ├── index.js                # Express.js reservation API
│   └── data/reservations.json  # Auto-created booking store
├── src/
│   ├── config/                 # Centralized configuration
│   │   ├── restaurant.config.ts
│   │   ├── navigation.config.ts
│   │   ├── dishes.config.ts
│   │   ├── menu.config.ts
│   │   ├── craft.config.ts
│   │   ├── testimonials.config.ts
│   │   ├── animations.config.ts
│   │   └── assets.manifest.json
│   ├── components/             # Reusable section & UI components
│   ├── hooks/                  # Reduced-motion & utility hooks
│   ├── App.tsx                 # Lenis + GSAP ScrollTrigger orchestration
│   └── index.css               # Design tokens & fluid clamp() typography
├── MEDIA_PROMPTS.md            # Video & 9:16 mobile asset generation prompts
└── .env.example
```

## 3. Centralized Configuration

Before deploying to production, update the following files with verified restaurant details:
- `src/config/restaurant.config.ts`: Address, opening hours, phone, WhatsApp number, email, Instagram handle.
- `src/config/dishes.config.ts` & `src/config/menu.config.ts`: Dishes, ₹ prices, verified allergen notes.
- `src/config/testimonials.config.ts`: Replace labeled sample reviews with verified guest reviews.

## 4. Reservation API Documentation

Base URL: `http://localhost:4000`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/availability?date=YYYY-MM-DD` | Returns remaining seats per time slot |
| `POST` | `/api/reservations` | Validates & creates booking, prevents overbooking, returns `DF-XXXXXX` reference |
| `GET` | `/api/reservations/:reference` | Fetches booking details by reference |
| `DELETE` | `/api/reservations/:reference` | Cancels booking by reference |

## 5. Responsive & Accessibility Testing Checklist

- **Desktop (1440px+)**: Pinned Canvas handi opening, 8 signature dish scenes with vertical navigator, pinned horizontal 5-stage craft timeline, sticky menu hover preview.
- **Tablet & Mobile (<1024px)**: Vertical craft cards, tappable expandable menu rows, fullscreen editorial mobile navigation, sticky Book a Table CTA.
- **Accessibility**: Semantic landmarks, keyboard-focusable controls, Escape-to-close modals, `aria-live` preloader, `prefers-reduced-motion` fallback.

## 6. Production Deployment

```bash
npm run build
```
Serve `dist/` via Vercel, Netlify, or Nginx, and deploy `server/index.js` on Render, Railway, or a Node.js process manager (`pm2`). For high-concurrency production, swap the JSON store in `server/index.js` for PostgreSQL or MongoDB using `DATABASE_URL` / `MONGODB_URI` in `.env`.
