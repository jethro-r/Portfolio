# Portfolio Website Implementation Plan

## Overview
Build a modern, professional portfolio website for Jethro Read using Next.js 15, React 19, Tailwind CSS, and TypeScript. Deploy via Docker + Traefik on the root domain `readj.dev`.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS v3
- **Animations**: Framer Motion
- **Language**: TypeScript
- **Deployment**: Docker + Traefik v3
- **Domain**: `readj.dev` (root domain)

## Project Structure

```
/home/jethro/docker-apps/projects/portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # Root layout with metadata
│   │   ├── page.tsx                   # Home page with all sections
│   │   └── globals.css                # Global styles & Tailwind imports
│   ├── components/
│   │   ├── sections/
│   │   │   ├── Hero.tsx               # Landing section with intro
│   │   │   ├── About.tsx              # Professional profile
│   │   │   ├── Skills.tsx             # Technical skills showcase
│   │   │   ├── Experience.tsx         # Work history timeline
│   │   │   ├── Projects.tsx           # GitHub projects showcase
│   │   │   └── Contact.tsx            # Contact info & social links
│   │   ├── ui/
│   │   │   ├── Button.tsx             # Reusable button component
│   │   │   ├── Card.tsx               # Card component for projects/experience
│   │   │   ├── SectionHeading.tsx     # Consistent section headers
│   │   │   └── SkillBadge.tsx         # Skill tag component
│   │   └── layout/
│   │       ├── Navigation.tsx         # Sticky nav with smooth scroll
│   │       └── Footer.tsx             # Footer with social links
│   ├── lib/
│   │   ├── data/
│   │   │   ├── experience.ts          # Work experience data
│   │   │   ├── projects.ts            # Projects data
│   │   │   ├── skills.ts              # Skills & technologies data
│   │   │   └── personal.ts            # Personal info & bio
│   │   └── utils.ts                   # Utility functions (cn, etc.)
│   └── types/
│       └── index.ts                   # TypeScript type definitions
├── public/
│   └── images/                        # Project screenshots, icons
├── .env.example                       # Environment variables template
├── .gitignore
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
├── Dockerfile                         # Multi-stage build
├── docker-compose.yml                 # Traefik integration
└── .dockerignore
```

## Commands

### Development
```bash
npm run dev     # Start development server
npm run build   # Build for production
npm run start   # Start production server
npm run lint    # Run ESLint
```

### Docker Deployment
```bash
docker compose up --build -d    # Build and start container
docker compose down             # Stop container
docker compose logs -f          # View logs
```

## Traefik Integration
- Domain: `readj.dev` (root domain)
- Network: `proxy` (external)
- Entrypoint: `web` (port 80)
- Cloudflare handles SSL termination

## Key Features
- Modern dark theme with glassmorphism effects
- Smooth Framer Motion animations
- Mobile-responsive single-page layout
- SEO optimized with OpenGraph metadata
- Accessible navigation with keyboard support
