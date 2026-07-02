# Portfolioo

A premium personal portfolio built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and modern component design.

## Features

- Modern dark UI with glassmorphism and soft gradients
- Responsive layout for mobile, tablet, and desktop
- Accessible components and keyboard-friendly interactions
- Animated scroll progress, back-to-top button, command palette, and reveal effects
- Searchable project gallery and filterable project cards
- SEO-friendly metadata, custom 404 page, and production-ready structure
- Static `robots.txt` and `sitemap.xml`

## Project Structure

- `app/` — Next.js App Router pages, layouts, and global styles
- `components/` — Reusable UI sections and interactive elements
- `lib/` — Static portfolio data and helper utilities
- `public/` — Static assets, robots.txt, sitemap.xml

## Setup

1. Install dependencies

```bash
npm install
```

2. Run development server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

4. Start production server

```bash
npm start
```

## Deployment

This portfolio is ready to deploy on Vercel, Netlify, or any Node-compatible hosting provider.

- On Vercel, connect the repository and deploy using the default Next.js settings.
- Ensure `NODE_ENV=production` and build output is generated with `npm run build`.

## SEO and Platform Notes

- Metadata and Open Graph configured in `app/layout.tsx`
- `public/robots.txt` and `public/sitemap.xml` are included for search engine indexing
- Smooth scroll, fast animations, and lightweight assets for strong performance

## Customize

- Replace placeholder content in `lib/data.ts` with your personal information, projects, and contact links.
- Update the `app/layout.tsx` metadata to reflect your personal brand and deployment URL.
- Add actual resume PDF to `public/resume.pdf` and update the download link if needed.
