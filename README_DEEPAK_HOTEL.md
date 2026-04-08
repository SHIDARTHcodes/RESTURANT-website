# Deepak Hotel Website

A premium hotel website for **Deepak Hotel** located in Kaphlikhan Town, Uttarakhand.

## Features

- 🏨 Premium luxury hotel design
- 📍 Location: Kaphlikhan Town, Uttarakhand
- 🛏️ Room showcase (Deluxe, Executive Suite, Presidential Suite)
- ✨ World-class amenities section
- 📞 Contact form and information
- 📱 Fully responsive design
- 🎨 Modern amber/brown color scheme

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install --legacy-peer-deps
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Adding Your Images

Replace the placeholder SVG images in `/public/images/` with your actual hotel photos:

- `hero.svg` → Main hero banner image (1920x1080 recommended)
- `hotel-exterior.svg` → Hotel exterior photo (800x600 recommended)
- `deluxe-room.svg` → Deluxe room photo (800x600 recommended)
- `executive-suite.svg` → Executive suite photo (800x600 recommended)
- `presidential-suite.svg` → Presidential suite photo (800x600 recommended)

You can use `.jpg`, `.png`, `.webp`, or `.svg` formats.

### Updating Contact Information

Edit the contact details in `/app/page.tsx`:
- Phone number
- Email address
- Social media links

### Updating Pricing

Modify room prices in the Rooms section of `/app/page.tsx`.

## Project Structure

```
/workspace
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Main homepage
├── public/
│   └── images/          # Hotel images
├── tailwind.config.ts   # Tailwind configuration
└── next.config.js       # Next.js configuration
```

## License

© 2024 Deepak Hotel. All rights reserved.
