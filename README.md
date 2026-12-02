# digitalcasa — Studio Website

The website for **Digital Casa**, my freelance web studio. "Casa" means *home* in Portuguese, and the whole site is built around that idea: a digital home for your business, where whoever arrives understands straight away what you do and where to go next.

I designed and built it end to end, from brand concept and copy to code and deployment.

**Live site:** [www.digitalcasa.pt](https://www.digitalcasa.pt)

<img width="1510" height="766" alt="Captura de ecrã 2026-11-15, às 18 12 44" src="https://github.com/user-attachments/assets/55017d82-5226-4bdf-95f2-d3785cfb6719" />

---

## Highlights

- **Concept-driven structure:** sections are presented as rooms of a house, and services as doors into each way of working together
- **Custom design system** built on Tailwind CSS v4's `@theme` directive: brand colours, typography and reusable UI primitives
- **Projects showcase** with category filtering and live demos
- **Contact form** with a Next.js API route and email delivery through Resend
- **SEO from day one:** metadata, Open Graph and Twitter cards, generated sitemap
- **Performance:** optimised images (WebP/AVIF) with a fallback image component
- Custom 404 and error boundary pages
- Fully responsive

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| Email | Resend |
| Icons | Lucide React |
| Hosting | Vercel |

## Design system

Colours are defined as theme tokens in `src/app/globals.css`:

| Token | Value |
|---|---|
| Primary (burgundy) | `#8b3a52` |
| Secondary (mauve) | `#b07a8a` |
| Black | `#161c1a` |
| Off-white | `#f8f8f8` |
| Background (warm beige) | `#f4f1ed` |
| Surface (soft beige) | `#ebe6df` |

Typography: **Cabinet Grotesk** (logo), **Plus Jakarta Sans** (headings) and **DM Sans** (body).

## Project structure

```
src/
├── app/
│   ├── api/contact/     # Contact form API route
│   ├── layout.tsx       # Root layout and metadata
│   ├── page.tsx         # Home page
│   ├── sitemap.ts       # Sitemap generation
│   ├── error.tsx        # Error boundary
│   ├── not-found.tsx    # 404 page
│   └── globals.css      # Tailwind theme and global styles
├── components/
│   ├── core/            # Reusable UI primitives
│   ├── hero/            # Hero section and background animation
│   ├── projects/        # Projects showcase with category filter
│   ├── services/        # Services section
│   ├── references/      # Testimonials carousel
│   └── ...              # About, skills, contact, header, footer
└── utils/
    └── data/            # Static content (projects, references)
```

## Running locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

The contact form needs a `.env.local` file:

```env
RESEND_API_KEY=your_resend_api_key
NEXT_PUBLIC_CONTACT_EMAIL=your_email@example.com
NEXT_PUBLIC_CONTACT_LOCATION=Your Location
NEXT_PUBLIC_GITHUB_URL=https://github.com/yourusername
NEXT_PUBLIC_LINKEDIN_URL=https://linkedin.com/in/yourusername
```

| Script | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint |

## License

© 2026 Matilde da Costa. All rights reserved.

This repository is shared publicly for portfolio purposes only. The code, design and content may not be copied, reused or distributed without permission.
