# Akshaya Business IT Solutions (ABIS) — Corporate Website

Corporate website for **Akshaya Business IT Solutions (ABIS)** built with Next.js 14 (App Router), TypeScript, and Tailwind CSS using a light-only white and blue design system.

---

## Corporate Details
- **Entity:** Akshaya Business IT Solutions (ABIS)
- **Locations:** Hyderabad, Bengaluru, USA
- **Email:** `hr@akshayaitsolutions.com`
- **Website:** `www.akshayaitsolutions.com`

---

## Key Routes
- `/` — Home (Hero, Our Expertise, Why ABIS, About, Services, Semiconductor & Automotive highlights, Industries, Careers teaser, Clients, Contact CTA)
- `/who-we-are` — Who We Are, Vision, Mission
- `/services` — Recruitment & Staffing Solutions overview
- `/services/permanent-recruitment` — Direct Hire / Permanent Staffing
- `/services/contract-staffing` — Staff Augmentation & Vendor On-Premise (VOP)
- `/services/executive-search-rpo` — Executive Search & RPO
- `/services/corporate-training` — Corporate Training (Learning & Development Solutions)
- `/services/application-development` — Application Development & Managed Services
- `/services/hr-services` — Preserved legacy route (excluded from navigation)
- `/semiconductor` — Akshaya Semiconductor Services (Chip to Cloud)
- `/automotive` — Automotive & Mobility Solutions
- `/industries` — Industries We Serve (8 core sectors)
- `/clients` — Trusted by Industry Leaders (`data/clients.ts`)
- `/business-practices` — Preserved Industries route
- `/life-at-abis` — Life at ABIS & Why Work With Us
- `/careers` — Careers page with filterable Job Board (`data/jobs.ts`)
- `/careers/[id]` — Static role detail pages with `mailto:` application flow
- `/contact` — Contact page with validated preview enquiry form and direct email

---

## Managing Job Postings
Job listings live in `data/jobs.ts` and can be edited directly from GitHub without a database. See [docs/POSTING_JOBS.md](docs/POSTING_JOBS.md) for step-by-step instructions.

---

## Local Development & Verification

```bash
npm install
npx tsc --noEmit
npm run build
npm run dev
```

---

## Preview Safety
`app/robots.ts` disallows all crawlers and `app/layout.tsx` sets `noindex, nofollow` until site launch is approved by ABIS.
