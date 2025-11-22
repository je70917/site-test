# Personal Portfolio Website

A modern, beautiful personal website built for a product designer. Features a clean light theme, smooth animations, and responsive design.

## Features

- 🎨 Modern, minimal design with light color theme
- ✨ Smooth animations with Framer Motion
- 📱 Fully responsive across all devices
- ⚡ Built with Next.js 14 and TypeScript
- 🎯 Optimized for performance
- 🔍 SEO-friendly

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Font:** Inter (Google Fonts)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Customization

### Update Personal Information

1. **Navigation & Footer:** Edit `components/Navigation.tsx` and `components/Footer.tsx` to update your name and social links
2. **Projects:** Modify `lib/projects.ts` to add your own projects
3. **About Page:** Update `app/about/page.tsx` with your experience, skills, and education
4. **Hero Section:** Edit `app/page.tsx` to customize the main headline

### Update Images

Replace the Unsplash placeholder images with your own:
- Project images in `lib/projects.ts`
- About page image in `app/about/page.tsx`
- Project detail images in `app/projects/[id]/page.tsx`

### Color Theme

Customize colors in `tailwind.config.ts`:
- `primary`: Main accent color
- `secondary`: Background accents
- `accent`: Secondary accent color

## Project Structure

```
├── app/
│   ├── about/          # About page
│   ├── projects/[id]/  # Individual project pages
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
├── components/
│   ├── Navigation.tsx  # Header navigation
│   ├── Footer.tsx      # Footer component
│   └── ProjectCard.tsx # Project card component
└── lib/
    └── projects.ts     # Project data
```

## License

MIT License - feel free to use this template for your own portfolio!
