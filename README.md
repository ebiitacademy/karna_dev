# Premium Developer Portfolio & Digital Solutions Platform

A high-performance, modern, accessible, single-page developer portfolio and agency showcase built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**.

Designed for senior full-stack developers, mobile app engineers, and technical SEO specialists to convert visitors into clients through verifiable project case studies, transparent INR pricing tiers, structured workflows, and high-conversion inquiry channels.

---

## 🚀 Live Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Motion & Transitions**: CSS GPU-accelerated keyframe animations + Framer Motion ready
- **Structured Data**: Schema.org JSON-LD (`Person` & `ProfessionalService`)
- **Metadata**: Next.js Metadata API, Dynamic OpenGraph (`/opengraph-image`), XML Sitemap (`/sitemap.xml`), and Robots (`/robots.txt`)

---

## 🎨 Visual Design Language

- **Color Theme**: Sophisticated deep navy & pitch black (`#030712`, `#0B0F19`, `#0F172A`)
- **Accents**: Electric blue (`#3B82F6`), cyan (`#06B6D4`), and royal violet (`#8B5CF6`)
- **Cards**: Glassmorphism with subtle 1px border glows and backdrop filters
- **Responsive Frames**: Realistic browser window mockups and floating developer dashboards

---

## 📁 Key File & Directory Structure

```text
├── public/
│   └── projects/                # Crisp real screenshots of verified client websites
│       ├── leadsgen.png         # Google Places Lead Extractor
│       ├── aceshire.png         # AI Recruitment Platform
│       ├── venyaa.png           # US Roadside Assistance & Home Services
│       └── ebiit.png            # MERN Full Stack Training Platform
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts # Server API route with contact form validation & email handler
│   │   ├── globals.css          # Tailwind base, dark palette, smooth scroll & custom slim scrollbar
│   │   ├── layout.tsx           # SEO metadata, OpenGraph, Canonical URLs, and Schema.org JSON-LD
│   │   ├── opengraph-image.tsx  # Dynamic edge-generated 1200x630 OG social preview card
│   │   ├── page.tsx             # Main single-page portfolio layout
│   │   ├── robots.ts            # Dynamic robots.txt generator
│   │   └── sitemap.ts           # Dynamic XML sitemap generator
│   ├── components/
│   │   ├── Navbar.tsx           # Sticky glassmorphic navbar with active spy & mobile drawer
│   │   ├── Hero.tsx             # Two-column hero with developer mockup visuals & CTAs
│   │   ├── About.tsx            # Personal story, operational stats & 6 core pillars
│   │   ├── Services.tsx         # 4 service cards with exact specifications & feature badges
│   │   ├── Portfolio.tsx        # Responsive project grid with functional category filters & live links
│   │   ├── Skills.tsx           # Grouped tech stack (Frontend, Backend, Database, Tools)
│   │   ├── Pricing.tsx          # 6 transparent INR packages with monthly tags & disclaimer
│   │   ├── WhyChooseMe.tsx      # 6 core differentiators
│   │   ├── WorkProcess.tsx      # 4-stage delivery timeline (Discovery to Launch)
│   │   ├── Testimonials.tsx     # Editable client review placeholders with 5-star ratings
│   │   ├── Contact.tsx          # Form with client validation, WhatsApp CTA, and direct mail
│   │   └── Footer.tsx           # Brand, sitemap links, social channels, copyright & back-to-top
│   ├── config/
│   │   └── site.ts              # 🌟 SINGLE CENTRAL CONFIG FILE: Edit all content, prices, links here
│   └── lib/
│       └── utils.ts             # Tailwind class merging utility (clsx + twMerge)
└── tailwind.config.ts           # Custom brand colors, glowing utilities & animation keyframes
```

---

## 🛠️ Centralized Configuration (`src/config/site.ts`)

Everything on the site is centralized in one easy-to-edit file:

1. **Developer Information**: Name, initials, taglines, availability status, WhatsApp number, email, and social profiles.
2. **Featured Projects**: Verified URLs, descriptions, screenshots, technology badges, and feature lists.
3. **Pricing Packages**: Starting rates in INR, included services, monthly recurrence flags, and disclaimers.
4. **Skills Matrix**: Add or update frontend, backend, database, and tool listings.
5. **SEO & Metadata**: Title template, description, keywords, canonical URLs, and search verification keys.

---

## 🌐 Verified Real Projects Showcased

1. **LeadsGen** (`https://leadsgen-ashy.vercel.app/`):
   - *Category*: Web Application / Lead Generation
   - *Architecture*: Google Places API (New) integration, deduplicated CSV export engine, multi-state filtering, and tiered lead quotas.
2. **AcesHire** (`https://aceshire.com/`):
   - *Category*: Web Application / Recruitment Platform
   - *Architecture*: AI-driven semantic candidate matching, instant ATS resume parsing, interactive hiring funnel dashboard.
3. **Venyaa** (`https://venyaa.com/`):
   - *Category*: Web Platform
   - *Architecture*: 24/7 nationwide roadside assistance and licensed home service dispatch, live GPS tracking, and upfront dynamic binding quotes.
4. **EBIIT Full Stack** (`https://ebiit-fullstack.vercel.app/`):
   - *Category*: Education / Full-Stack Development
   - *Architecture*: Job-ready MERN stack curriculum explorer, interactive demo booking workflow, and AI integration showcase.

---

## ⚡ Quick Start & Development

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build optimized production bundle
npm run build

# 4. Start production server
npm start
```

Visit [http://localhost:3000](http://localhost:3000) to view the live portfolio.

---

## 🔍 SEO & Performance Checklist

- [x] Unique SEO Title & Description matching target keywords
- [x] Exactly one `<h1>` header with logical `<h2>` & `<h3>` semantic hierarchy
- [x] Automated Schema.org JSON-LD graph (`Person` and `ProfessionalService`)
- [x] Canonical URL metadata
- [x] OpenGraph and Twitter card configuration (`/opengraph-image`)
- [x] Dynamic `/sitemap.xml` and `/robots.txt`
- [x] Zero layout shift (CLS 0.00), lazy-loaded images, high contrast accessibility
- [x] Fully responsive across Mobile (390px), Tablet (768px), Laptop (1280px), and Desktop (1440px+)
