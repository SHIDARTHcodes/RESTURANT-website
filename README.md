# Premium Restaurant Website

This is a premium restaurant marketing website built with **Next.js 15**, **Tailwind CSS**, **Framer Motion**, and **next-themes**. It is optimized for high performance, responsive behavior, SEO readiness, and Vercel deployment.

## Features

- Immersive hero with cinematic background video and call-to-action buttons
- Dark/light mode toggle powered by `next-themes`
- Curated seasonal menu with categories, dietary badges, and pricing
- Animated reservation form wired for Formspree or EmailJS
- Masonry-style gallery and interactive contact section with Google Maps embed
- Mobile-first responsive layout, optimized images, and Framer Motion animations
- Metadata, OpenGraph, and structured data for SEO

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Configure environment**
   - Duplicate `env.example` to `.env.local`
   - Add your Formspree form ID (`NEXT_PUBLIC_FORMSPREE_ID`)
3. **Run locally**
   ```bash
   npm run dev
   ```
4. **Build & preview**
   ```bash
   npm run build && npm start
   ```

## Deployment

This project is ready for one-click deployment on [Vercel](https://vercel.com). Ensure environment variables are defined in your Vercel project settings (`NEXT_PUBLIC_FORMSPREE_ID`).

## Tech Stack

- Next.js 15 (App Router, TypeScript, Metadata API)
- Tailwind CSS 3.4
- Framer Motion 11
- next-themes
- Google Fonts (`Playfair Display`, `Inter`)

## License

MIT (c) 2025

