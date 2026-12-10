# YesPanchi Website

Company website and admin console for **YesPanchi Tech Services Pvt. Ltd.**
Production domain: **https://yespanchi.com** (the site is to be deployed there).

Built with Next.js 14 (App Router), React 18, TypeScript and Tailwind CSS. Content is managed in Firebase Firestore through a built-in admin console, and uploads go to Cloudinary.

## Quick start

Requires Node.js 18.17 or newer.

```bash
npm install
cp .env.example .env.local   # fill in the values (see "Environment variables")
npm run dev                  # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build (port 3000, set `PORT` to change) |
| `npm run lint` | Lint |

Without Firebase keys the site still runs on its built-in content (`lib/cms-seed.ts`): forms are only logged, and the console shows a "not connected" notice.

## Environment variables

All variables are listed in `.env.example`. Put real values in `.env.local` (git-ignored) and in the hosting provider's settings. Never commit real values.

| Variable | Scope | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | public | Canonical URLs, sitemap, Open Graph (`https://yespanchi.com`) |
| `NEXT_PUBLIC_FIREBASE_API_KEY`, `_AUTH_DOMAIN`, `_PROJECT_ID`, `_STORAGE_BUCKET`, `_MESSAGING_SENDER_ID`, `_APP_ID` | public | Firebase web app config (Project settings → Your apps). Safe to expose; security rules protect data |
| `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` | **server secret** | Service account (Project settings → Service accounts → Generate new private key). Saves form submissions, verifies admins. Keep the key on one line with `\n`, in double quotes |
| `ADMIN_PATH` | **server secret** | Secret URL of the admin console: `https://<site>/<ADMIN_PATH>`. 12+ characters, otherwise the console is off |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | public | Cloudinary account for uploads. Empty = upload to Firebase Storage instead |
| `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | server / **secret** | Sign uploads server-side |

`NEXT_PUBLIC_*` values are baked into the build, so set them before `npm run build`.

## Pages

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | Company, leadership, expertise |
| `/products`, `/products/[slug]` | YP-PRAKAAR, YP-RAKSHA, QSecura PQ-SSL |
| `/insights`, `/insights/[type]`, `/insights/[type]/[slug]` | Blogs, white papers (also newsletters, case studies) |
| `/events`, `/events/[slug]`, `/events/gallery` | Upcoming events, talks, gallery |
| `/careers`, `/careers/[slug]` | Open roles, application form with resume upload |
| `/contact` | Contact form (prefilled from `?topic=&item=`) |
| `/privacy`, `/terms` | Legal |
| `/sitemap.xml`, `/robots.txt` | Generated |
| `/<ADMIN_PATH>` | Admin console (`/console-internal` itself always 404s) |

Pages are static and refresh every 60 seconds; a console save refreshes them immediately.

## API endpoints

| Endpoint | Purpose | Stores to |
|---|---|---|
| `POST /api/contact` | Contact, job application and white-paper requests | Firestore `messages` |
| `POST /api/newsletter` | Newsletter sign-up (repeat email → 409) | Firestore `subscribers` |
| `POST /api/resume` | Resume upload, PDF/DOC/DOCX/JPG/PNG up to 4 MB, checked by file signature | Cloudinary `yespanchi/resumes` |
| `POST /api/upload-sign` | Signs console uploads (admins only) | Cloudinary |
| `POST /api/revalidate` | Refreshes the site after a console save (admins only) | none |

## Admin console

- Open `https://<site>/<ADMIN_PATH>` and sign in with a Firebase email/password account.
- The account must also have a document in the Firestore `admins` collection whose id is the user's UID.
- **Add an admin:** Firebase console → Authentication → Add user, copy the UID → Firestore → `admins` → add a document with that UID as id.
- **Remove an admin:** delete the `admins` document and disable the user.
- Sections: Insights (newsletters, blogs, white papers, case studies), Events (upcoming, talks, gallery), Careers (roles), Website (announcement bar, leadership, client logos), Inbox (messages, subscribers).
- To make a new field editable, add it in `lib/cms-schema.ts`; the console forms are generated from it.

The secret URL only hides the console. Access is enforced by Firebase Auth, the `admins` allowlist and the security rules:

- `firestore.rules`: content is public to read and admin-only to write; `messages`/`subscribers` are admin-only.
- `storage.rules`: `uploads/` is public to read; admins may upload images/PDFs under 25 MB.

Deploy rules with:

```bash
npm i -g firebase-tools
firebase login
firebase use <project-id>
firebase deploy --only firestore:rules,storage
```

## Where to edit

| Change | Where |
|---|---|
| Insights, events, talks, gallery, roles, leadership, client logos, announcement bar | Admin console |
| Company email, phone, address, WhatsApp, social links | `lib/site.ts` |
| Products | `lib/data.ts` |
| Fixed page copy | `lib/mock/*` |
| Colours, fonts | `tailwind.config.ts`, `app/globals.css` |
| Logo, favicon, social card | `public/logo.png`, `app/icon.png`, `app/opengraph-image.tsx` |

## Project structure

```
app/             pages, API routes, sitemap, robots, OG image
components/      UI; components/admin/AdminApp.tsx is the console
lib/             site config, data, CMS reads (cms.ts), schema, seed, firebase/
public/          logo, images, videos
middleware.ts    maps /<ADMIN_PATH> to the console
firestore.rules  storage.rules  next.config.mjs  tailwind.config.ts
```

## Deploy

**Vercel (recommended):** import the GitHub repo at vercel.com/new (Next.js is detected automatically), add every environment variable under Settings → Environment Variables, deploy, then add `yespanchi.com` under Settings → Domains and update DNS. Every push to `main` redeploys.

**Any Node host:** set the environment variables, then `npm ci && npm run build && npm start`.

After going live on `yespanchi.com`:

- Add the domain in Firebase → Authentication → Settings → Authorized domains (needed for console sign-in).
- Test the contact form, newsletter, careers application, console sign-in, save and upload.

Built in: per-page SEO metadata, structured data, sitemap, security headers (HSTS, nosniff, frame options, referrer and permissions policy), keyboard and reduced-motion accessibility.
