# Regine Javier — Personal Portfolio

*Designed with purpose. Built with creativity.*

Personal portfolio of **Regine Javier**, BS Information Technology student at the Polytechnic University of the Philippines – San Pedro Campus, focused on IT project management, quality assurance, UI/UX design and frontend development.

[View the live portfolio on Vercel](https://website-portfolio-lac-pi.vercel.app/)

The visual direction is a dark, technical "signal" interface — dot-matrix monogram, hairline grids, glass cards, signal red and chartreuse accents — with a full light mode.

## Features

- Light and dark mode (saved per visitor, follows the system setting by default, no flash on load)
- Sections: Home, About, What I do, Skills, Projects, Education, Achievements, CV, Contact
- Project gallery with category filters and a case-study page for each project (`/projects/[slug]`)
- Full-screen screenshot viewer with keyboard navigation
- Live GitHub data: public repository count, last-updated dates, new public repositories and recent public activity, cached for one hour; a contribution calendar appears when `GITHUB_TOKEN` is set
- CV preview, full-screen viewer (PDF on desktop, rendered pages on phones) and download
- Certificate gallery (shows certificate files once they are added)
- Working contact form: validation, loading/success/error states, honeypot + timing + rate-limit spam protection; messages are stored in Supabase and optionally emailed through Resend
- SEO: metadata, Open Graph/Twitter images, JSON-LD, sitemap, robots, RJ favicon, web manifest
- Accessibility: skip link, keyboard-friendly dialogs with focus trapping, visible focus, reduced-motion support
- Custom 404, error and loading states

## Tech stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Motion · Lucide icons · Simple Icons · GitHub REST/GraphQL API · Supabase · Vercel

## Project structure

```
app/                     Routes, layout, metadata, API routes
  api/contact/           Contact form endpoint (server only)
  api/keepalive/         Daily cron that keeps the free Supabase project active
  projects/[slug]/       Case-study pages
components/
  layout/                Navbar, Footer
  sections/              Home page sections
  projects/              Project cards, gallery, GitHub panel
  ui/                    Reusable UI (modal, lightbox, monogram, buttons…)
content/portfolio.ts     ← All portfolio content: edit this file to update the site
lib/                     GitHub client, validation, helpers
public/                  Photo, project screenshots, CV, certificates
supabase/migrations/     Contact-messages table with insert-only access
```

## Updating content

Everything visitors read lives in [`content/portfolio.ts`](content/portfolio.ts): personal details, focus areas, skills, projects, education, honors, certificates and links.

- **Add a project:** add an entry to `projects`, put screenshots in `public/projects/`, and a case-study page is created automatically.
- **Add a certificate file:** put the image or PDF in `public/certificates/` and set `file: "/certificates/your-file.webp"` on that certificate.
- **Replace the CV:** overwrite `public/cv/Regine-Javier-CV.pdf`, and replace `public/cv/page-1.webp` / `page-2.webp` (the page previews shown on phones).
- New public GitHub repositories appear in "More on GitHub" automatically. Forks, archived repositories and the profile README repository are skipped.

## Run locally

Requires Node.js 20.9 or later.

```powershell
npm install
```

```powershell
Copy-Item .env.example .env.local
```

Fill in `.env.local` (see below), then:

```powershell
npm run dev
```

Open http://localhost:3000.

### Checks

```powershell
npm run typecheck
```

```powershell
npm run lint
```

```powershell
npm run build
```

## Environment variables

All variables are read on the server only. None are exposed to the browser.

| Variable | Required | Purpose |
| --- | --- | --- |
| `SUPABASE_URL` | For the contact form | Supabase project URL |
| `SUPABASE_PUBLISHABLE_KEY` | For the contact form | Publishable key. The table only accepts inserts with this key, so messages cannot be read with it |
| `RESEND_API_KEY` | Optional | Sends an email notification for each message |
| `CONTACT_TO_EMAIL` | With Resend | Where notifications go |
| `CONTACT_FROM_EMAIL` | Optional | Sender address (a verified Resend domain, or `onboarding@resend.dev` for testing) |
| `GITHUB_TOKEN` | Optional | Raises the GitHub rate limit and enables the contribution calendar. A fine-grained token with public, read-only access is enough |
| `SITE_URL` | Optional | Canonical URL for metadata; on Vercel the production URL is detected automatically |
| `CRON_SECRET` | Optional | Protects `/api/keepalive` |

The contact form reports success only when a message was stored in Supabase or delivered by email.

### Contact messages (Supabase)

Run the SQL in [`supabase/migrations/`](supabase/migrations/) on your project (already applied to the `regine-portfolio` project). Read messages in the Supabase dashboard: **Table Editor → contact_messages**.

Free Supabase projects pause after a week without activity. The daily Vercel cron in [`vercel.json`](vercel.json) calls `/api/keepalive` to prevent that.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, **Add New → Project**, import the repository (framework: Next.js, no build settings to change).
3. Add the environment variables above under **Settings → Environment Variables**.
4. Deploy. Later pushes to `main` deploy automatically.

With the Vercel CLI instead:

```powershell
npx vercel --prod
```

## Content sources

Project information comes from each repository's README and documentation. Screenshots were captured from the live deployments; Cohivra's were taken from its web app running locally with sample data, because it has no public deployment. No statistics, outcomes or testimonials are invented.

© Regine Javier. All rights reserved.
