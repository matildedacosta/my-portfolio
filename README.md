# Matilde da Costa - Portfolio Website

A modern, responsive portfolio website showcasing my work as a freelance frontend developer. Built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4.

**Design:** Designed by Matilde da Costa using Figma

**Note:** This is a private portfolio project and is not open source.

## 🚀 Live Site

Visit the live portfolio at: [matildedacosta.vercel.app](https://matildedacosta.vercel.app)

## 🛠️ Tech Stack

- **Framework:** Next.js 16.0.3 (App Router)
- **UI Library:** React 19.2.0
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
- Projects showcase with live demos
- Services and skills sections

## 🎨 Design System

The site uses a custom color palette defined in Tailwind CSS:

- **Dusty Rose:** Primary brand color (#D4A5A5, #C48B8B)
- **Deep Navy:** Text and headings (#1A2332, #2A3647)
- **Ivory & Soft Gray:** Backgrounds (#FAF7F0, #E8E4DC, #F5F3EE)
- **Sage Green:** Accent color (#9CAF88, #8A9B78)

Typography uses DM Sans for body text and Fraunces for headings.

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
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Home page
│   ├── error.tsx        # Error boundary
│   ├── not-found.tsx    # 404 page
│   └── globals.css      # Global styles with Tailwind
├── components/
│   ├── contact/         # Contact form component
│   ├── hero/            # Hero section
│   ├── nav/             # Navigation
│   ├── projects/        # Projects showcase
│   ├── services/        # Services section
│   └── skills/          # Skills section
└── utils/
    └── data/            # Static data (projects, services, etc.)
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🔒 Privacy During Testing

The site is currently configured to prevent search engine indexing:
- `robots.txt` set to `Disallow: /`
- Metadata robots tags set to `noindex, nofollow`

When ready to go public:
1. Update `robots.txt` to `Allow: /`
2. Update robots metadata in `layout.tsx` to `index: true, follow: true`
3. Uncomment sitemap in `robots.txt`

## 📄 License

This is a private portfolio project. All rights reserved.

## 📬 Contact

For inquiries, please use the contact form on the website or reach out directly at matildecosta.freelancing@gmail.com
