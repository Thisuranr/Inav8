# Inav8 Marketing Website - PRD

## Original Problem Statement
Build a high-end, futuristic, smooth, sophisticated black-and-white marketing website for a software development company called "Inav8". UI-only (no backend, no auth, no database). Focus on premium typography, spacing, micro-interactions, and responsiveness.

## Architecture
- **Frontend**: React (CRA with CRACO) + Tailwind CSS + shadcn/ui + framer-motion
- **Backend**: Not required (UI-only)
- **Database**: Not required

## User Personas
- Business owners seeking premium software development services
- Startup founders evaluating dev studios
- CTOs looking for reliable tech partners

## Core Requirements
- 4 pages: Home, About, Services, Contact
- Strict monochrome (black/white/gray) theme
- Heavy micro-interactions (scroll reveals, staggered animations, parallax)
- CSS-only geometric hero visual placeholder (swappable with 3D/Spline later)
- Responsive across mobile, tablet, desktop
- Contact form (UI-only, shows toast on submit)
- FAQ accordion on Contact page

## What's Been Implemented (Feb 13, 2026)
- **Home Page**: Hero with two-column layout (text + visual container), services preview (6 cards), how we work (3 steps), featured work (3 project cards), testimonials (3 cards), final CTA strip
- **About Page**: Intro, mission/values (4 cards), why Inav8 (5 bullet points), stats row (4 stats)
- **Services Page**: 8 detailed service cards with descriptions/features/timelines/CTAs, 3 pricing tiers (Starter/Growth/Enterprise)
- **Contact Page**: Contact form (Name/Email/Company/Message) with toast on submit, contact info, 6-item FAQ accordion
- **Layout**: Sticky header with blur on scroll, logo (pill wordmark), nav links, "Book a Call" CTA, mobile hamburger menu (Sheet sidebar), footer with social icons
- **Animations**: framer-motion scroll reveals, stagger containers, parallax on hero visual
- **Typography**: Syne (headings) + Outfit (body) from Google Fonts
- **Components**: ScrollReveal, StaggerContainer, HeroVisual (CSS geometric placeholder)

## Update (Feb 15, 2026)
- **Spline 3D Hero**: Replaced CSS geometric placeholder with interactive Spline 3D robot scene
- **New Components**: SplineScene (splite.jsx), Spotlight (spotlight.jsx)
- **Dependencies Added**: @splinetool/runtime, @splinetool/react-spline
- **Spotlight Animation**: Added aceternity-style SVG spotlight to hero section background

## Testing Results
- Frontend: 95% → 100% after fix
- All navigation, forms, accordions, mobile responsiveness verified
- CTA button click interception fixed (pointer-events-none on overlay divs)

## Prioritized Backlog
### P0 (Critical)
- None remaining

### P1 (Important)
- Replace hero visual with actual 3D/Spline component (21st.dev integration)
- Add real branding assets (logo, social links, contact info)
- Connect contact form to actual backend or email service
- Add proper meta tags and SEO optimization

### P2 (Nice to Have)
- Add page transition animations (AnimatePresence)
- Add loading/skeleton states
- Add more featured work examples with real screenshots
- Counter animation for stats on About page
- Dark noise texture overlay for extra depth
- Cursor effects

## Next Tasks
1. Integrate 3D hero component when ready
2. Update copy and branding with real content
3. Add email service integration for contact form
4. SEO meta tags and Open Graph data
