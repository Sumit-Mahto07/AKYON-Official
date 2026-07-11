# AKYON - AI-First Technology Studio

Premium production website built with Next.js 15, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, and Framer Motion.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **UI:** React 19, Tailwind CSS v4, shadcn/ui
- **Animation:** Framer Motion
- **Language:** TypeScript (strict)
- **Testing:** Jest + Testing Library

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (marketing)/        # Marketing pages group
│   │   ├── services/
│   │   ├── industries/
│   │   ├── projects/
│   │   ├── about/
│   │   ├── resources/
│   │   ├── contact/
│   │   ├── privacy/
│   │   └── terms/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/                 # shadcn/ui primitives
│   ├── layout/             # Header, Footer
│   ├── sections/           # Homepage sections (13+)
│   ├── features/           # AI Consultant, Contact Form
│   └── common/             # Shared components
├── constants/              # Static data
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities
├── services/               # API abstraction
├── styles/                 # Global CSS
├── types/                  # TypeScript interfaces
└── utils/                  # Helper functions
```

## Pages

- **Home** - 13+ animated sections
- **Services** - AI/ML, Web, Mobile, Cloud, Analytics, Security
- **Industries** - Healthcare, Finance, E-Commerce, Education, Manufacturing, Logistics
- **Projects** - Case studies with results
- **About** - Story, values, team
- **Resources** - Blog/insights
- **Contact** - Form with validation
- **Privacy** - Privacy policy
- **Terms** - Terms of service

## Features

- AI Consultant drawer (right-side chat UI)
- Framer Motion scroll animations
- Responsive design (mobile-first)
- Intersection Observer animations
- SEO optimized with metadata
- Production-ready architecture

## Build

```bash
npm run build
npm start
```

## License

Private - AKYON © 2026
