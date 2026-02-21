# Matilde da Costa - Portfolio Website

A modern, responsive portfolio website showcasing my work as a freelance frontend developer. Built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4.

**Note:** This is a private portfolio project and is not open source.

## 🚀 Live Site

Visit the live portfolio at: [matildedacosta.vercel.app](https://matildedacosta.vercel.app)

## 🛠️ Tech Stack

- **Framework:** Next.js 16.0.7 (App Router)
- **UI Library:** React 19.2.1
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4
- **Email Service:** Resend
- **Deployment:** Vercel
- **Icons:** Lucide React

## ✨ Features

- Responsive design optimized for all devices
- Custom design system with brand colors
- Contact form with email delivery via Resend
- SEO optimized with Open Graph and Twitter Cards
- Optimized images with WebP/AVIF support
- Custom 404 and error pages
- Projects showcase with live demos and category filtering
- Services, skills, references, and about sections

## 🎨 Design System

The site uses a custom color palette defined in `src/app/globals.css` via Tailwind CSS v4's `@theme` directive:

- **Primary:** Burgundy/Wine `#8b3a52`
- **Secondary:** Mauve `#b07a8a`
- **Black:** Near-black `#161c1a`
- **Off-white:** `#f8f8f8`
- **Background:** Warm beige `#f4f1ed`
- **Surface:** Soft beige `#ebe6df`

Typography uses three font families:
- **Cabinet Grotesk** — logo / brand mark
- **Plus Jakarta Sans** — headings
- **DM Sans** — body text

## 📦 Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file with the following variables:

```env
RESEND_API_KEY=your_resend_api_key
NEXT_PUBLIC_CONTACT_EMAIL=your_email@example.com
NEXT_PUBLIC_CONTACT_LOCATION=Your Location
NEXT_PUBLIC_GITHUB_URL=https://github.com/yourusername
NEXT_PUBLIC_LINKEDIN_URL=https://linkedin.com/in/yourusername
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📧 Contact Form Setup

The contact form uses [Resend](https://resend.com) for email delivery:

1. Create a free Resend account
2. Generate an API key
3. Add the API key to `.env.local`
4. Verify your email address in Resend dashboard (free tier can only send to verified emails)
5. When ready for production, add and verify your domain in Resend

## 🚀 Deployment

The site is deployed on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Environment Variables in Vercel

Make sure to add all environment variables from `.env.local` to your Vercel project settings.

## 📝 Project Structure

```
src/
├── app/
│   ├── api/contact/     # Contact form API route
│   ├── favicon/         # Favicon assets (multiple sizes)
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Home page
│   ├── sitemap.ts       # Sitemap generation
│   ├── error.tsx        # Error boundary
│   ├── not-found.tsx    # 404 page
│   └── globals.css      # Global styles with Tailwind theme
├── components/
│   ├── Image/           # ImageWithFallback component
│   ├── about/           # About section
│   ├── carousel/        # Carousel and ReferencesCarousel
│   ├── contact/         # Contact form component
│   ├── core/            # Reusable UI primitives (Select, etc.)
│   ├── footer/          # Footer
│   ├── header/          # Navigation header
│   ├── hero/            # Hero section and background animation
│   ├── projects/        # Projects showcase with category filter
│   ├── references/      # Testimonials / references section
│   ├── services/        # Services section
│   ├── skills/          # Skills section
│   └── text/            # TypewriterText and other text components
└── utils/
    └── data/            # Static data (projects.ts, references.ts)
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📄 License

This is a private portfolio project. All rights reserved.

## 📬 Contact

For inquiries, please use the contact form on the website or reach out directly at matildecosta.freelancing@gmail.com
